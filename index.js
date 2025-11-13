const { WebSocketServer } = require('./node_modules/ws');
const http = require('http');

// Create HTTP server
const server = http.createServer();

// Create WebSocket server attached to the HTTP server
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
    console.log('New client connected');
    
    ws.on('message', (message) => {
        const data = message.toString();
        const ack = `Roger I got that message: ${data}`;
        ws.send(ack);
        console.log(ack);
    });

    ws.on('close', () => {
        console.log('Client disconnected');
    });
});

// Start the server
const PORT = 8080;
server.listen(PORT, () => {
    console.log(`WebSocket Server running on ws://localhost:${PORT}`);
});