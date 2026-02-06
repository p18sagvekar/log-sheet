
require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const io = require("socket.io")(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

let logs = [];

app.post("/api/logs", (req,res)=>{
  logs.push(req.body);
  io.emit("refreshData");
  res.json({success:true});
});

app.get("/api/logs", (req,res)=>res.json(logs));

server.listen(process.env.PORT || 4000, ()=>{
  console.log("Backend running");
});
