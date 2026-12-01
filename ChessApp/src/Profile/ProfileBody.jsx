

import { Box } from "@mui/material";
import Graph from "./Graph";
import UserBox from "./UserBox";
import UserBatch from "./UserBatch";
import ActivityGraph from "./ActivityGraph";
import "../ProfileStyle/ProfileBody.css"

export default function ProfileBody(){

    return (
        <Box className="profile-body" >
            <Box className="RatingBox" >
                <Graph color={"#FFC107"} graphFor={"Match"} />
                <Graph color={"#769656"} graphFor={"Puzzel"} />
            </Box>
            <Box className="RatingBox" >
                <UserBox />
                <UserBatch />
            </Box>
            <Box className="RatingBox" >
                <ActivityGraph />
            </Box>
            <Box className="RatingBox" ></Box>
        </Box>
    );
}