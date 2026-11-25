import express from "express";
import Note from "../models/Note.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all routes in this file
router.use(authMiddleware);

// POST / - Create a new note
router.post("/", async (req, res) => {
    try {
        const { title, content } = req.body;

        const newNote = await Note.create({
            title,
            content,
            user: req.user._id,
        });

        return res.status(201).json(newNote);

    } catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
});