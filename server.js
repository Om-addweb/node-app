const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;
const APP_VERSION = process.env.APP_VERSION || "1.0.0";

app.use(express.static("public"));

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    application: "DevOps Practice App"
  });
});

app.get("/api/version", (req, res) => {
  res.json({
    version: APP_VERSION,
    hostname: os.hostname(),
    environment: process.env.NODE_ENV || "development"
  });
});

app.get("/api/info", (req, res) => {
  res.json({
    message: "Node.js application is running!",
    uptime: process.uptime(),
    nodeVersion: process.version
  });
});

if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
  });
}

module.exports = app;

const x = ;
