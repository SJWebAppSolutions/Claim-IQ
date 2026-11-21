const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const mongoose = require("mongoose"); // 👈 Added to verify DB state

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const errorMiddleware = require("./middlewares/error.middleware");
const homeRoutes = require("./routes/home.routes");
const layoutRoutes = require("./routes/layout.routes");
const aboutRoutes = require("./routes/about.routes");
const contactRoutes = require("./routes/contact.routes");
const referralRoutes = require("./routes/referral.routes");
const serviceRoutes = require("./routes/service.routes");
const policyRoutes = require("./routes/policy.routes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(compression()); // 🔥 added

app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://claim-iq-blond.vercel.app",
    "https://claimiqconsulting.com"
  ],
  credentials: true
}));

app.use(helmet());

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Health check route (for cron-job.org / warm-up)
app.get("/api/health", async (req, res) => {
  try {
    const isConnected = mongoose.connection.readyState === 1;

    if (!isConnected) {
      return res.status(503).json({
        status: "error",
        db: "disconnected",
        timestamp: new Date().toISOString()
      });
    }

    await mongoose.connection.db.admin().ping();

    return res.status(200).json({
      status: "ok",
      db: "connected",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(503).json({
      status: "error",
      db: "unreachable",
      timestamp: new Date().toISOString()
    });
  }
});

// Routes
app.use("/api/home", homeRoutes);
app.use("/api/layout", layoutRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/referral", referralRoutes);
app.use("/api/service", serviceRoutes);
app.use("/api/privacy-policy", policyRoutes);

// Swagger (dev only)
if (process.env.NODE_ENV !== "production") {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

app.use(errorMiddleware);

module.exports = app;