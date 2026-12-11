let clicks = 0;  //click counter
let backCol1 = 230;       //controls brightness
let backCol2 = 235;
let op = 0;      //controls opacity
let yBord = 100; //controls Y borders of spamming text
let xBord = 400; //controls X borders of spamming text
let face;        //easier coding for the horror-face image
let static;      //easier coding for the static noise
let applause;
let cheers;
let play = false;
let x = 50;
// let play2 = false;
//let audVol = 0.0005;  //controls volume
// let audVol2;

let cenTxt=[];   //controls text displayed in the center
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

cenTxt[11]= 'keep going.'
cenTxt[12]= 'keep feeding.'
cenTxt[13]= 'try as you might'
cenTxt[14]= 'to get rid of me,'
cenTxt[15]= 'I only get stronger'
cenTxt[16]= 'with every little post.'
cenTxt[17]= 'you can\'t stop, can you?'
cenTxt[18]= 'your pursuit of freedom'
cenTxt[19]= 'in MY realm?'
cenTxt[20]= 'it only makes me stronger'
cenTxt[21]= 'it only makes me more money.'
cenTxt[22]= 'you have lost.'

let spmTxt=[];  //controls the text spaming the screen
spmTxt[1] = 'Reduce Screen Time!'
spmTxt[2] = 'Stop Brainrot!'
spmTxt[3] = 'Stay Out!'
spmTxt[4] = 'This Is MY Data!'
spmTxt[5] = 'REJECT! REJECT! REJECT!'
spmTxt[6] = 'Down With Monopoly!'
spmTxt[7] = 'Down With Slop!'
spmTxt[8] = 'Protect Our Planet!'
spmTxt[9] = 'keep going'
spmTxt[10] = 'DON\'T STOP NOW'

spmTxt[12] = 'CAN\'T STOP'
spmTxt[13] = 'MORE INPUT'
spmTxt[14] = 'MORE DATA'
spmTxt[15] = 'MORE PROFITS'
spmTxt[16] = 'KEEP FIGHTING'
spmTxt[17] = 'KEEP POSTING'
spmTxt[18] = 'YOU WILL NEVER STOP'
spmTxt[19] = 'SIT, POST, REPEAT'
spmTxt[20] = 'YOU ARE NOT FREE'
spmTxt[21] = 'I WILL ALWAYS REMAIN'
spmTxt[22] = 'YOU LOSE'


let post = [];
let cPost0, cPost1, cPost2, cPost3, cPost4, cPost5, cPost6, cPost7, cPost8, cPost9;
let nPost0, nPost1, nPost2, nPost3, nPost4, nPost5, nPost6, nPost7, nPost8, nPost9;

  
function preload() {
  face = loadImage('assets/face-test.png');
  static = loadSound('assets/audio-test.m4a');
  applause = loadSound('assets/applause-test.m4a');
  cheers = loadSound('assets/cheer-test.m4a');
  nPost0  = loadImage('assets/Watch Your Screen Time!.png');
  nPost1  = loadImage('assets/Dont Doom Scroll!.png');
  nPost2  = loadImage('assets/Protect Your Privacy!.png');
  nPost3  = loadImage('assets/Protect Your Data!.png');
  nPost4  = loadImage('assets/Dont Accept Cookies!.png');
  nPost5 = loadImage('assets/Beware Tech Moguls!.png');
  nPost6 = loadImage('assets/No To AI!.png');
  nPost7 = loadImage('assets/No Data Centers!.png');
  nPost8 = loadImage('assets/They See All!.png');
  nPost9 = loadImage('assets/Dont Give In!.png');
  cPost0 = loadImage('assets/Corrupted Watch Your Screen Time!.png');
  cPost1 = loadImage('assets/Corrupted Dont Doom Scroll!.png');
  cPost2 = loadImage('assets/Corrupted Protect Your Privacy!.png');
  cPost3 = loadImage('assets/Corrupted Protect Your Data!.png');
  cPost4 = loadImage('assets/Corrupted Dont Accept Cookies!.png');
  cPost5 = loadImage('assets/Corrupted Beware Tech Moguls!.png');
  cPost6 = loadImage('assets/Corrupted No To AI!.png');
  cPost7 = loadImage('assets/Corrupted No Data Centers!.png');
  cPost8 = loadImage('assets/Corrupted They See All!.png');
  cPost9 = loadImage('assets/Corrupted Dont Give In!.png');

  post[0] = nPost0;
  post[1] = nPost1;
  post[2] = nPost2;
  post[3] = nPost3;
  post[4] = nPost4;
  post[5] = nPost5;
  post[6] = nPost6;
  post[7] = nPost7;
  post[8] = nPost8;
  post[9] = nPost9;
}

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  //Start
  background(random(backCol1, backCol2));
  textFont('monospace');
  textAlign('center')


  if (clicks === 0) {
    textSize (60);
    text ('Your Blog!', windowWidth/2, 100);
    text ('Click to make your first post!', windowWidth/2, windowHeight/2);
  }

  //click 1
  if (clicks > 0) {
    //horror
    push();
    tint(255, op)
    image(face, 0, 0, windowWidth, windowHeight+300); 
    pop();
    
    
    if (clicks < 11) {
      //Hopeful Stage Comments
      for (i=0; i<windowHeight+1500; i++) {
      push();
      if (x===windowWidth+1500){
        x=100;
      } else {
        x=x+1;
      }
      fill (150);
      text (spmTxt[clicks], x+i*100-1600, i*100-30);
      pop();
    }
      //Hopeful Stage Cent Text
      text (cenTxt[clicks], windowWidth/2, windowHeight/2+30);         
    } else {
      //Fallen Stage 
      push();
      fill (0);
      text (spmTxt[clicks], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord))
      pop()
      push();
      fill(150);
      if (clicks >21){
        fill (random (120, 130));
      }
      text (cenTxt[clicks], windowWidth/2, windowHeight/2+30);      
      pop();
    }
  }
    

//post 1
if (clicks > 0){
    rect (windowWidth/8.5-10, windowHeight/6-10, 220, 270);
    image(post[0], windowWidth/8.5, windowHeight/6, 200, 250); 
    if (clicks > 12) {
      post[0]= cPost0;
    } 
   }
  

  //post 2
  if (clicks > 1) {    //assets 2
    rect (windowWidth/3.5-10, windowHeight/6-10, 220, 270);
    image(post[1], windowWidth/3.5, windowHeight/6, 200, 250);
    if (clicks > 13){
      post[1] = cPost1;
    }
  }  
  
  //post 3
  if (clicks > 2) {    //assets 3
    rect (windowWidth/2.2-10, windowHeight/6-10, 220, 270);
    image (post[2], windowWidth/2.2, windowHeight/6, 200, 250);
    if (clicks > 14){
      post[2] = cPost2;
    }
  }

  //post 4
  if (clicks > 3) {    //assets 4
    rect (windowWidth/1.6-10, windowHeight/6-10, 220, 270);
    image (post[3], windowWidth/1.6, windowHeight/6, 200, 250);
    if (clicks > 15){
      post[3] = cPost3;
    }
  }

  //post 5
  if (clicks > 4) {    //assets 5
    rect (windowWidth/1.25-10, windowHeight/6-10, 220, 270);
    image (post[4], windowWidth/1.25, windowHeight/6, 200, 250);
    if (clicks > 16){
      post[4] = cPost4;
    }
  }  

  //post 6
  if (clicks > 5) {    //assets 6
    rect (windowWidth/8.5-10, windowHeight/1.5-10, 220, 270);
    image (post[5], windowWidth/8.5, windowHeight/1.5, 200, 250);
    if (clicks > 17){
      post[5] = cPost5;
    }
  }  

  //post 7
  if (clicks > 6) {    //assets 7
    rect (windowWidth/3.5-10, windowHeight/1.5-10, 220, 270);
    image (post [6], windowWidth/3.5, windowHeight/1.5, 200, 250);
    if (clicks > 18){
      post[6] = cPost6;
    }
  }  

  //post 8
  if (clicks > 7) {    //assets 8
    rect (windowWidth/2.2-10, windowHeight/1.5-10, 220, 270);
    image (post[7], windowWidth/2.2, windowHeight/1.5, 200, 250);
    if (clicks > 19){
      post[7] = cPost7;
    }
  }  

  //post 9
  if (clicks > 8) {    //assets 9
    rect (windowWidth/1.6-10, windowHeight/1.5-10, 220, 270);
    image (post[8], windowWidth/1.6, windowHeight/1.5, 200, 250);
    if (clicks > 20){
      post[8] = cPost8;
    }
  }
  
  //post 10
  if (clicks > 9) {    //assets 10
    rect (windowWidth/1.25-10, windowHeight/1.5-10, 220, 270);
    image (post[9], windowWidth/1.25, windowHeight/1.5, 200, 250);
    if (clicks > 21){
      post[9] = cPost9;
    }
  }



  //FALLEN STAGE ------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  if (clicks > 10){
  
  if(clicks>10){
  backCol1 = 5;
  backCol2 = 10;
  push();
  fill (0, 0, 0, 100);
  rect (0, 0, windowWidth, windowHeight)
  pop();
  }

  if(clicks === 11) {
    fill (0, 255);
    rect (0, 0, windowWidth, windowHeight);
    image (face, 0, 0, windowWidth, windowHeight+300);
  }

  //DESCENT STAGE-----------------------------------------------------------------------------------------------------------------------------------------------------------------
  if(clicks > 22) {
    fill (0, 0, 0, 255);
    rect (0, 0, windowWidth, windowHeight);
    tint (255, random (20, 30));
    image (face, 0, 0, windowWidth, windowHeight+300);
  }

  //messages
  if (clicks <30) {
  if (clicks > 23){
    textSize(50);
    fill(random(100, 120),0,0);
    text('no matter your cause,', windowWidth/2, 200);
  }  
  if (clicks > 24){
    text('no matter your creed,', windowWidth/2, 300);
  }
  if (clicks > 25){
    text('no matter your ego,', windowWidth/2, 400);
  }
  if (clicks > 26){
    text('no matter your standing,', windowWidth/2, 500);
  }
  if (clicks > 27){
    text('no matter your charity,', windowWidth/2, 600);
  }
  if (clicks > 28){
    textSize(60);
    text('no matter who you think you are,', windowWidth/2, 700);
  }
  }
  if (clicks === 30) {
    push();
    textSize (100);
    fill (random (70, 80), 0, 0);
    text ('YOU WILL ALWAYS BE AN ASSET', windowWidth/2, windowHeight/2);
    pop();
  }

  //END STAGE------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  if (clicks > 30) {
    fill (0);
    rect(0, 0, windowWidth, windowHeight);
  }

  if (clicks === 32) {
    textSize (30);
    fill (random(20, 30));
    text ('After all of that...', windowWidth/2, windowHeight/2);
  }
  if (clicks === 33){
    fill (random(20, 30));
    text('you still engage?', windowWidth/2, windowHeight/2);
  }
  if (clicks === 34){
    fill (random(20, 30));
    text('...', windowWidth/2, windowHeight/2);
  }
  if (clicks === 35){
    fill (random(20, 30));
    text('you really are hopeless.', windowWidth/2, windowHeight/2);
  }
  if (clicks === 36){ 
    fill (random(20, 30));
    text('I guess you enjoy being a hypocrite.', windowWidth/2, windowHeight/2);
  }
  if (clicks === 37){
    fill (random(20, 30));
    text('Here, have your blog page back.', windowWidth/2, windowHeight/2);
  }
  if (clicks === 38){
    fill (random(20, 30));
    text('If you really are insistent on "fighting the fight"...', windowWidth/2, windowHeight/2);
  }
  if (clicks === 39){
    image (face, 0, 0, windowWidth, windowHeight+300);
    textSize(50);
    fill (random(40, 50), 0, 0);
    text('I guess I better make room for desert', windowWidth/2, windowHeight/2);
  }
  if (clicks > 39) {
    window.location.reload();
  }
}
}

//CLICKS ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
function mouseClicked(){
  clicks++
  op=op+3;

 //cheers
  if (clicks < 11) {
    cheers.play();
  }
  
 //applause
  if (clicks < 11) {
    play = true;
  } else {
    play = false;
  }
  if (play){
    applause.loop();
  } else {
  applause.stop();
  }

 //static
  if (clicks > 10) {
    play = true;
  } else {
    play = false;
  }
  if (play){
    static.loop();
  } else {
  static.stop();
  }
  if (clicks > 22) {
    static.stop();
  }
}