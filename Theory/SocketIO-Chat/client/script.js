const statusEl = document.getElementById("connectionStatus");
const socket = typeof io === "function" ? io() : null;

let currentRoom = "";
let username = "";

if (!socket) {
    if (statusEl) {
        statusEl.classList.add("offline");
        statusEl.innerHTML =
            "Static preview mode: Socket.IO server is not running on this host. " +
            "To chat in real time, run <code>cd Theory/SocketIO-Chat/server &amp;&amp; node server.js</code> " +
            "and open <code>http://localhost:3000/</code>.";
    }
} else {
    socket.on("connect", () => {
        if (statusEl) {
            statusEl.classList.remove("offline");
            statusEl.textContent = "Connected to Socket.IO server (" + socket.id + ")";
        }
    });

    socket.on("disconnect", () => {
        if (statusEl) {
            statusEl.classList.add("offline");
            statusEl.textContent = "Disconnected from Socket.IO server.";
        }
    });

    socket.on("user-joined", (id) => {
        appendMessage("System", `${id} joined room "${currentRoom}"`);
    });

    socket.on("receive-message", (data) => {
        appendMessage(data.sender, data.message);
    });
}

function appendMessage(sender, text) {
    const messages = document.getElementById("messages");
    const messageElement = document.createElement("p");
    messageElement.textContent = `${sender}: ${text}`;
    messages.appendChild(messageElement);
}

function joinRoom() {
    if (!socket) {
        alert("Start the local Socket.IO server first (node server.js) and open http://localhost:3000/");
        return;
    }

    username = document.getElementById("username").value;
    currentRoom = document.getElementById("room").value;

    if (!username.trim() || !currentRoom.trim()) {
        alert("Enter your name and room");
        return;
    }

    socket.emit("join-room", currentRoom);
    appendMessage("System", `Joined room "${currentRoom}" as ${username}`);
}

function sendMessage() {
    if (!socket) {
        alert("Start the local Socket.IO server first (node server.js) and open http://localhost:3000/");
        return;
    }

    const message = document.getElementById("message").value;

    if (!message.trim() || !currentRoom) {
        return;
    }

    socket.emit("send-message", {
        sender: username,
        room: currentRoom,
        message: message
    });

    document.getElementById("message").value = "";
}
