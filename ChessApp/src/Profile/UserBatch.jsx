

import { Box } from "@mui/material"
import "../ProfileStyle/UserBatch.css"

import TC_bedge from "../assets/Bedge/TournamentChampion.png"
import GM_badge from "../assets/Bedge/GrandMaster.png"
import OF_badge from "../assets/Bedge/OnFire.png"
import PM_badge from "../assets/Bedge/PuzzelMaster.png"
import SD_bedge from "../assets/Bedge/SpeedDemon.png"

export default function UserBatch(){

    const badges = [
        { img: TC_bedge, name: "Tournament Champion" },
        { img: GM_badge, name: "Grandmaster" },
        { img: SD_bedge, name: "Speed Demon" },
        { img: PM_badge, name: "Puzzle Master" },
        { img: OF_badge, name: "On Fire" }
    ]

    return (
        <>
            <Box className="user-box">

                <Box className="progress-details">
                    <Box className="problem-solve-box">
                        <div>Easy</div>
                        <div>120/1024</div>
                    </Box>

                    <Box className="problem-solve-box">
                        <div>Med.</div>
                        <div>120/1024</div>
                    </Box>

                    <Box className="problem-solve-box">
                        <div>Hard</div>
                        <div>120/1024</div>
                    </Box>
                </Box>

                <Box className="badge-slider">
                    <Box className="badge-container">
                        {badges.map((badge, index) => (
                            <Box className="bedge-box" key={index}>
                                <img
                                    src={badge.img}
                                    alt={badge.name}
                                    className="Bedge"
                                />
                                <div className="bedge-name">
                                    {badge.name}
                                </div>
                            </Box>
                        ))}
                    </Box>
                </Box>

            </Box>
        </>
    )
}