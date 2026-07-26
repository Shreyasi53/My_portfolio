import express from "express";
import cors from "cors";

import contactRoutes from "./routes/contact.js";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Backend is running...");
});

// Contact Route
app.use("/api/contact", contactRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});