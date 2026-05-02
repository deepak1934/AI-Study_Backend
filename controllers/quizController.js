const Quiz = require("../models/Quiz");
const Note = require("../models/Note");
const { generateQuizQuestions } = require("../services/geminiService");

const generateQuiz = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.noteId, userId: req.user._id });
    if (!note) return res.status(404).json({ message: "Note not found" });
    const { questions } = await generateQuizQuestions(note.extractedText);
    const quiz = await Quiz.create({
      userId: req.user._id, noteId: note._id, questions, totalQuestions: questions.length,
    });
    res.status(201).json(quiz);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body;
    const quiz = await Quiz.findOne({ _id: req.params.quizId, userId: req.user._id });
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    let score = 0;
    quiz.questions.forEach((q, index) => { if (answers[index] === q.correctAnswer) score++; });
    quiz.score = score;
    quiz.attemptedAt = Date.now();
    await quiz.save();
    res.json({ score, totalQuestions: quiz.totalQuestions, quiz });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getQuizHistory = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ userId: req.user._id })
      .populate("noteId", "title").sort({ attemptedAt: -1 });
    res.json(quizzes);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { generateQuiz, submitQuiz, getQuizHistory };
