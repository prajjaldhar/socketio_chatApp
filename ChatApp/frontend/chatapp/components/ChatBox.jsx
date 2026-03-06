import React, { useEffect, useState } from "react";
import socket from "../socket/socket";
import { getMessages } from "../services/api";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

const ChatBox = () => {
  const [username, setUsername] = useState(null);
  const [messages, setMessages] = useState([]);

  // user join logic
  useEffect(() => {
    let username = sessionStorage.getItem("chatUser");
    console.log("current user:>>>", username);
    setUsername(username);

    if (!username) {
      username = prompt("Enter your name");
      sessionStorage.setItem("chatUser", username);
    }

    socket.emit("join", username);
  }, []);

  // fetch old messages
  useEffect(() => {
    const loadMessages = async () => {
      const res = await getMessages();
      setMessages(res.data.data);
    };

    loadMessages();
  }, []);

  // listen real-time messages
  useEffect(() => {
    socket.on("chatMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("chatMessage");
  }, []);

  const sendMessage = (text) => {
    socket.emit("chatMessage", text);
  };

  return (
    <div>
      <div className="bg-white shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-green-600 text-white p-3 font-semibold">
          {username}
        </div>

        {/* Messages */}
        <div className="overflow-y-auto">
          <MessageList messages={messages} />
        </div>

        {/* Input */}
        <MessageInput sendMessage={sendMessage} />
      </div>
    </div>
  );
};

export default ChatBox;
