
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

export function matchRoomHandler(io) {
    io.on("connection", (socket) => {
        console.log("In matchRoom user connected", socket.id);
        socket.on("game-status-queue", async ({ matchId, currBoardState }) => {
            const matchMovesQueueKey = `queue:${matchId}`;
            const exists = await redis.exists(matchMovesQueueKey);
            if (!exists) {
                const init = {
                    matchId: matchId,
                    move_count: 0,
                    currBoardState,
                }
                await redis.rpush(matchMovesQueueKey, JSON.stringify(init));
                await redis.expire(matchMovesQueueKey, 3600);
            } else {
                const prevBoardState = await redis.lindex(matchMovesQueueKey, -1);
                const boardState = JSON.parse(prevBoardState);
                console.log("prev", boardState.currBoardState);
                socket.emit("set-board-representation", { prevBoardState: boardState.currBoardState, moveCount: boardState.move_count });
            }
        })

        socket.on("request:matchMaking", async ({ player, matchDuration }) => {
            if (!player || String(socket.userId) !== String(player.user_id)) return;

            const timeStamp = Date.now();

            await redis.zremrangebyscore(
                "matchmaking:queue",
                0,
                timeStamp - 120000
            );

            const waitingUser = await redis.zrange(
                "matchmaking:queue",
                0,
                -1,
                "WITHSCORES"
            );

            const players = [];

            for (let i = 0; i < waitingUser.length; i += 2) {
                players.push({
                    userId: waitingUser[i],
                    requestedAt: Number(waitingUser[i + 1])
                });
            }

            const playerDetails = await Promise.all(
                players.map((p) =>
                    redis.hgetall(`matchmaking:player:${p.userId}`)
                )
            );

            for (let i = 0; i < playerDetails.length; i++) {
                const details = playerDetails[i];

                if (String(players[i].userId) === String(player.user_id)) {
                    continue;
                }

                if (!details || !details.userId) {
                    await redis.zrem(
                        "matchmaking:queue",
                        players[i].userId
                    );
                    continue;
                }

                if (
                    details.duration === String(matchDuration) &&
                    Math.abs(
                        Number(details.ranking) - Number(player.ranking)
                    ) <= 100
                ) {
                    const removed = await redis.zrem(
                        "matchmaking:queue",
                        details.userId
                    );

                    if (removed !== 1) continue;

                    await redis.del(
                        `matchmaking:player:${details.userId}`
                    );

                    socket.emit("match:found", {
                        opponentId: details.userId,
                        myId: String(player.user_id)
                    });

                    socket.to(details.socketId).emit("match:found", {
                        opponentId: String(player.user_id),
                        myId: details.userId,
                    });

                    return;
                }
            }

            await redis.zadd(
                "matchmaking:queue",
                timeStamp,
                String(player.user_id)
            );

            await redis.hset(`matchmaking:player:${player.user_id}`, {
                userId: String(player.user_id),
                ranking: String(player.ranking),
                duration: String(matchDuration),
                socketId: socket.id,
                requestedAt: String(timeStamp)
            });

            await redis.expire(
                `matchmaking:player:${player.user_id}`,
                120
            );
        });

        socket.on("create:room", ({ roomId }) => {
            socket.join(roomId);
            io.to(roomId).emit("room:joined", { roomId });
        })

    })
}