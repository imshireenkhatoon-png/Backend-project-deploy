const express = require("express");
const compression = require("compression");

const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const app = express();

module.exports=app;

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(helmet());          // Secure HTTP headers-
app.use(cors());  

app.use(compression());
// Control API access
app.use(express.json());

require("dotenv").config();
const mongoose = require("mongoose");

const protectedRoutes = require("./routes/protectedRoutes");

const responseTime = require("./middleware/responseTime");
app.use(responseTime);

app.use(express.json());

const userRoutes=require("./routes/userRoutes");
app.use("/api/users",userRoutes);



// ✅ MONGODB CONNECTION (REQUIRED)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

// ✅ ROUTES (note the slash)
const authRoutes=require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running");
});
app.use("/api",protectedRoutes);
const errorHandler=require("./middleware/errorHandler");
app.use(errorHandler);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,                // 100 requests per IP
  message: "Too many requests, try again later"
});

app.use("/api", limiter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});