
import Redis from "ioredis";

const redis= new Redis(process.env.REDIS_URL || "redis://localhost:6379");

export function matchRoomHandler(io){
    io.on("connection",(socket)=>{
        console.log("In matchRoom user connected", socket.id);
        socket.on("game-status-queue",async({ matchId, currBoardState })=>{
            const matchMovesQueueKey=`queue:${matchId}`;
            const exists=await redis.exists(matchMovesQueueKey);
            if(!exists){
                const init={
                    matchId: matchId,
                    move_count: 0,
                    currBoardState,
                }
                await redis.rpush(matchMovesQueueKey,JSON.stringify(init));
                await redis.expire(matchMovesQueueKey,3600);
            }else{
                const prevBoardState= await redis.lindex(matchMovesQueueKey,-1);
                const boardState=JSON.parse(prevBoardState);
                console.log("prev",boardState.currBoardState);
                socket.emit("set-board-representation",{prevBoardState:boardState.currBoardState, moveCount: boardState.move_count});
            }
        })

        socket.on("request:matchMaking",async(player)=>{
            // if(socket.userId !==player.user_id)return;
            // await redis.zadd("matchmaking:queue",{
            //     score: Date.now(),
            //     value: player.userId,
            // })
        })
    })
}