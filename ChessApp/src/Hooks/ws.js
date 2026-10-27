

import {io} from "socket.io-client";

export function connectws(){
    console.log("Creating socket connection...");
    const socket=io("http://localhost:8080", {
        withCredentials: true,
        autoConnect: true
    });
    socket.on("connect", () => {
        console.log("Socket connected:", socket.id);
    });

    socket.on("connect_error", (error) => {
        console.log("Socket connection failed:", error.message);
    });

    return socket;
}