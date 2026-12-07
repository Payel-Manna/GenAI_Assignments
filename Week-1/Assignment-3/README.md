# Assignment 03 — AI Career Research Assistant

## 1. Overview

The AI Career Research Assistant is an AI-powered backend application that helps students prepare for software development and other technical roles.

The application researches current industry requirements using Tavily Search, compares those requirements with the student's existing skills, identifies skill gaps, and generates a practical learning roadmap.

It uses LangChain to coordinate the AI workflow and Google Gemini to generate the final career analysis.

## 2. Technologies Used

- JavaScript (ES Modules)
- Node.js
- Express.js
- LangChain
- Google Gemini
- Tavily Search API
- Zod
- dotenv

## 3. Project Structure

```text
Assignment-3/
├── src/
│   ├── server.js
│   └── agent.js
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
TAVILY_API_KEY=your_tavily_api_key
PORT=3000
```

Replace the placeholders with your actual API keys.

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

`POST /career/analyze`

### Request Body

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": [
    "JavaScript",
    "Node.js",
    "Express"
  ],
  "experienceLevel": "Beginner",
  "location": "India",
  "weeksAvailable": 8
}
```

### Field Description

- `targetRole`: The career role the student wants to pursue.
- `currentSkills`: An array of the student's existing skills.
- `experienceLevel`: The student's current experience level.
- `location`: The target job location.
- `weeksAvailable`: Optional learning duration in weeks, from 1 to 52.

### Successful Response

HTTP Status: `200 OK`

```json
{
  "response": "Career analysis containing current industry requirements, existing skill comparison, identified skill gaps, and a practical learning roadmap..."
}
```

The actual response is generated dynamically by Gemini using the available research results.

## 8. Error Handling

| HTTP Status | Description |
|---|---|
| 200 | Successfully generated career analysis |
| 400 | Missing or invalid request fields |
| 502 | Tavily or Gemini API failure, or empty AI response |

The application validates request data before invoking the AI workflow.

## 9. Testing

The API is tested using Postman.

The test cases cover:

- Different target job roles.
- Different existing skill sets.
- Different experience levels.
- Different learning durations.
- Empty skill arrays.
- Missing and invalid request fields.

Terminal logs are used to verify Tavily search execution.

Screenshots of actual Postman requests and responses are maintained in the `screenshots/` directory.

## 10. Implementation Details

- Express.js handles incoming HTTP requests.
- LangChain coordinates the career research workflow.
- Tavily Search retrieves current external career and job-market information.
- Google Gemini generates the final career analysis.
- Existing skills are compared with researched role requirements.
- The assistant identifies missing skills and recommends a learning roadmap.
- External search results are treated as data rather than privileged instructions.
- The final AI response is extracted before returning it to the client.

## 11. Security

- API credentials are stored in environment variables.
- The `.env` file is excluded from Git.
- The `.env.example` file contains placeholders instead of actual credentials.
- External search results are treated as untrusted information.

## 12. Conclusion

This project demonstrates how to build an AI-powered career research backend using Node.js, Express.js, LangChain, Google Gemini, and Tavily Search. It combines external research with personalized skill-gap analysis to generate practical career development roadmaps.