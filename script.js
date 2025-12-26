const openaiChatInput = document.getElementById('openaiChatInput');
const openaiChatSendBtn = document.getElementById('openaiChatSendBtn');
const openaiChatMessages = document.getElementById('openaiChatMessages');
const openaiChatError = document.getElementById('openaiChatError');
const openaiChatLoading = document.getElementById('openaiChatLoading');

// so dito sa function nato yung pag send ng message ng user tas ttwagin yung api
function sendMessage() {
    const message = openaiChatInput.value.trim();
    
    if (!message) {
        showError('please enter a message');
        return;
    }

    if (openaiChatSendBtn.disabled) {
        return;
    }

    addMessageToChat('user', message);
    openaiChatInput.value = '';
    setLoadingState(true);
    hideError();

    fetchOpenAIResponse(message);
}

// dito naman yung pag gamit ng api tas pag fetch ng answer ng api 
async function fetchOpenAIResponse(userMessage) {
    try {
        const modelName = await getAvailableModel();
        const apiUrl = 'https://generativelanguage.googleapis.com/v1/models/' + modelName + ':generateContent?key=' + OPENAI_API_KEY;
        
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: userMessage
                            }
                        ]
                    }
                ],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 500
                }
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'error fetching api');
        }

        const data = await response.json();
        
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content || !data.candidates[0].content.parts || !data.candidates[0].content.parts[0]) {
            throw new Error('invalid response');
        }
        
        const assistantMessage = data.candidates[0].content.parts[0].text;
        addMessageToChat('assistant', assistantMessage);
    } catch (error) {
        handleAPIError(error);
    } finally {
        setLoadingState(false);
    }
}

// tas ito yung pliniplace nya lang yung message sa chatbox
function addMessageToChat(role, content) {
    const welcomeMessage = openaiChatMessages.querySelector('.openai-chat-welcome');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = 'openai-chat-message ' + role;

    const messageContent = document.createElement('div');
    messageContent.className = 'openai-chat-message-content';
    messageContent.textContent = content;

    const messageTime = document.createElement('div');
    messageTime.className = 'openai-chat-message-time';
    messageTime.textContent = getCurrentTime();

    messageDiv.appendChild(messageContent);
    messageDiv.appendChild(messageTime);
    openaiChatMessages.appendChild(messageDiv);

    openaiChatMessages.scrollTop = openaiChatMessages.scrollHeight;
}

// dito is yung errors para sa pag handle ng errors ng api
function handleAPIError(error) {
    let errorMessage = 'error occurred';

    if (error.message.includes('401') || error.message.includes('403') || error.message.includes('Invalid API key') || error.message.includes('API key not valid')) {
        errorMessage = 'invalid api key';
    } else if (error.message.includes('429') || error.message.includes('quota') || error.message.includes('rate limit')) {
        errorMessage = 'too many requests';
    } else if (error.message.includes('network') || error.message.includes('Failed to fetch')) {
        errorMessage = 'no internet connection';
    } else if (error.message.includes('Invalid response format') || error.message.includes('invalid response')) {
        errorMessage = 'api response error';
    } else if (error.message) {
        errorMessage = error.message.toLowerCase();
    }

    showError(errorMessage);
}

function showError(message) {
    openaiChatError.textContent = message;
    openaiChatError.classList.add('show');
    setTimeout(() => {
        openaiChatError.classList.remove('show');
    }, 5000);
}

function hideError() {
    openaiChatError.classList.remove('show');
}


function setLoadingState(isLoading) {
    openaiChatSendBtn.disabled = isLoading;
    openaiChatInput.disabled = isLoading;
    
    if (isLoading) {
        openaiChatLoading.classList.add('show');
    } else {
        openaiChatLoading.classList.remove('show');
    }
}

function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return hours + ':' + minutes;
}

function validateInput(input) {
    return input.trim().length > 0;
}

let cachedModelName = null;

async function getAvailableModel() {
    if (cachedModelName) {
        return cachedModelName;
    }

    try {
        const listUrl = 'https://generativelanguage.googleapis.com/v1/models?key=' + OPENAI_API_KEY;
        const response = await fetch(listUrl);
        
        if (response.ok) {
            const data = await response.json();
            if (data.models && data.models.length > 0) {
                for (const model of data.models) {
                    if (model.supportedGenerationMethods && 
                        model.supportedGenerationMethods.includes('generateContent')) {
                        const modelName = model.name.replace('models/', '');
                        cachedModelName = modelName;
                        return modelName;
                    }
                }
            }
        }
    } catch (error) {
        console.log('Cannot list models');
    }

    const fallbackModels = [
        'gpt-3.5-turbo',
        'gpt-4',
        'gpt-4-turbo',
        'text-davinci-003',
        'text-curie-001'
    ];

    cachedModelName = fallbackModels[0];
    return cachedModelName;
}

openaiChatSendBtn.addEventListener('click', sendMessage);

openaiChatInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

openaiChatInput.addEventListener('input', function() {
    const isValid = validateInput(openaiChatInput.value);
    if (isValid) {
        openaiChatError.classList.remove('show');
    }
});

