# Real-Time Socket.IO Classroom Chat

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To implement bi-directional, real-time room-based messaging using **Node.js**, **Express.js**, and **Socket.IO** WebSockets.

## 2. Connections & Architecture
- **Backend (`server/server.js`):** Creates an HTTP server wrapping Express (`^5.3.0`) and attaches a Socket.IO (`^4.8.4`) `Server` with CORS enabled (`origin: "*"`). Serves the `client/` directory as static files and listens on port `3000`.
- **Frontend (`client/index.html` & `client/script.js`):** Loads `/socket.io/socket.io.js` served automatically by the Node/Socket.IO server, connects via `io()`, emits `join-room` and `send-message` events, and appends incoming `receive-message` payloads to `#messages`.
- **Event Protocol:**
  - Client → Server: `join-room` (`roomName`), `send-message` (`{ sender, room, message }`)
  - Server → Room Clients: `user-joined` (`socket.id`), `receive-message` (`{ sender, message }`)

## 3. Installation & How to Run
- **Prerequisites:** Node.js (v18+ or LTS) and npm.
1. Install server dependencies:
   ```bash
   cd Theory/SocketIO-Chat/server
   npm install
   ```
2. Start the Socket.IO server:
   ```bash
   node server.js
   ```
3. Open `http://localhost:3000/` in **two browser tabs**, enter different usernames with the same room name, click **Join Room**, and send messages in real time.
