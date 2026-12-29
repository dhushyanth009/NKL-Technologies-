import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import { validateEnquiryForm } from "./src/utils/validation.js";
const PORT = Number(process.env.PORT) || 3e3;
const DATA_DIR = path.resolve(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "enquiries.json");
const inMemoryStore = [];
function loadEnquiries() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
  }
  return inMemoryStore;
}
function saveEnquiry(record) {
  inMemoryStore.push(record);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const existing = loadEnquiries();
    const deduped = existing.some((item) => item.id === record.id) ? existing : [...existing, record];
    fs.writeFileSync(DATA_FILE, JSON.stringify(deduped, null, 2), "utf-8");
  } catch {
  }
}
async function startServer() {
  const app = express();
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type,Accept");
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }
    next();
  });
  app.use(express.json({ limit: "64kb" }));
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestampUtc: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.get("/api/enquiries", (_req, res) => {
    const items = loadEnquiries();
    res.json({
      count: items.length,
      enquiries: items.slice(-20).reverse()
    });
  });
  app.post("/api/enquiries", (req, res) => {
    const validation = validateEnquiryForm(req.body ?? {});
    if (!validation.valid) {
      res.status(400).json({
        error: "Please check the highlighted fields and try again.",
        errors: validation.errors
      });
      return;
    }
    const record = {
      id: `NKL-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
      ...validation.sanitized,
      createdAtUtc: (/* @__PURE__ */ new Date()).toISOString()
    };
    saveEnquiry(record);
    res.status(201).json({
      id: record.id,
      status: "received",
      createdAtUtc: record.createdAtUtc,
      message: "Your project enquiry has been logged with our engineering team.",
      enquiry: record
    });
  });
  if (process.env.NODE_ENV === "production") {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NKL Technologies server running on http://0.0.0.0:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
