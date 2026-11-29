
let canvas1;


function setup() {
    canvas1 = createCanvas(windowWidth, windowWidth);
    canvas1.position(0, 0);
    canvas1.style("z-index", -2);
    canvas1.parent('bg-canvas');

    angleMode(DEGREES);
}

function draw() {
     stroke(random(200, 250), random(150, 200), random(50, 100));
    noFill();
    translate(width/2, height/2);

    for (let i = 0; i < 200; i++) {
        push();
        rotate(sin(frameCount+i)*100);
        rect(20-i*6, 60-i*8, 600-i*3, 600-i*2, 200-i);
        pop();
    }
}

// function mouseMoved() {
//     brush1(mouseX, mouseY);
// }

// function brush1(_x, _y) {
//     strokeWeight(0);
//     fill(74, 3, 25);
//     ellipse(_x, _y, 30, 30);
// }
