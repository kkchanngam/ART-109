var socket;

function setup() {
  createCanvas(400, 400);
  background(0);

  socket = io.connect('http://127.0.0.1:5501')
  socket.on('mouse', newDrawing);
}

function newDrawing(data) {
    fill(255);
    ellipse(data.x, data.y, 20, 20);
}

function mouseDragged() {
    console.log('sending: ' + mouseX + ',' + mouseY);

    fill(230, 10, 180);
    ellipse(mouseX, mouseY, 20, 20);

    sendMouse(mouseX, mouseY);
}

function sendMouse(xpos, ypos) {
    var date ={
        x: xpos,
        y: ypos
    }
    socket.emit('mouse', date);
}


// function draw() {
//     fill(255);
//     ellipse(mouseX, mouseY, 20, 20);
// }