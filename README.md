# 🚀 Socket.IO Real-Time Chat Application

![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react\&logoColor=white)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=node.js\&logoColor=white)
![Express](https://img.shields.io/badge/Server-Express-000000?logo=express\&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Realtime-Socket.IO-010101?logo=socket.io\&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/UI-TailwindCSS-38B2AC?logo=tailwindcss\&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

A **real-time chat application** built using **React, Node.js, Express, and Socket.IO** that allows multiple users to communicate instantly through a clean and responsive interface.

This project demonstrates how **WebSocket-based bidirectional communication** enables real-time messaging between clients without refreshing the page.

---

# 📌 Features

* 💬 Real-time messaging using **Socket.IO**
* 👥 Multiple users can join and chat simultaneously
* ⚡ Instant message broadcasting
* 🧑 Username-based identification using **sessionStorage**
* 💭 Chat bubble UI for sender and receiver
* 🎨 Responsive UI built with **React + Tailwind CSS**
* 🔄 Auto-updating message list
* ⌨️ Enter to send message

---

# 🧰 Tech Stack

## Frontend

* React
* Tailwind CSS
* Socket.IO Client

## Backend

* Node.js
* Express.js
* Socket.IO

---

# 📂 Project Structure

```
socketio_chatApp
│
├── frontend
│   ├── components
│   │   ├── ChatBox.jsx
│   │   ├── MessageInput.jsx
│   │   └── MessageList.jsx
│   │
│   ├── services
│   │   └── api.js
│   │
│   ├── socket
│   │   └── socket.js
│   │
│   └── App.jsx
│
└── backend
    │
    ├── config
    │   └── env.js
    │
    ├── controllers
    │   └── messageController.js
    │
    ├── routes
    │   └── messageRoutes.js
    │
    ├── sockets
    │   └── socketHandler.js
    │
    └── server.js

    
```

---

# ⚙️ How It Works

1. The React frontend connects to the backend using **Socket.IO Client**
2. A user sends a message from the chat interface
3. The client emits a **chatMessage** event
4. The Node.js server listens for the event
5. The server broadcasts the message to all connected clients
6. Every connected user instantly receives the message

---

# 🔌 Socket.IO Event Flow

```
Client (React)
   │
   │ emit("chatMessage")
   ▼
Socket.IO Server (Node.js)
   │
   │ broadcast.emit("chatMessage")
   ▼
All Connected Clients
```

---

# 📥 Installation

## Clone Repository

```
git clone https://github.com/prajjaldhar/socketio_chatApp.git
```

---

## Backend Setup

```
cd backend
npm install
node server.js
```

Server runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```
cd frontend
npm install
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

# 📚 Learning Objectives

This project demonstrates:

* Real-time communication using **WebSockets**
* Event-driven architecture with **Socket.IO**
* Client-server messaging flow
* Managing real-time state updates in **React**
* Building a simple live chat system

---

# 📝 Article / Reference

To understand the concept behind this project in more detail:

https://medium.com/p/cbf91fe1ee07?postPublishedType=initial

---

# 🚀 Future Improvements

* Private chat rooms
* Typing indicators
* Online users tracking
* Message delivery status
* Database integration for chat history
* Authentication system
* File sharing support

---

# 👨‍💻 Author

**Prajjal Dhar**

MERN Stack Developer 
Interested in **Real-Time Systems, DevRel, and Developer Tools**

GitHub:
https://github.com/prajjaldhar
