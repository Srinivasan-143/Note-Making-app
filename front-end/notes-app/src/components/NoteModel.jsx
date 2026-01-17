import React, { useEffect, useState } from "react";
import axios from "axios";
import './notemodel.css';

const NoteModel = ({closemodel,addnote,currentnote,editnote})=>{
   const [title, settitle] = useState(currentnote?.title || "");
    const [description, setdescription] = useState(currentnote?.description || "");
    useEffect(()=>{
        if(currentnote){
            settitle(currentnote.title);
            setdescription(currentnote.description);

        }
    },[currentnote]);

   const handlesubmit = async (e)=>{
        e.preventDefault();
        if(currentnote){
            editnote(currentnote._id,title,description);

        }else{
        addnote(title,description);
        }
    }

    return(
        <div className="add">

            <div className="full">
            <form onSubmit={handlesubmit} className="forms">
            <h1>{currentnote ? "edit note":"Add new note"}</h1>

            <input type="text" 
            value={title}
            onChange={(e)=>{settitle(e.target.value)}}
            placeholder="enter note"
            />

            <input type="text"
            value={description}
            onChange={(e)=>{setdescription(e.target.value)}}
            placeholder="description"
             />
            <button>{currentnote ? "edit note":"add note"}</button>
            <button onClick={closemodel}> cancel</button>
            </form>
        </div>
        </div>
    )
}
export default NoteModel;