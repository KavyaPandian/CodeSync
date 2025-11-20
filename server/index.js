const express = require("express");
const app = express();
const http = require("http");
const { Server } = require("socket.io");
const ACTIONS = require("./Actions");
const cors = require("cors");
const axios = require("axios");
const server = http.createServer(app);
require("dotenv").config();

const languageConfig = {
  python3: { versionIndex: "3" },
  java: { versionIndex: "3" },
  cpp: { versionIndex: "4" },
  nodejs: { versionIndex: "3" },
  c: { versionIndex: "4" },
  ruby: { versionIndex: "3" },
  go: { versionIndex: "3" },
  scala: { versionIndex: "3" },
  bash: { versionIndex: "3" },
  sql: { versionIndex: "3" },
  pascal: { versionIndex: "2" },
  csharp: { versionIndex: "3" },
  php: { versionIndex: "3" },
  swift: { versionIndex: "3" },
  rust: { versionIndex: "3" },
  r: { versionIndex: "3" },
};

// ✅ Updated CORS configuration
app.use(cors({
  origin: [
    "https://codesynclabs.vercel.app",
    "http://localhost:3000"
  ],
  credentials: true
}));

app.use(express.json());

// ✅ Updated Socket.io CORS configuration
const io = new Server(server, {
  cors: {
    origin: [
      "https://codesynclabs.vercel.app",
      "http://localhost:3000"
    ],
    methods: ["GET", "POST"],
    credentials: true
  },
});

const userSocketMap = {};

const getAllConnectedClients = (roomId) => {
  return Array.from(io.sockets.adapter.rooms.get(roomId) || []).map(
    (socketId) => {
      return {
        socketId,
        username: userSocketMap[socketId],
      };
    }
  );
};

// Helper to ensure we always send a string 'code' field (never null/undefined)
function safePayloadForCode(payloadOrString) {
  if (payloadOrString === null || payloadOrString === undefined) return { code: '' };
  if (typeof payloadOrString === 'string') return { code: payloadOrString };
  // payload might already be an object
  return { ...payloadOrString, code: (payloadOrString.code ?? '') };
}

io.on("connection", (socket) => {
  console.log('🔌 Socket connected:', socket.id);

  socket.on(ACTIONS.JOIN, ({ roomId, username }) => {
    console.log('🏠 JOIN received:', { roomId, username, socketId: socket.id });
    userSocketMap[socket.id] = username;
    socket.join(roomId);
    const clients = getAllConnectedClients(roomId);
    console.log('👥 Clients in room after join:', clients.length);
    
    clients.forEach(({ socketId }) => {
      io.to(socketId).emit(ACTIONS.JOINED, {
        clients,
        username,
        socketId: socket.id,
      });
    });
  });

  // ✅ FIXED: Updated CODE_CHANGE handler
  socket.on(ACTIONS.CODE_CHANGE, ({ roomId, code }) => {
    console.log('📝 CODE_CHANGE received for room:', roomId, 'from socket:', socket.id);
    
    // Broadcast to all other clients in room with safe code payload
    const payload = safePayloadForCode(code);
    socket.to(roomId).emit(ACTIONS.CODE_CHANGE, payload);
    
    // Debug log
    const roomSize = io.sockets.adapter.rooms.get(roomId)?.size || 0;
    console.log('🔄 Broadcasted CODE_CHANGE to', Math.max(0, roomSize - 1), 'other clients in room');
  });

  socket.on(ACTIONS.SYNC_CODE, ({ socketId, code }) => {
    console.log('🔄 SYNC_CODE to socket:', socketId);
    const payload = safePayloadForCode(code);
    console.log('🔄 SYNC_CODE emitting payload:', JSON.stringify(payload));
    io.to(socketId).emit(ACTIONS.CODE_CHANGE, payload);
  });

  socket.on("disconnecting", () => {
    const rooms = [...socket.rooms];
    console.log('👋 Socket disconnecting:', socket.id, 'from rooms:', rooms);
    
    rooms.forEach((roomId) => {
      socket.in(roomId).emit(ACTIONS.DISCONNECTED, {
        socketId: socket.id,
        username: userSocketMap[socket.id],
      });
    });
    delete userSocketMap[socket.id];
    socket.leave();
  });
});

app.post("/compile", async (req, res) => {
  const { code, language } = req.body;
  try {
    const response = await axios.post("https://api.jdoodle.com/v1/execute", {
      script: code,
      language: language,
      versionIndex: languageConfig[language].versionIndex,
      clientId: process.env.jDoodle_clientId,
      clientSecret: process.env.jDoodle_clientSecret,
    });
    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to compile code" });
  }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
