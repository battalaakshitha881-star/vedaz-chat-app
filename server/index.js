const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory storage (simple, no database needed for this basic assignment)
let messages = [];
let messageIdCounter = 1;

// Dummy user "database"
const users = [
  { username: "akshitha", password: "1234" },
  { username: "guest", password: "guest" },
];

// ---------- ROUTES ----------

// Health check
app.get("/", (req, res) => {
  res.json({ status: "Chat server is running" });
});

// Dummy login (bonus requirement)
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // In a real app we'd return a JWT here. For this basic assignment,
  // we just confirm login success.
  res.json({ success: true, username: user.username });
});

// Get all messages
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

// Send a new message
app.post("/api/messages", (req, res) => {
  const { sender, text } = req.body;

  if (!sender || !text || !text.trim()) {
    return res.status(400).json({ error: "Sender and text are required" });
  }

  const newMessage = {
    id: messageIdCounter++,
    sender,
    text: text.trim(),
    timestamp: new Date().toISOString(),
  };

  messages.push(newMessage);
  res.status(201).json(newMessage);
});

app.listen(PORT, () => {
  console.log(`Chat server running on http://localhost:${PORT}`);
});
