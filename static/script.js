document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    sendButton.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function sendMessage() {
        console.log('sendMessage function called.');
        const message = userInput.value.trim();
        if (message === '') {
            console.log('Empty message, returning.');
            return;
        }

        appendMessage(message, 'user');
        userInput.value = '';

        // Simulate bot response
        appendMessage('Thinking...', 'bot');

        console.log('Sending message to backend:', message);
        // Here you would send the message to your backend
        // and get a response from the Gemini API
        fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message }),
        })
        .then(response => {
            console.log('Received response from backend:', response);
            return response.json();
        })
        .then(data => {
            console.log('Parsed data from backend:', data);
            // Remove "Thinking..." message
            const thinkingMessage = chatBox.querySelector('.message.bot:last-child');
            if (thinkingMessage && thinkingMessage.textContent === 'Thinking...') {
                chatBox.removeChild(thinkingMessage);
            }
            appendMessage(data.response, 'bot');
        })
        .catch(error => {
            console.error('Error during fetch:', error);
            // Remove "Thinking..." message
            const thinkingMessage = chatBox.querySelector('.message.bot:last-child');
            if (thinkingMessage && thinkingMessage.textContent === 'Thinking...') {
                chatBox.removeChild(thinkingMessage);
            }
            appendMessage('Error: Could not get a response.', 'bot');
        });
    }

    function appendMessage(message, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender);
        messageElement.innerHTML = `<div class="text">${message}</div>`;
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to the bottom
    }
});
