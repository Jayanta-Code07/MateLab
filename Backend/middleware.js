

export const isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        return res.status(400).json({
            success: false,
            message: "You need to logIn...",
        })
    }
    next();
}