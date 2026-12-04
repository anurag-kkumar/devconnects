
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST"],
}));

app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join private chat room
  socket.on("join_room", (room) => {
    if (!room) return;

    socket.join(room);

    console.log(`Socket ${socket.id} joined room: ${room}`);
  });

  // Send message to room
  socket.on("send_message", (data) => {
    if (!data || !data.room || !data.text?.trim()) {
      return;
    }

    console.log("Server received message:", data);

    // Send message to everyone in the room
    io.to(data.room).emit("receive_message", data);
  });

  // Handle typing notification
  socket.on("typing", (data) => {
    if (!data?.room) return;

    socket.to(data.room).emit("display_typing", data.username);
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = 8080;

server.listen(PORT, () => {
  console.log(`Chat server running on port ${PORT}`);
});
