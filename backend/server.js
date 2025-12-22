import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import Authrouter from "./routes/Authroutes.js";
import connectDB from "./config/db.js";

dotenv.config(); 

const app = express();
const PORT = process.env.PORT || 5000;

/* Middleware */
app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:3000",                 // for local development
      "https://dynamic-mermaid-63f13d.netlify.app" // production frontend
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);


/* Routes */
app.use("/api/auth", Authrouter);
app.use("/uploads", express.static("uploads"));

/* Start server ONLY after DB connects */
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
};

startServer();
