const express = require("express");
const router = express.Router();
const { uploadNote, getNotes, getNoteById, deleteNote , uploadTempAndGenerateQuestions } = require("../controllers/noteController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/upload", protect, upload.single("pdf"), uploadNote);
router.post("/upload-temp", protect, upload.single("pdf"), uploadTempAndGenerateQuestions);

router.get("/", protect, getNotes);
router.get("/:id", protect, getNoteById);
router.delete("/:id", protect, deleteNote);

module.exports = router;
