const Note = require("../models/Note");
const { extractTextFromPDF } = require("../services/pdfService");
const { generateSummaryAndFlashcards } = require("../services/geminiService");
const fs = require("fs");
const { generateFocusQuestions } = require("../services/geminiService");

const uploadNote = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const { title } = req.body;
    const filePath = req.file.path;
    const extractedText = await extractTextFromPDF(filePath);
    const { summary, flashcards } = await generateSummaryAndFlashcards(extractedText);
    const note = await Note.create({
      userId: req.user._id, title, originalFileName: req.file.originalname,
      extractedText, summary, flashcards,
    });
    fs.unlinkSync(filePath);
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const deleteNote = async (req, res) => {
  try {
    await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    res.json({ message: "Note deleted successfully" });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const uploadTempAndGenerateQuestions = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const filePath = req.file.path;
    const extractedText = await extractTextFromPDF(filePath);
    fs.unlinkSync(filePath);
    const { questions } = await generateFocusQuestions(extractedText); // ← changed
    res.status(200).json({ questions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadNote, getNotes, getNoteById, deleteNote , uploadTempAndGenerateQuestions };
