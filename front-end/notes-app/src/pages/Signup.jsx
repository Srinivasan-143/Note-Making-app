import React from "react";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import './signup.css';
const Signup = ()=>{
    const[name,setname] = useState("");
    const[email,setemail] = useState("");
    const[password,setpassword] = useState("");
    const navigate = useNavigate();

    const handlesubmit = async (e)=>{
        e.preventDefault();
        try{
            const response = await axios.post("http://localhost:5000/auth/register",{name,email,password});
            if(response.data.success){
                localStorage.setItem("token",response.data.token);
                navigate('/login');
            }
        }catch(error){
            console.log(error);
        }
    }

    return(
        <div className="full-login">
            <form onSubmit={handlesubmit} className="forms"> 
                <h2>Signup</h2>

                <div className="row">
                    <label htmlFor="name">Name</label>
                    <input type="text" placeholder="Enter name" required
                    onChange={(e)=>{setname(e.target.value)}}
                    
                    />
                </div>
                <div className="row">
                    <label htmlFor="email">E-mail</label>
                    <input type="email" placeholder="Enter email" required 
                    onChange={(e)=>{setemail(e.target.value)}}

                    />
                </div>
                <div className="row">
                    <label htmlFor="password">Password</label>
                    <input type="password" placeholder="Enter password" required 
                    onChange={(e)=>{setpassword(e.target.value)}}
                    />
                </div>
                <button>signup</button>
                <p>Already  have account <Link to="/login">Login</Link></p>
            </form>
        </div>
    )
}
export default Signup;