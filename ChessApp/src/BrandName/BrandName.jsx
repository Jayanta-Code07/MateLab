

import "./BrandName.css";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { useNavigate } from "react-router-dom";

export default function BrandName({ content }) {
    const navigate=useNavigate();
    return (
        <ListItem  disablePadding>
            <ListItemButton className="brand-button" onClick={()=>navigate("/")} >

                <ListItemIcon className="brand-icon-wrapper">
                    <img
                        src={content.icon}
                        alt="MateLab"
                        className="brand-icon"
                    />
                </ListItemIcon>

                <ListItemText
                    primary={content.Name}
                    className="brand-text"
                />

            </ListItemButton>
        </ListItem>
    );
}