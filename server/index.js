import express from "express";
import cors from 'cors';
import connectMongoDB from "./db/db.js";

import autRouter from './routes/auth.js';
import NoteRouter from './routes/note.js';



const app = express();
const port = 5000;

app.use(express.json());
app.use(cors());
app.use('/auth',autRouter);
app.use('/note',NoteRouter);


app.listen(port,()=>{
    connectMongoDB();
    console.log("server is running");
})
