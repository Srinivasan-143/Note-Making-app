import mongoose from "mongoose";

const connectMongoDB = async ()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/note_app");
        console.log("database connected")
    }
    catch(error){
        console.log("db connection error"+error)
    }
}
export default connectMongoDB;