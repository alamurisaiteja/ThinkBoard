import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();
//const express = require("express");
const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({
  origin: "http://localhost:5173",
}));
app.use(express.json()); // middle wares
app.use(rateLimiter);
app.use((req, res, next) => {
  console.log(`Req ${req.method} and Req url: ${req.url} called before method`);
  next();
});
app.use("/api/notes", notesRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`the server is running at 50001 port`);
  });
});
