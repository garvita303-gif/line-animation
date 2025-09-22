let x1 = 50;
let y1 = 150;
let x2 = 350;
let y2 = 150;
let progress = 0;
let speed = 0.01; // Adjust this for animation speed

function setup() {
  createCanvas(400, 300);
  background(200);
}

function draw() {
  background(200);
  let currentX = lerp(x1, x2, progress);
  let currentY = lerp(y1, y2, progress);
  stroke(0);
  strokeWeight(3);
  line(x1, y1, currentX, currentY);
  if (progress < 1) {
    progress += speed;
  }
}


