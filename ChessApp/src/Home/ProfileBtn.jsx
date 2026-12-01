
import { Box } from "@mui/material";
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProfileBtn(){
    const { user, isAuthenticated }=useAuth();
    const navigate=useNavigate();

    const profileBtnHandler=async()=>{
    if(!isAuthenticated)return;
    const response=await fetch(`http://localhost:8080/profile/${user.user_id}`,{
        method: "GET",
        credentials: "include",
    })
    const result=await response.json();
    console.log(result);
    if(!response.ok){
        navigate("/");
        toast.error(result.message);
        return;
    }
    navigate("/profile");
}

    return(
        <Box sx={{
            display: "flex",
            justifyContent: "center",
            margin: "10px"
        }} >
            <a href="/profile" style={{ 
                display: "block",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                fontSize: "1.2rem",
                color: "#FFC107",
                fontFamily: "Open Sans, sans-serif"
             }} onClick={profileBtnHandler} >{user.username}</a>
        </Box>
    );
}