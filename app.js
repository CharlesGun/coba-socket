import express from "express";
import http from "http";
import {
  Server
} from "socket.io";

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Health check (penting buat deploy)
app.get("/", (req, res) => {
  res.send("Socket.IO server is running 🚀");
});

// SOCKET LOGIC
io.on("connection", (socket) => {

  // Terima data dari client (P2P)
  socket.on("message", (data) => {

    // BALAS HANYA KE CLIENT INI
    socket.emit("response", {
      status: "ok",
      echo: data
    });
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// PORT untuk deployment
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Socket.IO server running on port ${PORT}`);
});