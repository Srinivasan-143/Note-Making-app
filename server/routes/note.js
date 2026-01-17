import express from "express";
import Note from "../models/note.js";
import middleware from "../middleware/middleware.js";

const router = express.Router();

router.post('/add',middleware,async(req,res)=>{
    try{
    
    const {title,description} = req.body;

    if (!title || !description || !req.user?.id) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const newNote = new Note({
        title,
        description,
        userId : req.user.id
    });

    const savedNote = await newNote.save();

    return res.status(201).json({success:true,message:"Note created successfully"});
    }
    
    catch(error){
    return res.status(500).json({ success: false, message: "Error saving note", error: error.message });
 
    }
});

router.get('/',middleware,async (req,res)=>{
  try{
    const notes =await Note.find({userId:req.user.id});
    return res.status(200).json({success:true,notes});
    
  }catch(error){
    return res.status(500).json({success:false,message:"cannot retrieve notes(data)"});

  }
});

router.put('/:id',async (req,res)=>{
  try{
    const {id} = req.params;
    const updatenote =await Note.findByIdAndUpdate(id,req.body);
    return res.status(200).json({success:true,updatenote});
    
    }catch(error){
    return res.status(500).json({success:false,message:"cannot update notes(data)"});

  }
});


router.delete('/:id',async (req,res)=>{
  try{
    const {id} = req.params;
    const deletenote =await Note.findByIdAndDelete(id);
    return res.status(200).json({success:true,deletenote});
    
    }catch(error){
    return res.status(500).json({success:false,message:"cannot delete notes(data)"});

  }
});

export default router;