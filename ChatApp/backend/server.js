const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const cors = require("cors");
const morgan = require("morgan");

const { PORT } = require("./config/env");

const messageRoutes = require("./routes/messageRoutes");
const socketHandler = require("./sockets/socketHandler");

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

const server = http.createServer(app);

//io instance:
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// socket handler logic
socketHandler(io);

// REST API routes
app.use("/api", messageRoutes);

app.get("/", (req, res) => {
  res.send(`Chat Backend Running on ${PORT}`);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
