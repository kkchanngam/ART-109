
var express = require('express');

console.log('server running');

var app = express();
var server = app.listen(3000);

app.use(express.static('public'));

var socket = require('socket.io');
var io = socket(server);

io.sockets.on('connection', newConnection);

function newConnection(socket) {
    console.log('new connection:' + socket.id);
    

    socket.on('mouse', mouseMsg);

    function mouseMsg(data) {
        console.log('received: ' + data.x + ',' + data.y);
        socket.broadcast.emit('mouse', data);
    }
}