
import Sidebar from "./Sidebar"
import Box from "@mui/material/Box"
import Body from "./Body"

export default function HomePage({AppInfo}){
    return (
        <>
            <Box sx={{ display: 'flex' }}  >
                <Sidebar AppInfo={AppInfo} />
                <Body />
            </Box>
        </>
    )
}