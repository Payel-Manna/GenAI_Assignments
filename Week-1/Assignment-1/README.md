# Assignment 01 — AI Customer Support Assistant

## 1. Overview

The AI Customer Support Assistant is a backend application that generates helpful and context-aware responses to customer complaints using Google's Gemini AI model.

The application accepts a customer's name, complaint, and preferred response tone. It generates a customer support reply in one of three tones: professional, friendly, or apologetic.

## 2. Technologies Used

- JavaScript (ES Modules)
- Node.js
- Express.js
- Google Gemini API
- `@google/genai`
- dotenv

## 3. Project Structure

```text
Assignment-1/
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

Clone or navigate to the project directory and install the dependencies:

```bash
npm install
```

## 5. Environment Configuration

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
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

`POST /support/reply`

### Request Body

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product.",
  "tone": "apologetic"
}
```

### Supported Tones

- `professional`
- `friendly`
- `apologetic`

### Successful Response

HTTP Status: `200 OK`

```json
{
  "response": "Hello Rahul, we sincerely apologize for the inconvenience caused by the damaged product. We understand your concern and appreciate you bringing this to our attention. Our support team can help you with the next steps."
}
```

The actual response is generated dynamically by Gemini and may differ.

## 8. Error Handling

| HTTP Status | Description |
|---|---|
| 200 | Successfully generated customer support response |
| 400 | Missing, invalid, or empty request fields, or unsupported tone |
| 502 | Gemini API failure or empty AI response |

The application validates request data before invoking the Gemini API.

## 9. Testing

The API is tested using Postman.

The test cases cover:

- Valid customer complaints.
- Different response tones.
- Missing request fields.
- Empty input values.
- Unsupported response tones.
- Invalid JSON requests.

Screenshots of actual Postman requests and responses are maintained in the `screenshots/` directory.

## 10. Implementation Details

- Express.js handles HTTP requests and responses.
- The Google Gemini SDK generates customer support replies.
- The Gemini model is configured through environment variables.
- Input validation prevents invalid requests from reaching the AI model.
- The application returns only the final generated response.
- AI provider errors are handled with appropriate HTTP status codes.

## 11. Security

- API credentials are stored in environment variables.
- The `.env` file is excluded from Git.
- The `.env.example` file contains placeholders instead of real credentials.

## 12. Conclusion

This project demonstrates how to integrate a generative AI model into a Node.js backend application using Express.js and the Google Gemini SDK. It provides an API for generating customer support responses with different communication tones while implementing input validation and error handling.