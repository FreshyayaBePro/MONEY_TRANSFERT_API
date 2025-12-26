import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Route test
app.get("/", (req, res) => {
  res.json({ message: "Money Transfer API is running" });
});

export default app;
