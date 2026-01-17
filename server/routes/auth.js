import express from "express";
import User from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import middleware from "../middleware/middleware.js";
const router = express.Router();

router.post('/register',async(req,res)=>{
    try{

    const {name,email,password} = req.body;
    const user = await User.findOne({email});
    if(user){
        return res.status(409).json({success:false,message:"user exist"});
    }
    const hashedpassword = await bcrypt.hash(password,10);

    const newUser = new User({
        name,email,password:hashedpassword
    });
    await newUser.save();
    return res.status(200).json({success:true,message:"Account created successfully"});
    }
    catch(error){
      return res.status(500).json({success:false,message:"error in account creation"});

    }
});

router.post('/login',async(req,res)=>{
    try{

    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(409).json({success:false,message:"user not exist"});
    }
    const checkpassword = await bcrypt.compare(password,user.password);
    if(!checkpassword){
        return res.status(409).json({success:false,message:"wrong password or credentials"});

    }

    const token = jwt.sign({id: user._id},"secretkeynoteapp@123",{expiresIn:"5h"});

    return res.status(200).json({success:true,token,user:{name:user.name},message:"Login successfully"});
    }
    catch(error){
      return res.status(500).json({success:false,message:"error in Login"});

    }
});


router.get('/verify',middleware,async(req,res)=>{
    return res.status(200).json({success:true,user:req.user});

});

export default router;