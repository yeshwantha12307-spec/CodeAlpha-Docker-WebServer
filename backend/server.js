const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;
const ENVIRONMENT = process.env.NODE_ENV || "production";


// =========================================
// MIDDLEWARE
// =========================================

app.use(express.json());


// =========================================
// ROOT ENDPOINT
// =========================================

app.get("/", (req, res) => {
    res.status(200).json({
        service: "CodeAlpha Docker Backend",
        status: "running",
        message: "Backend API is working successfully.",
        version: "1.0.0"
    });
});


// =========================================
// HEALTH CHECK ENDPOINT
// =========================================

app.get("/api/health", (req, res) => {

    res.status(200).json({
        service: "CodeAlpha Docker Backend",
        status: "healthy",
        environment: ENVIRONMENT,
        timestamp: new Date().toISOString()
    });

});


// =========================================
// APPLICATION INFORMATION ENDPOINT
// =========================================

app.get("/api/info", (req, res) => {

    res.status(200).json({
        application: "CodeAlpha Docker Web Server",
        version: "1.0.0",
        environment: ENVIRONMENT,

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Nginx",
            "Node.js",
            "Express",
            "Docker",
            "Docker Compose"
        ]
    });

});


// =========================================
// SERVER STATUS ENDPOINT
// =========================================

app.get("/api/status", (req, res) => {

    res.status(200).json({
        server: "Node.js",
        status: "online",
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        timestamp: new Date().toISOString()
    });

});


// =========================================
// 404 - ROUTE NOT FOUND
// =========================================

app.use((req, res) => {

    res.status(404).json({
        status: "error",
        code: 404,
        message: "Endpoint not found",
        requestedPath: req.originalUrl
    });

});


// =========================================
// GLOBAL ERROR HANDLER
// =========================================

app.use((err, req, res, next) => {

    console.error("❌ Server Error:", err);

    res.status(500).json({
        status: "error",
        code: 500,
        message: "Internal server error"
    });

});


// =========================================
// START SERVER
// =========================================

app.listen(PORT, "0.0.0.0", () => {

    console.log("=================================");
    console.log("🚀 CodeAlpha Docker Backend");
    console.log("=================================");
    console.log(`📡 Port        : ${PORT}`);
    console.log(`🌍 Environment : ${ENVIRONMENT}`);
    console.log("❤️  Health      : /api/health");
    console.log("ℹ️  Info        : /api/info");
    console.log("📊 Status      : /api/status");
    console.log("=================================");

});