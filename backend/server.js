import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contactRouter from "./routes/contact.router.js";

dotenv.config();

await connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://shreyasidutta.netlify.app",
    ],
  })
);
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Backend is running...");
});

// Contact Route
app.use("/api/contact", contactRouter);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});