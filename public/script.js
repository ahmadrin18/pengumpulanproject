const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let conversation = []; // Array to hold the conversation history

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // Add user message to chat box
  appendMessage('user', userMessage);

  // Add to conversation history
  conversation.push({ role: 'user', text: userMessage });

  // Clear input
  input.value = '';

  // Show temporary "Thinking..." message
  const thinkingMessage = appendMessage('bot', 'Thinking...');

  try {
    // Send POST request to /api/chat
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ conversation }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.response) {
      // Replace "Thinking..." with AI response
      thinkingMessage.textContent = data.response;
      // Add to conversation history
      conversation.push({ role: 'model', text: data.response });
    } else {
      // No response received
      thinkingMessage.textContent = 'Sorry, no response received.';
    }
  } catch (error) {
    console.error('Error:', error);
    // Replace "Thinking..." with error message
    thinkingMessage.textContent = 'Failed to get response from server.';
  }

  // Scroll to bottom
  chatBox.scrollTop = chatBox.scrollHeight;
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  return msg; // Return the element for later updates
}
