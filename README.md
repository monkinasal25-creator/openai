OpenAI Chatbot Project

PROJECT DESCRIPTION

This project is a web-based chatbot application that integrates with the OpenAI API to provide conversational AI functionality. Users can interact with the chatbot through a clean and responsive interface, sending messages and receiving intelligent responses powered by OpenAI's GPT-3.5-turbo model. The application features real-time message display, error handling, loading indicators, and a mobile-responsive design that works across all device sizes.

API DETAILS USED

Base URL
https://api.openai.com/v1

Endpoints

Chat Completions Endpoint
POST /chat/completions
This endpoint is used to generate chat responses from the OpenAI model. It accepts a conversation history and returns a text response from the AI assistant.

Required Parameters
model: The model to use for chat completion (gpt-3.5-turbo)
messages: Array of message objects with role (user/assistant) and content
temperature: Controls randomness in responses (0.7)
max_tokens: Maximum tokens in the response (500)

Authentication
API Key Authentication
The application uses API Key authentication method. The API key must be included in the Authorization header of each request using the format: Bearer YOUR_API_KEY_HERE

The API key is stored in the config.js file and should not be committed to version control. Users must replace YOUR_API_KEY_HERE with their actual OpenAI API key.

Sample JSON Response

{
  "id": "chatcmpl-123",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "gpt-3.5-turbo-0301",
  "choices": [{
    "index": 0,
    "message": {
      "role": "assistant",
      "content": "The response text displayed in the UI"
    },
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 9,
    "completion_tokens": 12,
    "total_tokens": 21
  }
}

Fields displayed in UI: choices[0].message.content

INSTRUCTIONS TO RUN THE PROJECT

Step 1: Setup API Key
Open the config.js file in the openai folder
Replace YOUR_API_KEY_HERE with your actual OpenAI API key
Save the file

Step 2: Open the Application
Open the index.html file in a web browser
Alternatively, use a local web server such as XAMPP, WAMP, or Live Server extension

Step 3: Using the Chatbot
Type your message in the input field at the bottom of the page
Click the send button or press Enter to send your message
Wait for the AI response to appear in the chat area
Continue the conversation by sending more messages

SCREENSHOTS

<img width="1174" height="757" alt="image" src="https://github.com/user-attachments/assets/2b48b76e-80e6-4901-8cc7-d76691c746d4" />

MEMBERS LISTED AND ROLES

-Katrina Claire: API and Authentication Handler

-Pia Olga: JavaScript Logic and Data Processing


-Kevin Cuaresma: UI and CSS Designer


-Aira Queroda: GitHub and Documentation Manager


