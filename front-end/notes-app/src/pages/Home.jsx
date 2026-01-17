import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import NoteModel from "../components/NoteModel";
import axios from "axios";
import Notecard from "../components/Notecard";
import { toast } from "react-toastify";
import './home.css';

const Home = ()=>{

    const [modelopen,setmodelopen] =useState(false);
    const [notes,setnotes] = useState([]);
    const [currentnote,setcurrentnote] = useState(null);
    const [query,setquery]=useState('');
    const [filterdnotes,setfilterednotes]= useState(false);


    useEffect(()=>{
        fetchnotes();
    },[]);

    useEffect(()=>{
        setfilterednotes(notes.filter((note)=>
            note.title.toLowerCase().includes(query.toLocaleLowerCase()) ||
            note.description.toLowerCase().includes(query.toLocaleLowerCase())

    ));

    },[query,notes]);




    const fetchnotes = async()=>{
            try{
                const {data} = await axios.get("http://localhost:5000/note",
                    {headers:{
                    Authorization :`Bearer ${localStorage.getItem("token")}`,
                }
            }
                );
                setnotes(data.notes);
                
            }
            catch(error)
            {
                console.log(error);
            }
        }
    const closemodel = ()=>{
        setmodelopen(false);
    }

    const onEdit = (note)=>{
        setcurrentnote(note);
        setmodelopen(true);
    }

    const addnote =async (title,description)=>{
          try{
            const response = await axios.post("http://localhost:5000/note/add",
                {title,description},
                {headers:{
                    Authorization :`Bearer ${localStorage.getItem("token")}`,
                }
            }
            );
            if(response.data.success){
                fetchnotes();
                closemodel();
            }
        }catch(error){
            console.log(error);
        }
    }

    const editnote =async(id,title,description)=>{
        try{
            const response = await axios.put(`http://localhost:5000/note/${id}`,
                {title,description},
                {headers:{
                    Authorization :`Bearer ${localStorage.getItem("token")}`,
                }
            }
            );
            if(response.data.success){
                fetchnotes();
                closemodel();
            }
        }catch(error){
            console.log(error);
        }

    }

    const deletenote =async(id)=>{
        try{
            const response = await axios.delete(`http://localhost:5000/note/${id}`,
                {headers:{
                    Authorization :`Bearer ${localStorage.getItem("token")}`,
                }
            }
            );
            if(response.data.success){
                toast.success("deleted successfully")
                fetchnotes();
            }
        }catch(error){
            console.log(error);
        }

    }


    return(
        <div>
            <Navbar setquery={setquery}/>
            <div className="home">
                <div className="full-content">
            {filterdnotes.length > 0 ? filterdnotes.map(note=> (
                <Notecard note={note} 
                onEdit={onEdit}
                currentnote={currentnote}
                deletenote={deletenote}
                />
            )):
            <p>no notes-data found</p>
            }
           

            <button className="add-btn"
            onClick={() => {
                setcurrentnote(null);
                setmodelopen(true);
            }}
            >
            <h1>+</h1>
            </button>

            {modelopen && <NoteModel closemodel={closemodel} 
            addnote={addnote} 
            currentnote={currentnote}
            editnote={editnote}
            /> }
             </div>
        </div>
        </div>
    )
}
export default Home;