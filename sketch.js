let clicks = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
}



function draw() {
  background(random (30, 40));
  textSize (60);
  fill (random (100, 120));
  text ('how to save the world, a post at a time', 450, windowHeight/2);

  if (clicks === 0) {
    fill (random (5, 10));
    text ('click to make your first post', windowWidth/3.3, windowHeight/1.5);
  }

  if (clicks > 0) {
    fill (255);
    rect (50, 50, 50, 50);
    fill (random (5, 10));
    text ('more', random(windowWidth), random(windowHeight));
  }

  if (clicks > 1) {
    fill (200);
    ellipse (100, 100, 100);
    fill (random (10, 15));
    text ('more', random(windowWidth), random(windowHeight));
  }

    if (clicks > 2) {
    fill (200);
    ellipse (300, 300, 300);
    fill (random (15, 20));
    text ('more!', random(windowWidth), random(windowHeight));
  }
}


function mouseClicked(){
  clicks = clicks+1;
}