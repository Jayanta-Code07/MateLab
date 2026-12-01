

import { Box } from "@mui/material";
import Sidebar from "../Home/Sidebar";
import ProfileBody from "./ProfileBody";

export default function ProfilePage(){
    return (
        <Box sx={{
            display: "flex",
            width: "100%",
            height: "100vh",
            overflow: "hidden"
        }}>
            <Sidebar />
            <ProfileBody />
        </Box>
    );
}