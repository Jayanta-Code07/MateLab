

import { toast } from "react-toastify"

export const handlePlayOnlineBtn=async(isAuthenticated, user, setStartGamePageOpen, setPlayer)=>{
    if(!isAuthenticated)return toast.error("Please SignUp to explore without any disturbance...")
        const response= await fetch("http://localhost:8080/profile/details",{
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(user)
        })
        const result= await response.json();
        if(!response.ok){
            toast.error(result.message);
            return;
        }
        setPlayer(result.margeProfile);
        setStartGamePageOpen(true);
}

export const handleStartGameBtn=(AppInfo, setStartGamePageOpen, setMatchMaking, player, matchDuration)=>{
    AppInfo.setBlockApp(true);
    setStartGamePageOpen(false);
    console.log("hello");
    AppInfo.socket.current.emit("request:matchMaking", { player, matchDuration });
    console.log("hello");
    setMatchMaking(true);
    AppInfo.setBlockApp(false);
}