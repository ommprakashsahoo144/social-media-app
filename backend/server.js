const express = require("express");
const http = require("http");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const friendRoutes = require("./routes/friendRoutes");
const postRoutes = require("./routes/postRoutes");
const chatRoutes = require("./routes/chatRoutes");
const Message = require("./models/Message");

const app = express();
const server = http.createServer(app);
const { Server } = require("socket.io");

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/friends", friendRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/chat", chatRoutes);

// connect DB
connectDB();

const io = new Server(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] },
});

// Map of userId -> socketId
const onlineUsers = new Map();

// For auth on socket handshake, we'll accept a token in query and verify
const jwt = require("jsonwebtoken");
const User = require("./models/User");

io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Authentication error: token missing"));
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    next();
  } catch (err) {
    console.error("Socket auth error:", err.message);
    next(new Error("Authentication error"));
  }
});

io.on("connection", (socket) => {
  const uid = socket.userId;
  onlineUsers.set(uid, socket.id);
  console.log("Socket connected:", uid, socket.id);

  socket.on("sendMessage", async ({ to, text }) => {
    try {
      const from = uid;
      const message = new Message({ from, to, text });
      await message.save();

      const toSocket = onlineUsers.get(String(to));
      const payload = { from, to, text, createdAt: message.createdAt };

      if (toSocket) io.to(toSocket).emit("receiveMessage", payload);
      socket.emit("messageSent", payload);
    } catch (err) {
      console.error("sendMessage error:", err);
    }
  });

  socket.on("disconnect", () => {
    onlineUsers.forEach((sid, userId) => {
      if (sid === socket.id) onlineUsers.delete(userId);
    });
    console.log("Socket disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));
