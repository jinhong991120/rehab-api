import express from "express";
import health from "./routes/health.js";

export const app = express();

app.use(express.json());

// routes
app.use("/health", health);

// 404 fallback
app.use((_req, res) => {
  res.status(404).json({ error: "Not Found" });
});
