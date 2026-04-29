let MaxColor;

class Fish {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = random(5, 10);
    this.size = random(40, 80);
    this.t = random(100);
    this.hue = random(MaxColor);
    this.sat = random(MaxColor * 0.5, MaxColor);
    this.bri = random(MaxColor * 0.7, MaxColor);
  }

  move() {
    this.x += this.speed;
    this.t += 0.1;
    this.y += sin(this.t) * 2;
  }

  display() {
    noStroke();
    fill(this.hue, this.sat, this.bri);
    ellipse(this.x, this.y, this.size, this.size / 2);
    triangle(this.x - this.size/2, this.y,
             this.x - this.size, this.y - this.size/4,
             this.x - this.size, this.y + this.size/4);
  }

  isOut() {
    return this.x > width + 50;
  }
}

let fishes = [];
let bubbleX = [];
let bubbleY = [];

function setup() {
  createCanvas(600, 600);
  MaxColor = width;
  colorMode(HSB, MaxColor);
  background(MaxColor * 0.6, MaxColor, MaxColor);
  frameRate(30);
}

function draw() {
  fade();

  let speed = dist(mouseX, mouseY, pmouseX, pmouseY);
  noStroke();
  fill(mouseY, min(speed * 2, MaxColor - 1), MaxColor - 1);
  ellipse(mouseX, mouseY, speed, speed);

  for (let i = fishes.length - 1; i >= 0; i--) {
    let f = fishes[i];
    f.move();
    f.display();

    if (f.isOut()) {
      fishes.splice(i, 1);
    }
  }

  if (frameCount % 5 === 0) {
    bubbleX.push(random(width));
    bubbleY.push(height);
  }

  for (let i = bubbleX.length - 1; i >= 0; i--) {
    let bx = bubbleX[i];
    let by = bubbleY[i];

    by -= 2;

    fill(0, 0, MaxColor, 150);
    ellipse(bx, by, 8, 8);

    bubbleY[i] = by;

    if (by < 0) {
      bubbleX.splice(i, 1);
      bubbleY.splice(i, 1);
    }
  }
}

function fade() {
  noStroke();
  fill(MaxColor * 0.6, MaxColor, MaxColor);
  rect(0, 0, width, height);
}

function keyPressed() {
  if (key === ' ') {
    for (let i = 0; i < 20; i++) {
      fishes.push(new Fish(random(width), random(height)));
    }
  }
}

function mousePressed() {
  fishes.push(new Fish(mouseX, mouseY));
}
