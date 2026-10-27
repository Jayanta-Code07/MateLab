
import Dialog from "@mui/material/Dialog";
import { DialogTitle, Box, DialogContent, DialogContentText, Button } from "@mui/material";
import BrandIcon from "../assets/HomeAssets/knightBrandIcon.svg";
import defaultPic from "../assets/DefaultAssets/defaultUserProfilePic.avif";
import "../MatchStyle/OnlineMatchStartPage.css"
import { handleStartGameBtn } from "../Hooks/BtnHandler";
import { useState } from "react";
import MatchMaking from "./MatchMaking";


export default function OnlineMatchStartPage({ startGamePageOpen, setStartGamePageOpen, player, AppInfo }) {

    console.log(player);

    const [matchMaking, setMatchMaking]=useState(false);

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
                            <div><span className="match-details-key">Rating:</span>&nbsp;&nbsp;<span className="match-details-value">{"1200"}</span></div>
                            <div><span className="match-details-key">Type:</span>&nbsp;&nbsp;<span className="match-details-value">{"beginner"}</span></div>
                        </Box>
                        <div style={{ display: "flex", justifyContent: "center", marginTop: "10px" }} ><span className="match-details-key">Time:</span>&nbsp;&nbsp;<span className="match-details-value">{"10min"}</span></div>

                        <Box sx={{
                            display: "flex",
                            justifyContent: "center",
                            padding: "5px"
                        }} >
                            <Button variant="contained" className="signup-btn Match-start-btn" onClick={()=>handleStartGameBtn(AppInfo, setStartGamePageOpen, setMatchMaking, player)}  >Start Game</Button>
                        </Box>
                    </Box>
                </DialogContent>
            </Dialog>
            <MatchMaking matchMaking={matchMaking} setMatchMaking={setMatchMaking} player={player} />
        </>
    );
}