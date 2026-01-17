import React from "react";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useauth } from "../components/context/ContextProvider";
import './login.css';
const Login = ()=>{
    const[email,setemail] = useState("");
    const[password,setpassword] = useState("");
    const navigate = useNavigate();

    const {login}  = useauth();

    const handlesubmit = async (e)=>{
        e.preventDefault();
        try{
            const response = await axios.post("http://localhost:5000/auth/login",{email,password});
            if(response.data.success){
                localStorage.setItem("token", response.data.token);
                login(response.data.user);
                navigate('/');
            }
        }catch(error){
            console.log(error);
        }
    }

    return(
        <div className="full-login">
            <form onSubmit={handlesubmit} className="forms"> 
                <h2>Login</h2>

                <div className="row">
                    <label htmlFor="email">E-mail : </label>
                    <input type="email" placeholder="Enter email" required 
                    onChange={(e)=>{setemail(e.target.value)}}

                    />
                </div>
                <div className="row">
                    <label htmlFor="password">Password : </label>
                    <input type="password" placeholder="Enter password" required 
                    onChange={(e)=>{setpassword(e.target.value)}}
                    />
                </div>
                <button>Login</button>
                <p>Don't have account? <Link to="/register">Signup</Link></p>
            </form>
        </div>
    )
}
export default Login;