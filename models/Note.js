const mongoose = require("mongoose");

const flashcardSchema = new mongoose.Schema({ question: String, answer: String });

const noteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    originalFileName: { type: String },
    extractedText: { type: String },
    summary: { type: String },
    flashcards: [flashcardSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);
