

import { spawn } from "child_process";
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

export function chessMoveHandler(io) {
  io.on("connection", (socket) => {
    console.log("user Connected", socket.id);
    socket.on("attacks", ({ color, square, piece, currBoard }) => {


      const engine = spawn("../ChessEngine/chess_engine.exe");

      let output = "";
      let errOutput = "";

      engine.stdout.on("data", (data) => {
        output += data.toString();
      })

      engine.stderr.on("data", (data) => {
        errOutput += data.toString();
      })


      engine.on("close", (code, signal) => {

        console.log("engine exit code: ", code);
        console.log("engine signal: ", signal);
        console.log("engine error: ", errOutput);

        const trimmedOutput = output.trim();

        const attacks = trimmedOutput
          ? trimmedOutput.split(/\s+/)
          : [];

        console.log(attacks);

        socket.emit("attacks", { source: square, attacks });

      })

      const input = {
        side: color,
        square: square,
        piece: piece,
        currBoard: currBoard
      }


      engine.stdin.write(JSON.stringify(input) + "\n");
      engine.stdin.end();
    })

    socket.on("checkMate", ({ side, currBoard }) => {
      const engine = spawn("../ChessEngine/checkMate.exe");

      let output = "";
      let errOutput = "";

      engine.stdout.on("data", (data) => {
        output += data.toString();
      })

      engine.stderr.on("data", (data) => {
        errOutput += data.toString();
      })


      engine.on("close", (code, signal) => {
        console.log("checkMate error: ", errOutput);

        const trimmedOutput = output.trim();

        const message = trimmedOutput ? trimmedOutput.split(/\s+/) : [];

        console.log(message);

        socket.emit("checkMate", { msg: message });

      })

      const input = {
        side: side,
        currBoard: currBoard
      }

      engine.stdin.write(JSON.stringify(input) + "\n");
      engine.stdin.end();
    })

    socket.on("move-validation", ({ matchId, piece, side, source, dest, currBoard, turn }) => {

      console.log("Move validation of " + matchId + " " + piece + " " + side + " " + source + " " + dest + " " + currBoard);

      const engine = spawn("../ChessEngine/validation.exe");

      let output = "";
      let errOutput = "";

      engine.stdout.on("data", (data) => {
        output += data.toString();
      })

      engine.stderr.on("data", (data) => {
        errOutput += data.toString();
      })



      engine.on("close", async (code, signal) => {

        console.log("engine exit code: ", code);
        console.log("engine signal: ", signal);
        console.log("engine error: ", errOutput);

        const trimmedOutput = output.trim();

        const isValid = trimmedOutput
          ? trimmedOutput.split(/\s+/)
          : [];

        console.log("valied ", isValid);

        socket.emit("validation", { isValid: isValid });

        if (isValid[0] == 'false') return;

        const matchMovesQueueKey = `queue:${matchId}`;

        const exists = await redis.exists(matchMovesQueueKey);

        let newBoard = currBoard.map(row => [...row]);
        const sourceRow = 8 - Number(source[1]);
        const sourceCol = source.charCodeAt(0) - 97;

        const destRow = 8 - Number(dest[1]);
        const destCol = dest.charCodeAt(0) - 97;
        newBoard[destRow][destCol] = currBoard[sourceRow][sourceCol];
        newBoard[sourceRow][sourceCol] = "";

        if (!exists) {
          const init = {
            matchId: matchId,
            move_count: 0,
            currBoardState: currBoard,
          }
          await redis.rpush(matchMovesQueueKey, JSON.stringify(init));
          await redis.expire(matchMovesQueueKey, 3600);
        } else {
          const prevBoardState = await redis.lindex(matchMovesQueueKey, -1);
          const boardState = JSON.parse(prevBoardState);
          const move = {
            matchId: matchId,
            move_count: boardState.move_count + 1,
            piece: piece,
            side: side,
            source: source,
            destination: dest,
            currBoardState: newBoard,
          }
          await redis.rpush(matchMovesQueueKey, JSON.stringify(move));
        }

        turn=(turn==="white")? "black" : "white";
        io.to(matchId).emit("move:new", { newBoard, turn });

      })

      const input = {
        piece: piece,
        side: side,
        source: source,
        dest: dest,
        currBoard: currBoard
      }

      engine.stdin.write(JSON.stringify(input) + "\n");
      engine.stdin.end();

    })


  })
}