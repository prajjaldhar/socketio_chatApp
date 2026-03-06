import React from "react";

const MessageList = ({ messages }) => {
  const currentUser = sessionStorage.getItem("chatUser");

  return (
    <div className="flex flex-col gap-2 p-4 min-h-[82vh] overflow-y-auto bg-[#e5ddd5]">
      {messages.map((msg, index) => {
        const isOwn = msg.userId === currentUser;

        return (
          <div
            key={index}
            className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs px-3 py-2 rounded-lg shadow
              ${isOwn ? "bg-[#DCF8C6]" : "bg-white"}`}
            >
              <p
                className={`text-xs font-semibold ${
                  isOwn ? "text-red-500" : "text-green-600"
                }`}
              >
                {msg.userId}
              </p>

              <p className="text-sm text-gray-800 wrap-break-word">
                {msg.message}
              </p>

              <p className="text-[10px] text-gray-500 text-right mt-1">
                {msg.time}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MessageList;
