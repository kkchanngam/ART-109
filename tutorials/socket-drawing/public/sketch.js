// console.log('sketch running');

var socket;

function setup() {
    createCanvas(400, 400);
    background(0);

    socket = io.connect('http://localhost:3000');
    socket.on('mouse', newDrawing);

}

function newDrawing(data) {
    noStroke();
    fill(250, 50, 50);
    ellipse(data.x, data.y, 20, 20);
}

function mouseDragged() {
    console.log('sending: ' + mouseX + ',' + mouseY);

    var data = {
        x: mouseX,
        y: mouseY
    }  
    socket.emit('mouse', data);

    noStroke();
    fill(255);
    ellipse(mouseX, mouseY, 20, 20);
}

// function draw() {
//     noStroke();
//     fill(255);
//     ellipse(mouseX, mouseY, 20, 20);
// }