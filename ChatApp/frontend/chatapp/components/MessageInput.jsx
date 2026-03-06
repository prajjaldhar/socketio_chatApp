import React, { useState, useRef } from "react";

const MessageInput = ({ sendMessage }) => {
  const [message, setMessage] = useState("");
  const textareaRef = useRef(null);

  const handleSend = () => {
    if (!message.trim()) return;

    sendMessage(message);
    setMessage("");

    textareaRef.current.style.height = "auto";
  };

  const handleChange = (e) => {
    setMessage(e.target.value);

    const textarea = textareaRef.current;
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-end gap-2 p-3 bg-gray-100 border-t">
      <textarea
        ref={textareaRef}
        value={message}
        onChange={handleChange}
        onKeyDown={handleKeyPress}
        placeholder="Type a message"
        rows="1"
        className="flex-1 px-4 py-2 rounded-xl border outline-none
        resize-none max-h-40 overflow-y-auto focus:ring-2 focus:ring-green-400"
      />

      <button
        onClick={handleSend}
        className="text-white bg-gray-800 p-2 h-12 w-12 cursor-pointer hover:bg-gray-900 rounded-full"
      >
        ➤
      </button>
    </div>
  );
};

export default MessageInput;
