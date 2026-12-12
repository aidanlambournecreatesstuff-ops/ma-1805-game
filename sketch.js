//hi Martyn
let clicks = 0;      //counts clicks, used in every stage of the project to control progress.
let backCol1 = 230;  //used to randomize the background colour to create a slight flickering effect in both halves of the project.
let backCol2 = 235; 
let op = 0;          //controls the opacity of the face image.
let yBord = 100;     //controls Y borders of spamming text.
let xBord = 400;     //controls X borders of spamming text.
let x = 50;          //controls the speed of the comments in the first half of the project.

//variables to make the audio and image easier to code and reference. 
let face;        
let static;      
let applause;    
let cheers;      
let play = false;   //easier control over when audio plays. 

//array to control the central text easier throughout the project.
let cenTxt=[];   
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

//array to control the comment and spam text throughout the project.
let spmTxt=[];  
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

//array and variables to control the posts that spawn on screen throughout the project. I will be able to swap out the normal and corrupted images easier in the array. 
let post = [];
let cPost0, cPost1, cPost2, cPost3, cPost4, cPost5, cPost6, cPost7, cPost8, cPost9;
let nPost0, nPost1, nPost2, nPost3, nPost4, nPost5, nPost6, nPost7, nPost8, nPost9;

//preload function to load in all the assets in the project.
function preload() {
  //image
  face = loadImage('assets/face-test.png');
  //audio
  static = loadSound('assets/audio-test.m4a');
  applause = loadSound('assets/applause-test.m4a');
  cheers = loadSound('assets/cheer-test.m4a');
  //posts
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
  //setting up the initial posts in the array. 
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

//setting up the canvas.
function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  //setting up the initial conditions of the project. A flickering background and techy-looking font to encourage the theme of social media. 
  background(random(backCol1, backCol2));
  textFont('monospace');
  textAlign('center')

  //where it all begins: the very first page of the blog before the user interacts with it. The project tells them what to do and sets the scene of a blog.
  if (clicks === 0) {
    textSize (60);
    text ('Your Blog!', windowWidth/2, 100);
    text ('Click to make your first post!', windowWidth/2, windowHeight/2);
  }

  //this large if loop controsl the behaviour of the text throughout the project in all stages. Other loops are used within to control behaviour at different points.
  if (clicks > 0) {
    //initial appearance of the looming horror face (surveilance, check). Using the 'op' variable, I can make the face increasingly appear. The push and pop means that nothing else is tinted. 
    push();
    tint(255, op)
    image(face, 0, 0, windowWidth, windowHeight+300); 
    pop();
    
    //This if loop divorces two parts of the project.
    if (clicks < 11) {
      //This for loop creates the comments that race by the screen, drawn first so they appear behind everything. The 'x' and 'i' variable controls the speed and borders of the comments. 
      for (i=0; i<windowHeight+1500; i++) {
      push();
      if (x===windowWidth+1500){  //this if loop allows the comments to keep respawning as they hit the off-screen boundary to give a seamless loop. 
        x=100;
      } else {
        x=x+1;
      }
      fill (150);
      text (spmTxt[clicks], x+i*100-1600, i*100-30);    //and here are the comments. As clicks increase, the spmTxt moves on in line with the next post.
      pop();
    }
      //Outside of the for loop but still in the if statement, we have the central text that encourages the user to keep posting with each click.
      text (cenTxt[clicks], windowWidth/2, windowHeight/2+30);         
    } else {    //This else loop triggers when all ten posts are available. It changes the behaviour of the central and spam texts. 
      push();
      fill (0);
      text (spmTxt[clicks], random(10, windowWidth-xBord), random(yBord, windowHeight-yBord))  //What once were comments are now subliminal messages, erratically dancing around the screen, barely perceptible.
      pop()
      push();
      fill(150);
      if (clicks >21){     //this minor if statement changes the colour of the central text when the user traverses deeper into the project. 
        fill (random (120, 130));
      }
      text (cenTxt[clicks], windowWidth/2, windowHeight/2+30);   //the central text behaves the same as it did before, but had to be recoded so it is present in both halves of the project.
      pop();
    }
  }    

  //The following if loops controls the behaviour of the posts that appear on screen with each click.
  //The if loop for the first ten posts are identical in logic. A rectangle is drawn as the border of the post first, then the 'post' array is called to draw the post on screen.
  if (clicks > 0){  //post 1
    rect (windowWidth/8.5-10, windowHeight/6-10, 220, 270);
    image(post[0], windowWidth/8.5, windowHeight/6, 200, 250); 
    //This sub if loop swaps out the post for the corrupted version later in the project. This allowed for easier manipulation of the posts.
    if (clicks > 12) {
      post[0]= cPost0;
    } 
  }
  
  if (clicks > 1) {    //post 2
    rect (windowWidth/3.5-10, windowHeight/6-10, 220, 270);
    image(post[1], windowWidth/3.5, windowHeight/6, 200, 250);
    if (clicks > 13){
      post[1] = cPost1;
    }
  }  
  
  if (clicks > 2) {    //post 3
    rect (windowWidth/2.2-10, windowHeight/6-10, 220, 270);
    image (post[2], windowWidth/2.2, windowHeight/6, 200, 250);
    if (clicks > 14){
      post[2] = cPost2;
    }
  }

  if (clicks > 3) {    //post 4
    rect (windowWidth/1.6-10, windowHeight/6-10, 220, 270);
    image (post[3], windowWidth/1.6, windowHeight/6, 200, 250);
    if (clicks > 15){
      post[3] = cPost3;
    }
  }

  if (clicks > 4) {    //post 5
    rect (windowWidth/1.25-10, windowHeight/6-10, 220, 270);
    image (post[4], windowWidth/1.25, windowHeight/6, 200, 250);
    if (clicks > 16){
      post[4] = cPost4;
    }
  }  

  if (clicks > 5) {    //post 6
    rect (windowWidth/8.5-10, windowHeight/1.5-10, 220, 270);
    image (post[5], windowWidth/8.5, windowHeight/1.5, 200, 250);
    if (clicks > 17){
      post[5] = cPost5;
    }
  }  

  if (clicks > 6) {    //post 7
    rect (windowWidth/3.5-10, windowHeight/1.5-10, 220, 270);
    image (post [6], windowWidth/3.5, windowHeight/1.5, 200, 250);
    if (clicks > 18){
      post[6] = cPost6;
    }
  }  

  if (clicks > 7) {    //post 8
    rect (windowWidth/2.2-10, windowHeight/1.5-10, 220, 270);
    image (post[7], windowWidth/2.2, windowHeight/1.5, 200, 250);
    if (clicks > 19){
      post[7] = cPost7;
    }
  }  

  if (clicks > 8) {    //post 9
    rect (windowWidth/1.6-10, windowHeight/1.5-10, 220, 270);
    image (post[8], windowWidth/1.6, windowHeight/1.5, 200, 250);
    if (clicks > 20){
      post[8] = cPost8;
    }
  }
  
  if (clicks > 9) {    //post 10
    rect (windowWidth/1.25-10, windowHeight/1.5-10, 220, 270);
    image (post[9], windowWidth/1.25, windowHeight/1.5, 200, 250);
    if (clicks > 21){
      post[9] = cPost9;
    }
  }

  //When ten posts are on screen, the second half of the project begins. 
  //This large if loop controls the rest of the project
  if (clicks > 10){  
    if(clicks>10){    //This loop sets the scene. The background will flicker with darker colours, and a dark tint is placed over the page.
    backCol1 = 5;
    backCol2 = 10;
    push();
    fill (0, 0, 0, 100);
    rect (0, 0, windowWidth, windowHeight)
    pop();
    }

    if(clicks === 11) {  //This loop sets up the 'jump scare' that signals the second half of the project.
      fill (0, 255);
      rect (0, 0, windowWidth, windowHeight);
      image (face, 0, 0, windowWidth, windowHeight+300);
    }

    //The final stretch of the experience. When all posts are corrupted, the entity will make itself known. 
    //Another rectangle is drawn over the page to make the screen completely dark. Then, the face appears, flickering in the darkness.
    if(clicks > 22) {
      fill (0);
      rect (0, 0, windowWidth, windowHeight);
      tint (255, random (20, 30));
      image (face, 0, 0, windowWidth, windowHeight+300);
    }

    //The final messages of the project. An array seemed unnecessary for the few lines of text that appear.
    if (clicks <30) {
      if (clicks > 23){  //the logic for the following if loops are the same: They each create a descending message a line at a time. This loop also establishes the style of the text, however.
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
    //This if loop sets up the final message of the penultimate chapter of the project. Push and popped to contain the style as before.
    if (clicks === 30) {
     push();
      textSize (100);
      fill (random (70, 80), 0, 0);
      text ('YOU WILL ALWAYS BE AN ASSET', windowWidth/2, windowHeight/2);
      pop();
    }

    //Finally, we enter the end of the project. Another rectangle is drawn over everything else to set the scene. 
    if (clicks > 30) {
     fill (0);
     rect(0, 0, windowWidth, windowHeight);
    }
    //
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
    //finally, this loop forces a reset so the user can seamlessly replay the experience.
    if (clicks > 39) {
     window.location.reload();
    }
  }
}

//This functions controls what happens when a user clicks.
function mouseClicked(){
  clicks++               //clicks are always increased by one upon a click.
  op=op+3;               //subtely increases opacity.

 //ensures that the cheers are only played upon the contruction of a new post, to encourage the user.
  if (clicks < 11) {
    cheers.play();
  }
  
 //These if loops ensures that following audios get louder in their respective portions of the project. 
  if (clicks < 11) {
    play = true;
  } else {
    play = false;
  }
  if (play){
    applause.loop();  //This looping stacks the audio on top of each other, increasing the volume.
  } else {
  applause.stop();
  }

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