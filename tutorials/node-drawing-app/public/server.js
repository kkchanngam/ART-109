// console.log('yooooo');

var express = require('express');
var app = express();
var http = require('http').createServer(app);
var server = app.listen(process.env.PORT || 5501, listening);

app.use(express.static('public'));

var socket = require('socket.io')(http, {
    cors: {
        origin: '*',
    }
});
var io = socket(server);
io.sockets.on('connection', newConnection);

http.listen(5501, function() {
    console.log('listening on *:5501');
    socket.on('connection', function(socket) {
        console.log('a user connected' + socket.id);
});
});

function listening() {
    var host = server.address().address;
    var port = server.address().port;
    console.log('listening at http://' + host + ':' + port);
}

function newConnection(socket) {
    console.log('new connection:' + socket.id);

    socket.on('mouse', mouseMsg);

    function mouseMsg(data) {
        // console.log('received: ' + data.x + ',' + data.y);
        socket.broadcast.emit('mouse', data);
    }

    socket.on('disconnect', function() {
        console.log('disconnected: ' + socket.id);
    });
}