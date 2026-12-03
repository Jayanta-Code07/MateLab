
import Dialog from "@mui/material/Dialog";
import { DialogTitle, Box, DialogContent, DialogContentText, Button, ButtonGroup } from "@mui/material";
import BrandIcon from "../assets/HomeAssets/knightBrandIcon.svg";
import defaultPic from "../assets/DefaultAssets/defaultUserProfilePic.gif";
import "../MatchStyle/OnlineMatchStartPage.css"
import { handleStartGameBtn } from "../Hooks/BtnHandler";
import { useState } from "react";
import MatchMaking from "./MatchMaking";


export default function OnlineMatchStartPage({ startGamePageOpen, setStartGamePageOpen, player, AppInfo }) {


    const [matchMaking, setMatchMaking]=useState(false);
    const [matchDuration, setMatchDuration]=useState(10);
    console.log(player);

    const BrandContent =
    {
        icon: BrandIcon,
        Name: "MateLab",
    }

    return (
        <>
            <Dialog open={startGamePageOpen} onClose={() => setStartGamePageOpen(false)}>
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
                        <Box sx={{ display: "flex", gap: "20px" }}>
                            <div><span className="match-details-key">Rating:</span>&nbsp;&nbsp;<span className="match-details-value">{player?.ranking}</span></div>
                            <div><span className="match-details-key">Type:</span>&nbsp;&nbsp;<span className="match-details-value">{player?.playertype}</span></div>
                        </Box>
                        <div style={{ display: "flex", justifyContent: "center", margin: "15px", marginTop: "25px" }} ><span className="match-details-key">Time:</span>&nbsp;&nbsp;&nbsp;<span className="match-details-value">
                                <ButtonGroup variant="contained" arial-label="Basic button group" sx={{
                                    border: "1px solid white"
                                }} >
                                    <Button color={(matchDuration==15)? "success" : ""} 
                                        sx={{
                                            fontWeight: (matchDuration==15)? "bold" : "",
                                            color: (matchDuration==15)? "white" : "",
                                        }}
                                        onClick={()=>setMatchDuration(15)}
                                    >15</Button>
                                    <Button color={(matchDuration==10)? "success" : ""} 
                                        sx={{
                                            fontWeight: (matchDuration==10)? "bold" : "",
                                            color: (matchDuration==10)? "white" : "",
                                        }}
                                        onClick={()=>setMatchDuration(10)}
                                    >10</Button>
                                    <Button color={(matchDuration==5)? "success" : ""}
                                        sx={{
                                            fontWeight: (matchDuration==5)? "bold" : "",
                                            color: (matchDuration==5)? "white" : "",
                                        }}
                                        onClick={()=>setMatchDuration(5)}
                                    >5</Button>
                                </ButtonGroup>
                            </span></div>

                        <Box sx={{
                            display: "flex",
                            justifyContent: "center",
                            padding: "5px"
                        }} >
                            <Button variant="contained" className="signup-btn Match-start-btn" onClick={()=>handleStartGameBtn(AppInfo, setStartGamePageOpen, setMatchMaking, player, matchDuration)}  >Start Game</Button>
                        </Box>
                    </Box>
                </DialogContent>
            </Dialog>
            <MatchMaking matchMaking={matchMaking} setMatchMaking={setMatchMaking} player={player} AppInfo={AppInfo} />
        </>
    );
}