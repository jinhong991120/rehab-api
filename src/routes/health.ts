import { Router } from "express";

const r = Router();

r.get("/", (_req, res) => {
  res.json({
    ok: true,
    service: "rehab-api",
    node: process.versions.node,
    uptimeSec: Math.round(process.uptime()),
    now: new Date().toISOString()
  });
});

export default r;
