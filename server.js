const express=require("express");const cors=require("cors");
const app=express();app.use(cors());
app.get("/",(q,r)=>r.send("Backend is running successfully!"));
app.get("/api/message",(q,r)=>r.json({message:"Hello from Node.js Backend!"}));
app.listen(process.env.PORT||5000);