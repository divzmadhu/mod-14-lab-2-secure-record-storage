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

// GET / - Retrieve notes belonging to the authenticated user
router.get("/", async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user._id,
        });

        return res.status(200).json(notes);

    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
});

// PUT /:id - Update a note owned by the authenticated user
router.put("/:id", async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        // Check whether the note exists
        if (!note) {
            return res.status(404).json({
                message: "Note not found.",
            });
        }

        // Check whether the logged-in user owns this note
        if (note.user.toString() !== req.user._id) {
            return res.status(403).json({
                message: "User is not authorized to update this note.",
            });
        }

        // Update the note
        note.title = req.body.title ?? note.title;
        note.content = req.body.content ?? note.content;

        const updatedNote = await note.save();

        return res.status(200).json(updatedNote);

    } catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
});

// DELETE /:id - Delete a note owned by the authenticated user
router.delete("/:id", async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        // Check whether the note exists
        if (!note) {
            return res.status(404).json({
                message: "Note not found.",
            });
        }

        // Check whether the logged-in user owns this note
        if (note.user.toString() !== req.user._id) {
            return res.status(403).json({
                message: "User is not authorized to delete this note.",
            });
        }

        await note.deleteOne();

        return res.status(200).json({
            message: "Note deleted successfully.",
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
});

export default router;