

import { toast } from "react-toastify"

export const handlePlayOnlineBtn=(isAuthenticated, setStartGamePageOpen)=>{
    if(!isAuthenticated)return toast.error("Please SignUp to explore without any disturbance...")
        setStartGamePageOpen(true);
}

export const handleStartGameBtn=(AppInfo, setStartGamePageOpen, setMatchMaking, player)=>{
    AppInfo.setBlockApp(true);
    setStartGamePageOpen(false);
    console.log("request:matchMaking");
    AppInfo.socket.current.emit("request:matchMaking", player);
    console.log("request:matchMaking");
    setMatchMaking(true);
    AppInfo.setBlockApp(false);
}