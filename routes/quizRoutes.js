const express = require("express");
const router = express.Router();
const { generateQuiz, submitQuiz, getQuizHistory } = require("../controllers/quizController");
const { protect } = require("../middleware/authMiddleware");

router.post("/generate/:noteId", protect, generateQuiz);
router.post("/submit/:quizId", protect, submitQuiz);
router.get("/history", protect, getQuizHistory);

module.exports = router;
