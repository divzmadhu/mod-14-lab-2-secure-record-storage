// Import Schema and model from Mongoose
import { Schema, model } from "mongoose";

// Define the structure of a Note document
const noteSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    content: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
});

// Create a Note model
const Note = model("Note", noteSchema);

// Export the model
export default Note;