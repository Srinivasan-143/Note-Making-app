import React from "react";
import { Link } from "react-router-dom";
import { useauth } from "./context/ContextProvider";
import './navbar.css';
const Navbar = ({setquery})=>{
    const {user,logout} =  useauth();
    console.log(user);
    return(
        <div className="full-nav">
            <h2>Noteapp</h2>
            <br />
            <input type="text" placeholder="search"
            onChange={(e)=>{setquery(e.target.value)}} 

            />
            
            {!user ? (<>
            <br />
            <Link to="/login">Login</Link>
            <br />
            <Link to="/register">signup</Link>
            <br />
            </>)
            :(
            <>
            
            <span>{user.name} </span>
            <button onClick={logout}>Logout</button>
            </>
            )
            }
            

        </div>
    )
}
export default Navbar;