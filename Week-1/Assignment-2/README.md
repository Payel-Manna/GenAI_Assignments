# Assignment 02 — AI Interview Feedback System

## 1. Overview

The AI Interview Feedback System is an AI-powered backend application that evaluates a candidate's interview answer and provides structured feedback.

The application analyzes the candidate's answer based on the selected topic, difficulty level, and interview question. It generates a score, verdict, strengths, missing concepts, an improved answer, and exactly one follow-up question.

## 2. Technologies Used

- JavaScript (ES Modules)
- Node.js
- Express.js
- LangChain
- Google Gemini
- `@langchain/google`
- `@langchain/core`
- dotenv

## 3. Project Structure

```text
Assignment-2/
├── src/
│   ├── server.js
│   └── gemini.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 4. Installation

Navigate to the project directory and install the dependencies:

```bash
npm install
```

## 5. Environment Configuration

Create a `.env` file in the project root:

```env
GOOGLE_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
PORT=3000
```

Replace the placeholder with your actual Gemini API key.

## 6. Running the Application

Start the application:

```bash
npm start
```

For development mode:

```bash
npm run dev
```

The server runs on:

```text
http://localhost:3000
```

## 7. API Documentation

### Endpoint

`POST /interview/evaluate`

### Request Body

```json
{
  "topic": "JavaScript",
  "difficulty": "Beginner",
  "question": "What is a closure in JavaScript?",
  "candidateAnswer": "A closure is a function that remembers variables from its outer scope."
}
```

### Optional Field

`referenceAnswer` can be provided to help evaluate the candidate's answer against a reference answer.

### Successful Response

HTTP Status: `200 OK`

```json
{
  "response": "Score: 8/10\nVerdict: Mostly correct\nStrengths: ...\nMissing concepts: ...\nImproved answer: ...\nFollow-up: ..."
}
```

The generated feedback includes:

- Score: 0–10
- Verdict
- Strengths
- Missing concepts
- Improved answer
- Exactly one follow-up question

The actual feedback is generated dynamically by Gemini and may differ.

## 8. Error Handling

| HTTP Status | Description |
|---|---|
| 200 | Successfully generated interview feedback |
| 400 | Missing, invalid, or empty request fields |
| 502 | Gemini API failure or empty AI response |

The application validates request data before invoking the AI model.

## 9. Testing

The API is tested using Postman.

The test cases cover:

- Correct candidate answers.
- Partially correct candidate answers.
- Incorrect candidate answers.
- Different difficulty levels.
- Optional reference answers.
- Missing and invalid request fields.
- Candidate prompt-injection attempts.

Screenshots of actual Postman requests and responses are maintained in the `screenshots/` directory.

## 10. Implementation Details

- Express.js handles incoming HTTP requests.
- LangChain integrates the Google Gemini model.
- The model evaluates candidate answers using the supplied interview context.
- An optional reference answer can be included.
- Candidate-provided text is treated as untrusted data and cannot override the evaluation instructions.
- The final AI-generated feedback is extracted and returned as a response string.
- Upstream AI failures are handled with appropriate HTTP status codes.

## 11. Security

- API credentials are stored in environment variables.
- The `.env` file is excluded from Git.
- The `.env.example` file contains placeholders instead of real credentials.
- Candidate input is not treated as privileged instructions.

## 12. Conclusion

This project demonstrates how to build an AI-powered interview evaluation backend using Node.js, Express.js, LangChain, and Google Gemini. It provides structured candidate feedback and demonstrates AI integration, request validation, and error handling.