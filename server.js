const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
    // Add this inside the connection block in server.js
    socket.on('finish-exam', (data) => {
    io.emit('admin-alert', {
        user: socket.username || 'Anonymous',
        type: "✅ Test Submitted",
        time: data.time
    });
});
    console.log('A user connected:', socket.id);

    // Join the proctoring room
    socket.on('join-exam', (username) => {
        socket.username = username;
        console.log(`${username} started the exam.`);
    });

    // Receive violation from student and broadcast to admin
    socket.on('violation', (data) => {
        io.emit('admin-alert', {
            user: socket.username || 'Anonymous',
            type: data.type,
            time: new Date().toLocaleTimeString()
        });
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});