
import Redis from "ioredis";
import User_Profile from "../models/profile.js";

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

export function matchRoomHandler(io) {
    io.on("connection", (socket) => {
        console.log("In matchRoom user connected", socket.id);
        socket.on("game-status-queue", async ({ matchId, currBoardState, userId }) => {
            if (String(socket.userId) !== String(userId)) return;
            const roomKey=`match:${matchId}`;
            const check= await redis.exists(roomKey);
            if(!check)return;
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
            console.log("In match making");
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
                    console.log("opponent found");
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

        socket.on("create:room", async({ roomId, opponentId, myId }) => {
            if (String(socket.userId) !== String(myId)) return;
            socket.join(roomId);
            console.log("room: joined");
            const roomKey=`match:${roomId}`;
            const exists=await redis.exists(roomKey);
            if(!exists){
                const player1=await User_Profile.findWithUserTable(myId);
                const player2=await User_Profile.findWithUserTable(opponentId);
                if(!player1 || !player2)return;
                const decider=(player1.user_id+player2.user_id)%2;
                if(decider===0){
                    player1.side="white";
                    player2.side="black";
                }else{
                    player1.side="black";
                    player2.side="white";
                }
                const matchDetails={
                    player1,
                    player2,
                    time: Date.now()
                }
                await redis.set(roomKey,JSON.stringify(matchDetails),'EX',60*60);
            }
            io.to(roomId).emit("room:joined", { roomId });
        })

        socket.on("cancel:matchmaking",async({ player })=>{
            if (!player || String(socket.userId) !== String(player.user_id)) return;
            await redis.zrem(
                "matchmaking:queue",
                String(player.user_id)
            );
        })

    })
}