



import { useEffect } from "react";
import "../MatchStyle/MatchStarter.css";
import starterImg from "../assets/DefaultAssets/matchStarter.png";
import defaultImg from "../assets/DefaultAssets/defaultUserProfilePic.gif";
import slideMusic from "../assets/DefaultAssets/slidingPanel.mp3";

export default function MatchStarterEnd(){
    return (
    <div className="overley-panel">
        <div className="panel animate__animated animate__slideOutLeft" >
            <img src={starterImg} alt="" className="left-img" />
            <div className="left-panel animate__animated animate__zoomIn " >
                <div className="player1" >
                    <div className="player1-name" >Jayanta Debnath</div>
                    <img src={defaultImg} alt="" className="player1-pic" />
                </div>
            </div>
        </div>
        <div className="panel animate__animated animate__slideOutRight" >
            <img src={starterImg} alt="" className="right-img" />
            <div className="left-panel animate__animated animate__zoomIn " >
                <div className="player1" >
                    <img src={defaultImg} alt="" className="player2-pic" />
                    <div className="player2-name" >Jayanta Debnath</div>
                </div>
            </div>
        </div>
    </div>
    )
}