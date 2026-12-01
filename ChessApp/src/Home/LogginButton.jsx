

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import "../HomeStyle/LogginButton.css"
import LogginForm from "./LogginForm";
import { useState } from "react";
import { handleLogInButton } from "../Hooks/AuthHandler";

export default function LogginButton({ AppInfo }){
    const [logginFormOpen, setLogginFormOpen]=useState(false);
    return (
        <Box sx={{
            display: "flex",
            justifyContent: "center",
            padding: "5px"
        }} >
            <Button variant="contained" className="loggin-btn" onClick={()=>handleLogInButton(setLogginFormOpen)} >Log In</Button>
            <LogginForm logginFormOpen={logginFormOpen} setLogginFormOpen={setLogginFormOpen} AppInfo={AppInfo} />
        </Box>
    )
}