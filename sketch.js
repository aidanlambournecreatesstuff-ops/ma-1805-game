//FOR WORKSHOP:
//How to slowly increase static sound
//More elegant way to do the current code?
//Make things more aesthetically pleasing/start making assets

let clicks = 0;  //click counter
let brigh;       //controls brightness
let op = 0;      //controls opacity
let audVol = 0;  //controls volume
let yBord = 100; //controls Y borders of spamming text
let xBord = 400; //controls X borders of spamming text
let face;        //easier coding for the horror-face image
let static;      //easier coding for the static noise

let cenTxt=[];   //controls text displayed in the center
cenTxt[0] = 'how to save the world, a post at a time'
cenTxt[1] = 'good start!'
cenTxt[2] = 'you\'re doing great!'
cenTxt[3] = 'why stop there?'
cenTxt[4] = 'don\'t stop!'
cenTxt[5] = 'keep going!'
cenTxt[6] = 'more'
cenTxt[7] = 'even more'
cenTxt[8] = 'you\'re so close'
cenTxt[9] = 'never stop'
cenTxt[10]= 'almost there'

let spmTxt=[];  //controls the text spaming the screen
spmTxt[0] = 'save the trees!'
spmTxt[1] = 'save the bees!'
spmTxt[2] = 'save the planet!'
spmTxt[3] = 'equal rights!'
spmTxt[4] = 'don\'t stop!'
spmTxt[5] = 'yeah!'
spmTxt[6] = 'peace!'
spmTxt[7] = 'more!'
spmTxt[8] = 'MORE!'
spmTxt[9] = 'DON\'T STOP NOW!'
  
function preload() {
  face = loadImage('assets/placeholder-face.png');
  static = loadSound('assets/62095__noisecollector__static.wav')
}

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  //Start
  background(random (30, 40));

  if (clicks === 0) {
    textSize (60);
    fill (random (100, 120));
    text (cenTxt[0], 450, windowHeight/2);
    fill (random (5, 10));
    text ('click to make your first post', windowWidth/3.3, windowHeight/1.5);
  }
  
  //click 1
  if (clicks > 0) {    //assets 1
    fill (255);
    rect (200, 200, 200, 200);
    tint(255, op)
    image(face, 0, 0, windowWidth, windowHeight);
    static.loop();
    static.setVolume(audVol.value());    
  }
  if (clicks === 1) {  //messages 1
    textSize (60);
    fill (random (100, 120));
    text (cenTxt[1], 800, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[0], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }

  //click 2
  if (clicks > 1) {    //assets 2
    fill (255);
    rect (400, 550, 200, 200);
  }
  if (clicks === 2) {  //messages 2
    fill (random (100, 120));
    text (cenTxt[2], 700, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[1], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }
  
  //click 3
  if (clicks > 2) {    //assets 3
    fill (255);
    rect (1000, 120, 200, 200);
  }
  if (clicks === 3) {  //messages 3
    fill (random (100, 120));
    text (cenTxt[3], 750, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[2], random(10, windowWidth-xBord), random(yBord, windowHeight-150));
  }

  //click 4
  if (clicks > 3) {    //assets 4
    fill (255);
    rect (1400, 320, 200, 200);
  }
  if (clicks === 4) {  //messages 4
    fill (random (100, 120));
    text (cenTxt[4], 810, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[3], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }

  //click 5
  if (clicks > 4) {    //assets 5
    fill (255);
    rect (790, 620, 200, 200);
  }
  if (clicks === 5) {  //messages 5
    fill (random (100, 120));
    text (cenTxt[5], 780, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[4], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }

  //click 6
  if (clicks > 5) {    //assets 6
    fill (255);
    rect (580, 70, 200, 200);
  }
  if (clicks === 6) {  //messages 6
    fill (random (100, 120));
    text (cenTxt[6], 840, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[5], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }

  //click 7
  if (clicks > 6) {    //assets 7
    fill (255);
    rect (1550, 650, 200, 200);
  }
  if (clicks === 7) {  //messages 7
    fill (random (100, 120));
    text (cenTxt[7], 780, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[6], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }

  //click 8
  if (clicks > 7) {    //assets 8
    fill (255);
    rect (110, 620, 200, 200);
  }
  if (clicks === 8) {  //messages 8
    fill (random (100, 120));
    text (cenTxt[8], 740, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[7], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }

  //click 9
  if (clicks > 8) {    //assets 9
    fill (255);
    rect (1650, 70, 200, 200);
  }
  if (clicks === 9) {  //messages 9
    fill (random (100, 120));
    text (cenTxt[9], 780, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[8], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }

  //click 10
  if (clicks > 9) {    //assets 10
    fill (255);
    rect (1100, 500, 200, 200);
  }
  if (clicks === 10) {  //messages 10
    fill (random (100, 120));
    text (cenTxt[10], 750, windowHeight/2);
    fill (random (5, 10));
    text (spmTxt[9], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord));
  }
}

function mouseClicked(){
  clicks++
  op=op+10;
  audVol=audVol+0.1;
}