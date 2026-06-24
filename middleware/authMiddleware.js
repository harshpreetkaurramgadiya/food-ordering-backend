import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const authMiddleware = async (req, res, next) => {
    try {
        console.log("Authorization =",req.headers.authorization);
    const authHeader= req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({
            message:"No token provided"
        });
    }
    const token= authHeader.split(" ")[1];

    const decoaded= jwt.verify(token, process.env.JWT_SECRET);

    const user= await User.findById(decoaded.id).select("-password");

    if(!user){
        return res.status(401).json({
            message:"User not found"
        });
    }

    req.user= user;

    next();
    
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export default authMiddleware;