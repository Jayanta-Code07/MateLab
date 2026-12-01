
import express from "express";
const router=express.Router();
import User_Profile from "../models/profile.js";
import { isLoggedIn } from "../middleware.js"

router.get("/:userId",isLoggedIn, async(req,res)=>{
    const {userId} =req.params;
    const profile= await User_Profile.findById(userId);
    if(!profile){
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

router.post("/details", isLoggedIn, async(req,res)=>{
    const user =req.body;
    console.log(user);
    const margeProfile=await User_Profile.findWithUserTable(user.user_id);
    if(!margeProfile){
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

export default router;