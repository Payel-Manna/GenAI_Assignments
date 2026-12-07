# Assignment 04 — AI University Helpdesk Agent

## 1. Overview

The AI University Helpdesk Agent is an AI-powered backend application that answers student questions about university services and academic information.

The application uses a custom university information tool to retrieve information about attendance, examinations, fees, library facilities, assignments, and scholarships.

LangChain coordinates the AI agent and its custom tool, while Google Gemini generates clear and helpful responses.

## 2. Technologies Used

- JavaScript (ES Modules)
- Node.js
- Express.js
- LangChain
- Google Gemini
- Zod
- dotenv

## 3. Project Structure

```text
Assignment-4/
├── src/
│   ├── server.js
│   ├── agent.js
│   └── universityTool.js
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

`POST /helpdesk/chat`

### Request Body

```json
{
  "prompt": "What is the minimum attendance requirement?"
}
```

### Successful Response

HTTP Status: `200 OK`

```json
{
  "response": "According to the available university information, the minimum attendance requirement is..."
}
```

The actual response depends on the information available in the university dataset.

## 8. Error Handling

| HTTP Status | Description |
|---|---|
| 200 | Successfully generated university helpdesk response |
| 400 | Missing, empty, or invalid prompt |
| 502 | Gemini API failure or empty AI response |

The application validates the request before invoking the AI agent.

## 9. Testing

The API is tested using Postman.

The test cases cover:

- Attendance information.
- Examination information.
- Fee information.
- Library information.
- Scholarship information.
- Questions involving multiple topics.
- Unknown university topics.
- Invalid and empty prompts.

Terminal logs are used to verify that the custom university information tool is executed.

Screenshots of actual Postman requests and responses are maintained in the `screenshots/` directory.

## 10. Implementation Details

- Express.js handles incoming HTTP requests.
- LangChain creates and manages the AI agent.
- Google Gemini generates natural-language responses.
- A custom university information tool retrieves information from the predefined university dataset.
- Zod validates the custom tool's input.
- The agent uses the custom tool to answer university-related questions.
- Multiple topics can be handled through appropriate tool calls.
- Information that is unavailable in the dataset is not presented as a confirmed university policy.
- Only the final AI-generated response is returned to the API client.

## 11. Security

- API credentials are stored in environment variables.
- The `.env` file is excluded from Git.
- The `.env.example` file contains placeholders instead of actual credentials.
- User prompts are treated as input data and cannot override the agent's system instructions.

## 12. Conclusion

This project demonstrates how to build an AI-powered university helpdesk backend using Node.js, Express.js, LangChain, Google Gemini, custom tools, and Zod. It demonstrates how an AI agent can retrieve predefined information through custom tools and provide helpful answers to student queries.