import { Dialog } from "@mui/material";

import DefaulLoader from "./assets/DefaultAssets/DefaultLoader.gif"

export default function BlockApp({AppInfo}){
    return (
        <Dialog open={AppInfo.blockApp}>
            <img src={DefaulLoader} alt="" />
        </Dialog>
    )
}