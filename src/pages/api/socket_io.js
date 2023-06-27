import { Server } from 'socket.io';
var CronJob = require('cron').CronJob;

export default function handler(req, res) {
    if (res.socket.server.io) {
        res.end();
        return;
    }
    const io = new Server(res.socket.server, {
        path: '/api/socket_io',
        addTrailingSlash: false,
    });
    io.on('connection', (socket) => {
        console.log('A client connected');
        socket.emit('customEvent', 'Data from the server');
        socket.on('disconnect', () => {
            console.log('A client disconnected');
        });
    });

    res.socket.server.io = io;
    res.end();
}