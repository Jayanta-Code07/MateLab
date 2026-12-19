
import { Box } from "@mui/material"
import defaultpic from "../assets/DefaultAssets/defaultUserProfilePic.gif"
import India from "../assets/Flags/India.png"
import "../ProfileStyle/UserBox.css"
import EditIcon from '@mui/icons-material/Edit';
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

export default function UserBox() {

    const { user, isAuthenticated } = useAuth();
    // console.log(user);
    const [profileDetails, setProfileDetails] = useState();

    const handleProfileInput = async (event) => {
        const pic = event.target.files[0];
        if (!isAuthenticated || !pic) return;
        const formData = new FormData();

        formData.append("attachment", pic);
        formData.append("user", JSON.stringify(user));
        const response = await fetch("http://localhost:8080/profile/PicChange", {
            method: "PUT",
            credentials: "include",
            body: formData
        })

        const result = await response.json();
        if (response.ok) {
            toast.success(result.message);
        } else {
            toast.error(result.message);
        }

    }

    useEffect(() => {
        async function getDetails() {
            if (!user || !isAuthenticated) return;
            const response = await fetch(`http://localhost:8080/profile/${user?.user_id}`, {
                method: "GET",
                credentials: "include"
            })
            const result = await response.json();
            setProfileDetails(result.profile);
            console.log(result)
        }
        getDetails();
    }, [user, isAuthenticated]);


    return (
        <Box className="user-box" >
            <Box className="profile-pic-container">
                <img src={profileDetails?.image} alt="" className="profile-pic" />
                <EditIcon className="profile-edit-icon" />
                <input type="file" accept="image/*" className="profile-input" onChange={handleProfileInput} />
            </Box>
            <Box className="user-details" >
                <div className="details-header" >
                    <div className="profile-name" >{user?.username}</div>
                    <img src={India} alt="" style={{ height: "25px", width: "25px" }} />
                    <div className="profile-name" >{profileDetails?.nationality}</div>
                </div>
                <div className="details-body" >
                    <div>
                        <span className="details-body-key" >PlayerType:</span>&nbsp;&nbsp;<span className="details-body-value" >{profileDetails?.playertype}</span>
                    </div>
                    <div>
                        <span className="details-body-key" >Rank: </span>&nbsp;&nbsp;<span className="details-body-value" >{profileDetails?.ranking}</span>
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