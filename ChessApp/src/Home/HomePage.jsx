
import Sidebar from "./Sidebar"
import Box from "@mui/material/Box"
import Body from "./Body"
import { Dialog } from "@mui/material"

export default function HomePage({AppInfo}){
    return (
        <>
            <Box sx={{ display: 'flex' }}  >
                <Sidebar AppInfo={AppInfo} />
                <Body />
            </Box>
            <Dialog open={AppInfo.blockApp} />
        </>
    )
}