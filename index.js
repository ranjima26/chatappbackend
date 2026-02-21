require("dotenv").config();
const express = require("express");
const cors = require("cors");
const router = require("./router");
require("./connection");


const http = require("http");
const { Server } = require("socket.io");

const Dashboardserver = express();

Dashboardserver.use(cors());
Dashboardserver.use(express.json());
Dashboardserver.use(router);

const PORT = 4000;


const server = http.createServer(Dashboardserver);


const io = new Server(server, {
    cors: {
        origin: "http://localhost:4200",
        methods: ["GET", "POST"]
    }
});

// Socket connection
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("sendMessage", (data) => {
        console.log("Message received:", data);

        // Broadcast to all connected users
        io.emit("receiveMessage", data);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});
Dashboardserver.get("/", (req, res) => {
    res.status(200).send("Dashboard server running")})

//here using server.listern
server.listen(PORT, () => {
    console.log(`Dashboard server started running at port number: ${PORT}`)})

