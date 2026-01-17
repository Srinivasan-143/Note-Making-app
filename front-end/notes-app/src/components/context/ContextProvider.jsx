import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
const authContext = createContext();


const ContextProvider = ({children})=>{

    const[user,setuser] =useState(null);
    const login =(user)=>{
          console.log("Logging in:", user);
        setuser(user);
    }

    const logout = ()=>{
        localStorage.removeItem("token");
        setuser(null);
        <Navigate to='/login' replace/>
    }

    useEffect(()=>{
        const verifyuser =async ()=>{
        try{
        const res = await axios.get("http://localhost:5000/auth/verify",
            {headers:{
                    Authorization :`Bearer ${localStorage.getItem("token")}`,
                }
            }
        );
        if(res.data.success){
            setuser(res.data.user)
        }
        else{
            setuser(null);
        }
    }catch(error){
        console.log(error);
    }
    }
    verifyuser();
    },[]
    );


    return (
        <div>
            <authContext.Provider value={{user,login,logout}}>
                {children}
            </authContext.Provider>
        
        
        
        </div>
    )
}
export const useauth = ()=> useContext(authContext);
export default ContextProvider;