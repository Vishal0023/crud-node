import app from "./app.js";
import dotenv from "dotenv";
import http from "http";
import connectToDb from "./connectToDb.js"
dotenv.config({quiet:true});
const PORT =5300;
connectToDb()
const server =http.createServer(app);

server.listen(PORT),()=>{
    console.log("your server is running on the", PORT, "port")
}