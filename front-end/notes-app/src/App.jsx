import React from "react";
import {BrowserRouter , Routes , Route} from 'react-router-dom'
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import {ToastContainer} from 'react-toastify';
// the below line is optional
import 'react-toastify/dist/ReactToastify.css';
import ContextProvider from "./components/context/ContextProvider";
import Privateroute from "./Privateroute";
import { Navigate } from "react-router-dom";
const App = ()=>{
      const user = localStorage.getItem("token");
      console.log(user);
      if(user){
    console.log(user);
    }
    else{
            console.log("no output");
    }

    return(
      <div>
        <ContextProvider>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Privateroute><Home/></Privateroute>}/>
          <Route path="/register" element={<Signup/>}/>
          <Route path="/login" element={<Login/>}/>

        </Routes>
        <ToastContainer/>
        </BrowserRouter>
        </ContextProvider>
      </div>
    )
}
export default App;