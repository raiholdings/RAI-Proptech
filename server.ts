import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { initDb } from "./src/lib/db";
import { seedDb } from "./src/lib/seed";
import developerRoutes from "./src/routes/developer";
import buyerRoutes from "./src/routes/buyer";
import saleRoutes from "./src/routes/sale";
import db from "./src/lib/db";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";

const isProd = process.env.NODE_ENV === "production";
const JWT_SECRET = process.env.JWT_SECRET || "rai-secret-key-2024";

async function startServer() {
  // Initialize Database
  initDb();
  seedDb();

  const app = express();
  const httpServer = createServer(app);
  const wss = new WebSocketServer({ server: httpServer });
  const PORT = 3000;

  app.set('wss', wss);

  wss.on('connection', (ws) => {
    console.log('Client connected to WebSocket');
    ws.on('close', () => console.log('Client disconnected'));
  });

  app.use(express.json());
  app.use(cookieParser());

  // API Routes
  app.post("/api/auth/register", async (req, res) => {
    const { email, password, fullName, role, profileData } = req.body;
    
    const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (existing) {
      return res.status(400).json({ message: "Email đã tồn tại" });
    }

    const id = Math.random().toString(36).substr(2, 9);
    db.prepare('INSERT INTO users (id, email, password, fullName, role) VALUES (?, ?, ?, ?, ?)')
      .run(id, email, password, fullName, role);

    const token = jwt.sign({ id, role }, JWT_SECRET, { expiresIn: '1d' });
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 24 * 60 * 60 * 1000
    });

    res.json({ user: { id, email, role, fullName } });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user: any = db.prepare('SELECT * FROM users WHERE email = ? AND password = ?').get(email, password);

    if (!user) {
      return res.status(401).json({ message: "Email hoặc mật khẩu không đúng" });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 24 * 60 * 60 * 1000
    });

    res.json({ user: { id: user.id, email: user.email, role: user.role, fullName: user.fullName } });
  });

  app.get("/api/auth/me", (req, res) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      const user: any = db.prepare('SELECT * FROM users WHERE id = ?').get(decoded.id);
      if (!user) return res.status(404).json({ message: "User not found" });
      
      res.json({ user: { id: user.id, email: user.email, role: user.role, fullName: user.fullName } });
    } catch (err) {
      res.status(401).json({ message: "Invalid token" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie('token');
    res.json({ message: "Logged out" });
  });

  // AI Assistant Route
  app.post("/api/ai/assistant", async (req, res) => {
    const { role, context, prompt } = req.body;
    const { getAiAssistantResponse } = await import("./src/services/geminiService");
    const response = await getAiAssistantResponse(role, context, prompt);
    res.json({ response });
  });

  // Developer Module Routes
  app.use("/api/developer", developerRoutes);

  // Buyer Module Routes
  app.use("/api/buyer", buyerRoutes);

  // Sale Module Routes
  app.use("/api/sale", saleRoutes);

  // Agency Module Routes
  const { default: agencyRoutes } = await import("./src/routes/agency");
  app.use("/api/agency", agencyRoutes);

  // General Routes
  const { default: generalRoutes } = await import("./src/routes/general");
  app.use("/api/general", generalRoutes);

  // Vite middleware for development
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`RAI Server running on http://localhost:${PORT}`);
  });
}

startServer();
