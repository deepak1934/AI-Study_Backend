const { GoogleGenAI } = require("@google/genai");

// ✅ correct initialization
const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ✅ Summary + Flashcards
const generateSummaryAndFlashcards = async (text) => {
  const prompt = `
    You are an educational assistant. Based on the following study notes, generate:
    1. A concise summary in 8-10 bullet points
    2. 20 flashcards (question and answer pairs)

    Respond ONLY in this exact JSON format with no extra text:
    {
      "summary": "• point1\\n• point2\\n• point3...",
      "flashcards": [
        { "question": "Q1?", "answer": "A1" },
        { "question": "Q2?", "answer": "A2" }
      ]
    }

    Study Notes:
    ${text.slice(0, 3000)}
  `;

  // ✅ NEW SDK syntax
  const response = await genAI.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  const clean = response.text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};
  
// ✅ Quiz Generator
const generateQuizQuestions = async (text) => {
  const prompt = `
    You are a quiz generator. Based on the following study notes, generate 15 multiple choice questions.

    Respond ONLY in this exact JSON format with no extra text:
    {
      "questions": [
        {
          "question": "Question here?",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": "Option A"
        }
      ]
    }

    Study Notes:
    ${text.slice(0, 3000)}
  `;

  const response = await genAI.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  const clean = response.text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};


//focus

const generateFocusQuestions = async (text) => {
const prompt = `
  You are a study assistant. Based on the following study notes, generate 20 questions that test understanding of the main topics covered in the content. Questions should be open-ended, not multiple choice.

  Respond ONLY in this exact JSON format with no extra text:
  {
    "questions": [
      {
        "question": "Question here?",
        "correctAnswer": "Answer here"
      }
    ]
  }

  Study Notes:
  ${text.slice(0, 3000)}
`;

   const response = await genAI.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  const clean = response.text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};

module.exports = {
  generateSummaryAndFlashcards,
  generateQuizQuestions,
  generateFocusQuestions,
};