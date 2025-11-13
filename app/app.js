let socket;
const statusElement = document.getElementById('status');
const logElement = document.getElementById('log');
const sendButton = document.getElementById('sendBtn');
const msgInput = document.getElementById('messageInput')

function logMessage(message) {
    const timestamp = new Date().toISOString();
    logElement.textContent += `[${timestamp}] ${message}\n`;
    logElement.scrollTop = logElement.scrollHeight;
}

function updateStatus(connected) {
    if (connected) {
        statusElement.textContent = 'Connected to WebSocket server';
        statusElement.className = 'connected';
        sendButton.disabled = false;
    } else {
        statusElement.textContent = 'Disconnected from WebSocket server';
        statusElement.className = 'disconnected';
        sendButton.disabled = true;
    }
}

function connectWebSocket() {
    try {
        socket = new WebSocket("ws://localhost:8080");

        socket.onopen = () => {
            logMessage('Connected to WebSocket server');
            updateStatus(true);
        };

        socket.onmessage = (event) => {
            logMessage(`Sever: ${event.data}`);
        };

        socket.onerror = (error) => {
            logMessage(`Error: ${error.message || 'Unknown error occurred'}`);
            updateStatus(false);
        };

        socket.onclose = () => {
            logMessage('Disconnected from WebSocket server');
            updateStatus(false);
            // Try to reconnect after 5 seconds
            setTimeout(connectWebSocket, 5000);
        };
    } catch (error) {
        logMessage(`Connection error: ${error.message}`);
        updateStatus(false);
        setTimeout(connectWebSocket, 100);
    }
}

// Initial connection
connectWebSocket();

// Send message when button is clicked
sendButton.addEventListener('click', () => {
    if (socket && socket.readyState === WebSocket.OPEN) {
        const usermsg = msgInput.value
        const message = `${usermsg} ${new Date().toLocaleTimeString()}`;
        socket.send(message);
        logMessage(`You: ${message}`);
    } else {
        logMessage('Error: Not connected to server');
        updateStatus(false);
    }
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // If page becomes visible and we're not connected, try to reconnect
        if (!socket || socket.readyState !== WebSocket.OPEN) {
            logMessage('Page visible - attempting to reconnect...');
            connectWebSocket();
        }
    }
});

logElement.addEventListener()