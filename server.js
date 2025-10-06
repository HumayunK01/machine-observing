// Author: Khan Humayun
// Roll No: 232860
// Machine Observing - Node.js Monitoring Application with Prometheus

const express = require("express");
const client = require("prom-client");

const app = express();
const port = 3000;

// Create a Registry
const register = new client.Registry();

// Default metrics (CPU, memory, event loop lag, etc.)
client.collectDefaultMetrics({ register });

// Custom counter metric
const httpRequests = new client.Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "route", "status"],
});

register.registerMetric(httpRequests);

// Middleware to track requests
app.use((req, res, next) => {
  res.on("finish", () => {
    httpRequests.inc({ method: req.method, route: req.path, status: res.statusCode });
  });
  next();
});

// Example route
app.get("/", (req, res) => {
  res.send("Hello, Node.js Monitoring!");
});

// Expose /metrics endpoint
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
