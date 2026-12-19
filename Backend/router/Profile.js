
import express from "express";
const router = express.Router();
import User_Profile from "../models/profile.js";
import { isLoggedIn } from "../middleware.js"
import profileStorage from "../cloudConfig.js"
import multer from "multer";
const upload = multer({ storage: profileStorage });
import { v2 as cloudinary } from "cloudinary";

router.get("/:userId", isLoggedIn, async (req, res) => {
    const { userId } = req.params;
    const profile = await User_Profile.findById(userId);
    if (!profile) {
        return res.status(404).json({
            success: false,
            message: "Profile not found..."
        })
    }
    return res.status(200).json({
        success: true,
        message: "Profile found successfully...",
        profile
    })
})

router.post("/details", isLoggedIn, async (req, res) => {
    const user = req.body;
    console.log(user);
    const margeProfile = await User_Profile.findWithUserTable(user.user_id);
    if (!margeProfile) {
        return res.status(404).json({
            success: false,
            message: "Profile not found..."
        })
    }
    return res.status(200).json({
        success: true,
        message: "Profile found successfully...",
        margeProfile,
    })
})

router.put("/PicChange", isLoggedIn, upload.single("attachment"), async (req, res) => {
    const user=JSON.parse(req.body.user);
    const img = req.file;
    if (!user) {
        return res.status(401).json({
            success: false,
            message: "You are not authorized..."
        })
    }
    if (!img) {
        return res.status(400).json({
            success: false,
            message: "Please upload a valied image"
        })
    }
    console.log("changing profile pic..")
    const oldProfile = await User_Profile.findById(user.user_id);

    if (!oldProfile) {
        await cloudinary.uploader.destroy(req.file.filename);

        return res.status(404).json({
            success: false,
            message: "Profile not found..."
        });
    }
    const newProfile = await User_Profile.UpdateImage(
        user.user_id,
        img.path,
        img.filename
    )
    if (oldProfile.image_public_id) {
        try {
            await cloudinary.uploader.destroy(
                oldProfile.image_public_id
            );
        } catch (error) {
            console.error("Old image deletion failed:", error);
        }
    }

    return res.status(201).json({
        success: true,
        message: "successfully change the profile picture..."
    })

})

export default router;