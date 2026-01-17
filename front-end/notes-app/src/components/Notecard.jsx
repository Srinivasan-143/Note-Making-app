import React from "react";
import './notecard.css'
const Notecard = ({note,onEdit,deletenote})=>{

    return(
        <div className="edit">
            <h1>{note.title}</h1>
            <p>{note.description}</p>

            <button onClick={()=>onEdit(note)}>edit</button>

            <button onClick={()=>{deletenote(note._id)}}>delete</button>
            
        </div>
    )
}
export default Notecard;