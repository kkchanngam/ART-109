
let canvas;


function setup() {
    canvas = createCanvas(900, 500);
    canvas.parent('canvas-div');
    background(74, 3, 25);
    // canvas2.position(windowWidth/2, windowHeight/2);
}

function mouseMoved() {
    brush1(mouseX, mouseY);
}

function brush1(_x, _y) {
    strokeWeight(0);
    fill(random(100,250), random(50,200), random(0,100));
    ellipse(_x, _y, 30, 30);
}