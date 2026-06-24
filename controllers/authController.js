import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone, location } = req.body;
        if (!name || !email || !password || !phone || !location) {
            return res.status(400).json({
                message: "Please fill in all the required fields to proceed."
            });
        }
        const existingUser = await User.findOne({
            email,
        });
        if (existingUser) {
          return res.status(400).json({
                message: "Email already exists!"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            location
        });
        await newUser.save();

        const token = jwt.sign(
            { id: newUser._id },
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );

        return res.status(201).json({
            message: "User registered successfully!",
            token,
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

const loginUser= async(req,res)=>{
    try{
        const {email,password}= req.body;
        if(!email || !password){
            return res.status(400).json({
                message:"Email and password is required"
            });
        }
        const user= await User.findOne({email});
           
        if(!user){
            return res.status(400).json({
                message:"User not found"
            });
        }
        const isMatch= await bcrypt.compare(
            password,
            user.password
        )
        if(!isMatch){
            return res.status(400).json({
                message:"Invalid Credentials"
            });
        }
        const token= jwt.sign(
           { id:user._id },
           process.env.JWT_SECRET,
           {expiresIn:"7d"}
        );
        res.status(200).json({
            message:"Login successful",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });
    } catch(error){
        return res.status(500).json({
            message:error.message
        });
    }
    
};

const makeAdmin = async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { email: "harsh@gmail.com" },
            { role: "admin" },
            { new: true }
        );

        res.json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getProfile = async (req, res) => {
    try {
        return res.status(200).json({
            user: req.user
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = req.user;

        user.name = name || user.name;
        user.email = email || user.email;

        await user.save();

        return res.status(200).json({
            message: "Profile updated successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export { registerUser,loginUser,makeAdmin,getProfile,updateProfile };

