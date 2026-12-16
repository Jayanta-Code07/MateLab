


import Dialog from "@mui/material/Dialog";
import { DialogTitle, Box, DialogContent, DialogContentText, Button } from "@mui/material";
import BrandIcon from "../assets/HomeAssets/knightBrandIcon.svg";
import defaultPic from "../assets/DefaultAssets/defaultUserProfilePic.gif";
import "../MatchStyle/OnlineMatchStartPage.css"
import { handleStartGameBtn } from "../Hooks/BtnHandler";
import { useEffect, useState } from "react";
import matchSearching from "../assets/DefaultAssets/matchMaking.gif"


export default function MatchMaking({ matchMaking, setMatchMaking, player, AppInfo }) {

    const [timer,setTimer]=useState(0);

    useEffect(()=>{
        if(matchMaking){
            setTimeout(()=>{
                setTimer(timer+1);
            },1000)
        }else{
            setTimer(0);
        }
    },[timer, matchMaking]);

    const BrandContent =
    {
        icon: BrandIcon,
        Name: "MateLab",
    }

    const handleMatchMakingCancel=()=>{
        AppInfo.socket.current.emit("cancel:matchmaking",{ player });
        setMatchMaking(false);
    }

    return (
        <>
            <Dialog open={matchMaking}>
                <DialogTitle>
                    <Box className="brand-icon-wrapper">
                        <img
                            src={BrandContent.icon}
                            alt="MateLab"
                            className="brand-icon"
                        />
                    </Box>
                </DialogTitle>
                <DialogContent className="Player-details" >
                    <Box className="Player-name-pic" >
                        <img src={defaultPic} alt="default" className="Profile-img" />
                        <span className="Player-name" >{player?.username}</span>
                    </Box>
                    <Box sx={{ marginTop: "15px" }}>
                        <Box sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        }} >
                            <div>searching...</div>
                            <img src={matchSearching} alt="searching" style={{ height: "90px", width: "90px" }} />
                        </Box>
                        <Box sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            padding: "5px",
                            height: "50px",
                            width: "10rem",
                            backgroundColor: "#34495E",
                            borderRadius: "8px",
                            fontSize: "1.8rem",
                            fontWeight: "600",
                            fontFamily: "Hero-Text-Secondary",
                            marginTop: "5px"
                        }} >
                            {(Math.floor(timer/60)<10)? `0${Math.floor(timer/60)}`: `${Math.floor(timer/60)}`}:{(timer%60<10)? `0${timer%60}` : `${timer%60}`}
                        </Box>
                        <Box sx={{
                            display: "flex",
                            justifyContent: "center",
                            padding: "5px",
                            marginTop: "5px"
                        }} >
                            <Button variant="contained" className="signup-btn Match-start-btn" onClick={handleMatchMakingCancel} >Cancel</Button>
                        </Box>
                    </Box>
                </DialogContent>
            </Dialog>
        </>
    );
}