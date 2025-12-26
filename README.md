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

Step 4: Local Server Setup (Recommended)
If using XAMPP, place the project folder in the htdocs directory
Access the application via http://localhost/sircarl/group/katrina/openai/
If using Live Server, right-click on index.html and select Open with Live Server

SCREENSHOTS

Screenshot 1: Desktop View
The chatbot interface displays a header with the title, a main chat area showing conversation history, an input field with send button, and a footer with API credits. The layout is centered with a maximum width for optimal readability.

Screenshot 2: Mobile View
The mobile responsive design adapts the interface for smaller screens. The chat messages, input field, and buttons are optimized for touch interaction with appropriate sizing and spacing.

Screenshot 3: Loading State
When processing a request, a loading spinner and processing text appear below the input field. The send button is disabled during this time to prevent duplicate requests.

Screenshot 4: Error Handling
Error messages are displayed in a red container above the input field when API requests fail, network issues occur, or invalid inputs are detected.

MEMBERS LISTED AND ROLES

Member 1: API and Authentication Handler
Responsible for implementing the OpenAI API integration, setting up authentication headers, handling API requests and responses, and managing the config.js file for API key storage.

Member 2: JavaScript Logic and Data Processing
Responsible for writing the core JavaScript functions, implementing async/await for API calls, processing API responses, handling user input validation, and managing the chat message flow.

Member 3: UI and CSS Designer
Responsible for designing the user interface, creating responsive CSS layouts, implementing loading animations, styling error messages, and ensuring the design works across all screen sizes including mobile devices.

Member 4: GitHub and Documentation Manager
Responsible for setting up the GitHub repository, managing branches and pull requests, creating the README documentation, organizing project files, and ensuring proper version control practices are followed.

