let messages = [];
module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // user join event
    socket.on("join", (userId) => {
      socket.userId = userId;

      console.log(`User joined with id: ${userId}`);
    });

    socket.on("chatMessage", (msg) => {
      console.log("Message recieved by server socket io: ", msg);
      const newMessage = {
        userId: socket.userId,
        socketId: socket.id,
        date: new Date().toISOString().split("T")[0],
        time: new Date().toLocaleString().split(",")[1].trim(),
        message: msg,
      };
      messages.push(newMessage);
      io.emit("chatMessage", newMessage);
      console.log("stored messages: ", messages);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};
