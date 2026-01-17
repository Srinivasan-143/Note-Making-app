import { Navigate } from "react-router-dom";
import Login from "./pages/Login";
const Privateroute = ({children})=>{
    const val = localStorage.getItem("token");
    if(val){
    console.log(val);
    }
    else{
            console.log("no output");
    }
   
        return val ? children : <Navigate to="/login" replace />;
}
export default Privateroute;