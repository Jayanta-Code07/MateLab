
import { Dialog } from "@mui/material";
import DefaulLoader from "./assets/DefaultAssets/DefaultLoader.gif";

export default function BlockApp({ AppInfo }) {

    if (!AppInfo.blockApp) return null;

    return (
        <Dialog open={true}>
            <img src={DefaulLoader} alt="" />
        </Dialog>
    );
}
