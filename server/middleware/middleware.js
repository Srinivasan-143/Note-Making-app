import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const middleware =async (req,res,next)=>{
    try{
    const token =req.headers.authorization.split(' ')[1];
    console.log("Auth header:", req.headers.authorization);

    if(!token){
        return res.status(401).json({success:false,message:"unauthorized"});
    }
    const decoded = jwt.verify(token,"secretkeynoteapp@123");

    if(!decoded){
        return res.status(401).json({success:false,message:"wrong token"});
    }

    const user = await User.findById(decoded.id);
    if(!user){
        return res.status(404).json({success:false,message:"No user"});
    }
    const newuser = {name : user.name,id : user._id};
    req.user = newuser;
    next();

}catch(error){
        return res.status(500).json({success:false,message:"please login"});

}

}

export default middleware;