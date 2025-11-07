import cookieParser from "cookie-parser"
import express from "express"
import router from "./routes/routes.js"

const app =express();

app.use(cookieParser())
app.use(express.json())

app.use("/api",router)

app.get('/', (req,res)=>{
    res.end("we are in backend");
    console.log("here we are in console")
})

export default app;