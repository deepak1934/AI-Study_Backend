# AI Study Assistant - Backend

## Setup
1. Run `npm install`
2. Fill in your `.env` file with MongoDB URI, JWT Secret, and Gemini API Key
3. Run `npm run dev` to start the development server

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET  | /api/auth/profile | Get profile (protected) |
| POST | /api/notes/upload | Upload PDF (protected) |
| GET  | /api/notes | Get all notes (protected) |
| GET  | /api/notes/:id | Get single note (protected) |
| DELETE | /api/notes/:id | Delete note (protected) |
| POST | /api/quiz/generate/:noteId | Generate quiz (protected) |
| POST | /api/quiz/submit/:quizId | Submit quiz (protected) |
| GET  | /api/quiz/history | Quiz history (protected) |
