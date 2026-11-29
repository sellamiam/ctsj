require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const { router } = require("./src/routes/index");

const app = express();
const PORT = process.env.PORT || 3000;
const allowedOrigin = process.env.CORS_ORIGIN || "*";

app.use(morgan("dev"));

app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", allowedOrigin);
  res.set("Access-Control-Allow-Headers", "Content-Type");
  res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (req.method === "OPTIONS") return res.status(204).send("");

  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "CTSJ API" });
});

app.use("/api/", router);

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ error: "Invalid JSON body" });
  }

  console.error("Unhandled request error:", error);
  return res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`CTSJ API is running on http://localhost:${PORT}`);
});

// Export for Firebase Cloud Functions (v2)
const { onRequest } = require("firebase-functions/v2/https");
exports.api = onRequest({ cors: true }, app);
