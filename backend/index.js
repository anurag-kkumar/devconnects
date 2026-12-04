
import express from "express";
import database from "./database.js";
import Routes from "./routes.js";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import fileUpload from "express-fileupload";

dotenv.config();

const app = express();

// CORS configuration
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// Request body middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// File upload middleware
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
    createParentPath: true,
    limits: {
      fileSize: 5 * 1024 * 1024,
    },
    abortOnLimit: true,
  })
);

// HTTP server
const server = http.createServer(app);

// Socket.IO configuration
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// API routes
app.use("/", Routes);

// Health check
app.get("/", (req, res) => {
  res.send("DevConnect API is running");
});

// Socket.IO events
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join room
  socket.on("join_room", (room) => {
    socket.join(room);
    console.log(`User ${socket.id} joined room: ${room}`);
  });

  // Typing indicator
  socket.on("typing", (data) => {
    socket.to(data.room).emit("display_typing", data.username);
  });

  // Send message
  socket.on("send_message", (data) => {
    try {
      if (data.room && (data.text || data.file)) {
        io.to(data.room).emit("receive_message", data);
        console.log("Message sent to room:", data.room);
      } else {
        console.error("Invalid data for send_message event");
      }
    } catch (error) {
      console.error("Socket message error:", error.message);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Connect database and start server
const PORT = process.env.PORT || 8080;

const startServer = async () => {
  try {
    await database();

    server.listen(PORT, () => {
      console.log(`DevConnect backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Backend startup failed:", error);
    process.exit(1);
  }
};

startServer();
