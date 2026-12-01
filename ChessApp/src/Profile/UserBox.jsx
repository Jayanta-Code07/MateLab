
import { Box } from "@mui/material"
import defaultpic from "../assets/DefaultAssets/defaultUserProfilePic.gif"
import India from "../assets/Flags/India.png"
import "../ProfileStyle/UserBox.css"

export default function UserBox(){
    return (
        <Box className="user-box" >
            <img src={defaultpic} alt="" className="profile-pic" />
            <Box className="user-details" >
                <div className="details-header" >
                    <div className="profile-name" >Jayanta Debnath</div>
                    <img src={India} alt="" style={{ height: "25px", width: "25px" }} />
                    <div className="profile-name" >India</div>
                </div>
                <div className="details-body" >
                    <div>
                        <span className="details-body-key" >PlayerType:</span>&nbsp;&nbsp;<span className="details-body-value" >beginner</span>
                    </div>
                    <div>
                        <span className="details-body-key" >Rank: </span>&nbsp;&nbsp;<span className="details-body-value" >1200</span>
                    </div>
                    <div>
                        <span className="details-body-key" >nickname: </span>&nbsp;&nbsp;<span className="details-body-value" >admin</span>
                    </div>
                </div>
                <div className="details-footer" >
                    <span>1 sep,2024 &nbsp;joined</span>&nbsp;&nbsp;&nbsp;<span>2 Friend</span>&nbsp;&nbsp;&nbsp;<span>0 views</span>
                </div>
            </Box>
        </Box>
    )
}