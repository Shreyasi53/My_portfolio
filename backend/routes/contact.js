import express from "express";

const router = express.Router();

router.post("/", (req, res) => {
    console.log(req.body);
    res.status(200).json({
        success: true,
        message: "Message received successfully!"
    });
});

export default router;