

import Box from "@mui/material/Box";
import Navbar from "./Navbar.jsx";
import Board from "./Board.jsx";
import Typography from "@mui/material/Typography";

import "../ChessBoardStyle/BoardPage.css";
import Divider from "@mui/material/Divider";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import defaultPic from "../assets/DefaultAssets/defaultUserProfilePic.gif"
import { useAuth } from "../context/AuthContext.jsx";
import { toast } from "react-toastify";


export default function BoardPage({ AppInfo }) {

    const Rank = [8, 7, 6, 5, 4, 3, 2, 1];
    const File = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const { user, isAuthenticated }=useAuth();
    const [myDetails,setMyDetails]=useState();
    const [opponentDetails, setOpponentDetails]=useState();

    const { id }=useParams();
    useEffect(()=>{
        if(!AppInfo.socket.current || !isAuthenticated)return;
        console.log("error");
        const userId=user.user_id;
        AppInfo.socket.current.emit("game-status-queue",{
            matchId: id,
            currBoardState: AppInfo.currBoardState,
            userId
        })
    },[AppInfo.socket.current])

    useEffect(()=>{
        async function playerInfo(){
            const response=await fetch(`http://localhost:8080/room/${id}/player-info`,{
                method: "GET",
                credentials: "include",
            })
            const result=await response.json();
            if(!response.ok){
                toast.error(result.message);
            }else{
                const details=JSON.parse(result.details);
                console.log(details);
                if(details.player1.user_id==user.user_id){
                    setMyDetails(details.player1);
                    setOpponentDetails(details.player2);
                }else{
                    setMyDetails(details.player2);
                    setOpponentDetails(details.player1);
                }
            }
        }
        playerInfo();
        console.log("____"+AppInfo.blockApp);
    },[]);


    return (
        <>
        <Box className="Board-page-container" >
            <Navbar />
            <Box className="Playground-Body">
                <Box className="Player-Stats animate__animated animate__slideInLeft" >
                    <Box className="Opponent-Box">
                        <img src={defaultPic} alt="" className="Profile-img" />
                        <Box>
                            <Typography>You</Typography>
                            <Typography>White</Typography>
                        </Box>
                    </Box>
                    <Box className="Opponent-Capture_Box" >
                        <Box className="piece-container" >
                            <Typography>Captured Pices(White)</Typography>
                            <Box className="Cap-Pieces" >

                            </Box>
                        </Box>
                    </Box>
                    <Box className="Opponent-Box">
                        <img src={defaultPic} alt="" className="Profile-img" />
                        <Box>
                            <Typography>You</Typography>
                            <Typography>White</Typography>
                        </Box>
                    </Box>
                    <Box className="Opponent-Capture_Box" >
                        <Box className="piece-container" >
                            <Typography>Captured Pices(White)</Typography>
                            <Box className="Cap-Pieces" >

                            </Box>
                        </Box>
                    </Box>
                    <Box className="Curr-Play-Stats" >
                        <Box className="Curr-Play-Stats-container" >
                            <Typography>Game Info</Typography>
                            <Divider sx={{ borderColor: "#252525" }} ></Divider>
                        </Box>
                    </Box>
                </Box>
                <Box className="board-container animate__animated animate__zoomIn" >
                    <Box className="rankNum">{
                        Rank.map((el) => (
                            <Box key={el} className="rankBox">{el}</Box>
                        ))
                    }</Box>
                    <Box className="board-wrapper" >
                        <Board AppInfo={AppInfo} myDetails={myDetails} opponentDetails={opponentDetails} />
                        <Box className="filesNum" >
                            {
                                File.map((el) => (
                                    <Box key={el} className="fileBox" >{el}</Box>
                                ))
                            }
                        </Box>
                    </Box>
                </Box>
                <Box className="Game-Stats animate__animated animate__slideInRight" >
                    <Box className="analytics">

                    </Box>
                    <Box className="Move-history">

                    </Box>
                </Box>
            </Box>
        </Box>
        </>
    )
}