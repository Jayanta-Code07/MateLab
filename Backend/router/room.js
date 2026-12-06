
import express from "express";
const router=express.Router();
import Redis from "ioredis";
import { isLoggedIn } from "../middleware.js";

const redis= new Redis(process.env.REDIS_URL || "redis://localhost:6379");

router.get("/:id/player-info",isLoggedIn, async(req,res)=>{
    const { id }=req.params;
    const matchKey=`match:${id}`;
    const roomDetails=await redis.get(matchKey);
    if(!roomDetails)return res.status(404).json({
        success: false,
        message: "Room Expired or Not Exists"
    })
    res.status(200).json({
        success: true,
        details: roomDetails,
        message: "Room Found Successfully"
    })
})

export default router;