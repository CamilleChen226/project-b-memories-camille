let images, audios, videos;

let circleBack = [];
let television;
let Printer;
let button1, button2, button3, button4;
let buttonOn2 = false;
let buttonOn3 = false;
let buttonOn4 = false;
//let clickSound;
let first = false;

let circleColor = false;
let teleOn = false;
let currentChannel = 0;
let lanScreenVid, lanScreenImg;
let imageWord = [];
let ImageWord = [];
let videoWord = [];

let petScreenImg;
let currentImg = 0;
let Pets = [];
let petPrintImg;
let Print = [];
let printing = false;
let printIndex = 0;
let printMove = 0;
let printPhotos = [];

let Music = [];
let musicOn = false;
let currentMusic = 0;

let Envelope1;
let Envelope2;
let Envelope3;
let openEnvelope1 = false;
let openEnvelope2 = false;
let openEnvelope3 = false;

let enveMusic;
let enveMusicOn = false;
let paperOpen1 = false;
let paperOpen2 = false;
let paperOpen3 = false;

async function setup() {
  createCanvas(1200, 700);

  //设置背景
  for (let i = 0; i < 100; i++) {
    circleBack[i] = new backCircle();
  }
  //设置电视
  television = new tv();

  //设置按键
  button1 = new Button();
  button2 = new rectButton(180, -20, 50, 10, 160, 160, 160);
  button3 = new rectButton(180, 30, 50, 10, 160, 160, 160);
  button4 = new rectButton(180, 80, 50, 10, 160, 160, 160);

  ///上传语言
  //照片
  lanScreenImg = new languageImage();
  for (let i = 1; i <= 1; i++) {
    let filename = "images/language" + i + ".jpg";
    ImageWord.push(loadImage(filename));
  }
  imageWord = await Promise.all(ImageWord);
  //视频
  lanScreenVid = new languageVideo();
  for (let i = 1; i <= 2; i++) {
    let filename = "videos/language" + i + ".mp4";
    let word = createVideo(filename);
    word.hide();
    word.volume(1);
    videoWord.push(word);
  }

  //上传动物-电视
  petScreenImg = new animalImage();
  let pets = [];
  for (let i = 1; i < 28; i++) {
    let filename = "images/animal" + i + ".jpg";
    pets.push(loadImage(filename));
  }
  Pets = await Promise.all(pets);
  //上传动物-打印机
  petPrintImg = new animalPrint();
  let prints = [];
  for (let i = 1; i < 28; i++) {
    let filename = "images/animalpai" + i + ".jpg";
    prints.push(loadImage(filename));
  }
  Print = await Promise.all(prints);
  //设置打印机
  Printer = new printer();

  //上传音乐-动物
  for (let i = 1; i <= 4; i++) {
    let filename = "audios/bgm" + i + ".mp3";
    let music = await loadSound(filename);
    Music.push(music);
  }
  for (let i = 0; i < Music.length; i++) {
  Music[i].onended(() => {
    if (musicOn == true) {
      if (currentMusic < Music.length - 1) {
        currentMusic++;
        } else {
        currentMusic = 0;
        }
      Music[currentMusic].play();
      }
    });
  }

  //上传click声音
  //clickSound = await loadSound("audios/click.wav");
  //clickSound.setVolume(0.2);

  //上传音乐-信件
  enveMusic = await loadSound("audios/music.mp3");

  //制作信封
  Envelope1 = new envelope1();
  Envelope2 = new envelope2();
  Envelope3 = new envelope3();
}

function draw() {
  background(220);

  //画背景
  for (let i = 0; i < circleBack.length; i++) {
    circleBack[i].display();
  }

  //画电视
  television.display();
  

  //画语言
  if (teleOn == true) {
    if (currentChannel == 1) {
      lanScreenVid.display();
    } else if (currentChannel == 2) {
      petScreenImg.display();
      videoWord[0].stop();
      videoWord[0].volume(0);
      videoWord[1].stop();
      videoWord[1].volume(0);
    } else {
      lanScreenImg.display();
    }
  }

  //画按键
  button1.display();
  button2.display();
  button3.display();
  button4.display();

  //画信封
  if (openEnvelope1 == true){
  Envelope1.move();
  Envelope1.display();
}
  if(openEnvelope2 == true){
  Envelope2.move();
  Envelope2.display();
}
  if(openEnvelope3 == true){
  Envelope3.move();
  Envelope3.display();
}

  //画打印机
  Printer.move();
  Printer.display();
}

//背景块
class backCircle {
  constructor() {
    this.backX = random(1200);
    this.backY = random(700);
    this.backSize = random(0.5, 2);
  }
  display() {
    push();
    fill(160, 160, 120, 150);
    stroke(160, 160, 120, 100);
    circle(this.backX, this.backY, this.backSize);
    pop();
  }
}

//电视块
class tv {
  constructor() {
    this.tvOutX = -260;
    this.tvOutY = -160;
    this.tvOutWidth = 500;
    this.tvOutHeight = 320;
    this.tvInnerX = this.tvOutX + 30;
    this.tvInnerY = this.tvOutY + 30;
    this.tvInnerWidth = 370;
    this.tvInnerHeight = 260;
  }
  display() {
    push();
    translate(width / 2, height / 2);

    //电视大框架
    noStroke();
    fill(120, 120, 120);
    rect(this.tvOutX, this.tvOutY, this.tvOutWidth, this.tvOutHeight, 40);

    //雪花电视
    drawingContext.save();

    drawingContext.beginPath();
    drawingContext.roundRect(
      this.tvInnerX,
      this.tvInnerY,
      this.tvInnerWidth,
      this.tvInnerHeight,
      40
    );
    drawingContext.clip();
    if (teleOn == false) {
      for (
        let x = this.tvInnerX;
        x <= this.tvInnerX + this.tvInnerWidth;
        x += 2
      ) {
        for (
          let y = this.tvInnerY;
          y <= this.tvInnerY + this.tvInnerHeight;
          y += 2
        ) {
          this.tvR = this.tvG = this.tvB = random(80, 220);
          fill(this.tvR, this.tvG, this.tvB);
          noStroke();
          rect(x, y, 2, 2);
        }
      }
    }
    drawingContext.restore();
    pop();
  }
}

//按键块-圆形
class Button {
  constructor() {
    this.buttonX = 200;
    this.buttonY = -70;
    this.buttonR = 200;
    this.buttonG = 40;
    this.buttonB = 0;
    this.buttonT = 180;
    this.dia = 20;
  }
  display() {
    push();

    translate(width / 2, height / 2);
    noStroke();
    fill(this.buttonR, this.buttonG, this.buttonB, this.buttonT);
    circle(this.buttonX, this.buttonY, this.dia);
    //开关
    let distButton1 = dist(
      mouseX - width / 2,
      mouseY - height / 2,
      this.buttonX,
      this.buttonY
    );
    if (distButton1 <= 10) {
      fill(255);
      textSize(15);
      textAlign(CENTER, CENTER);
      text(
        "click here to turn on/off",
        mouseX - width / 2,
        mouseY - height / 2
      );

      if (mouseIsPressed && circleColor == false) {
        circleColor = true; //开关布尔值
        //clickSound.play();
        //原本是红色
        if (this.buttonR === 200 && this.buttonG === 40 && this.buttonB === 0) {
          this.buttonR = 40;
          this.buttonG = 200;
          this.buttonB = 40;
          teleOn = true;
        } else if (
          //原本是绿色
          this.buttonR === 40 &&
          this.buttonG === 200 &&
          this.buttonB === 40
        ) {
          this.buttonR = 200;
          this.buttonG = 40;
          this.buttonB = 0;
          teleOn = false;
          currentChannel = 0;
          buttonOn2 = false;
          videoWord[0].stop();
          videoWord[0].volume(0);
          videoWord[1].stop();
          videoWord[1].volume(0);
          musicOn = false;
          for (let i = 0; i < Music.length; i++) {
            Music[i].stop();
          }
        }
      }
    }
    if (mouseIsPressed == false) {
      circleColor = false;
    }

    pop();
  }
}

//按键块-长方形
class rectButton {
  constructor(x, y, widthRect, heightRect, r, g, b) {
    this.rectX = x;
    this.rectY = y;
    this.widthRect = widthRect;
    this.heightRect = heightRect;
    this.rectR = r;
    this.rectG = g;
    this.rectB = b;
  }
  display() {
    push();
    rectMode(CENTER);
    translate(width / 2, height / 2);
    noStroke();
    fill(this.rectR, this.rectG, this.rectB);
    rect(this.rectX, this.rectY, this.widthRect, this.heightRect, 40);

    //第二排字-第一台
    let distButton2 = dist(mouseX - width / 2, mouseY - height / 2, 180, -20);
    if (distButton2 <= 15) {
      fill(255);
      textSize(15);
      textAlign(CENTER, CENTER);
      text(
        "click here to watch the first",
        mouseX - width / 2,
        mouseY - height / 2
      );
      if (mouseIsPressed && buttonOn2 == false && teleOn == true) {
        buttonOn2 = true;
        //clickSound.play();
        openEnvelope1 = true;
        paperOpen1 = true;

        currentChannel = 1; //button1布尔值
        if (videoWord.length >= 2) {
          videoWord[0].time(0);
          videoWord[0].volume(1);
          videoWord[0].play();

          videoWord[0].onended(() => {
            videoWord[1].time(0);
            videoWord[1].volume(1);
            videoWord[1].play();
          });
        }
        if (teleOn == false) {
          videoWord[0].stop();
          videoWord[0].volume(0);
          videoWord[1].stop();
          videoWord[1].volume(0);
        }
      }
      if (mouseIsPressed == false) {
        buttonOn2 = false;
      }
    }

    //第三排字-第二台
    let distButton3 = dist(mouseX - width / 2, mouseY - height / 2, 180, 30);
    if (distButton3 <= 15) {
      fill(255);
      textSize(15);
      textAlign(CENTER, CENTER);
      text(
        "click here to watch the second",
        mouseX - width / 2,
        mouseY - height / 2
      );
      if (mouseIsPressed == true && buttonOn3 == false && teleOn == true) {
        buttonOn3 = true;
        //clickSound.play();
        openEnvelope2 = true;
        paperOpen2 = true;

        currentChannel = 2;
        if (currentImg < Pets.length - 1) {
          currentImg++;
        } else {
          currentImg = 0;
        }
      }
      if (mouseIsPressed == false) {
        buttonOn3 = false;
      }
    }
    if (mouseIsPressed == true && teleOn == true && musicOn == false && (distButton2 <= 10 || distButton3 <= 10) && enveMusic.isPlaying() == false) {
          musicOn = true;
          currentMusic = 0;
          Music[currentMusic].play();
        }

    //第四排字-打印键
    let distButton4 = dist(mouseX - width / 2, mouseY - height / 2, 180, 80);
    if (distButton4 <= 15) {
      fill(255);
      textSize(15);
      textAlign(CENTER, CENTER);
      text(
        "click here to print the photo",
        mouseX - width / 2,
        mouseY - height / 2
      );
      if (mouseIsPressed == true && buttonOn4 == false && teleOn == true && currentChannel == 2) {
        buttonOn4 = true;
        //clickSound.play();
        openEnvelope3 = true;
        paperOpen3 = true;
        //打印机打印
        printing = true;
        printIndex = currentImg;
        printMove = 0;
      }
      if (mouseIsPressed == false) {
        buttonOn4 = false;
      }
    }
    pop();
  }
}

//文字块
class languageVideo {
  display() {
    push();

    translate(width / 2, height / 2);

    drawingContext.save();

    drawingContext.beginPath();
    drawingContext.roundRect(
      television.tvInnerX,
      television.tvInnerY,
      television.tvInnerWidth,
      television.tvInnerHeight,
      40
    );
    drawingContext.clip();

    //videos
    if (videoWord.length >= 2) {
      if (videoWord[0].time() < videoWord[0].duration()) {
        image(
          videoWord[0],
          television.tvInnerX,
          television.tvInnerY,
          television.tvInnerWidth,
          television.tvInnerHeight
        );
      } else {
        image(
          videoWord[1],
          television.tvInnerX,
          television.tvInnerY,
          television.tvInnerWidth,
          television.tvInnerHeight
        );
      }
    }

    drawingContext.restore();
    pop();
  }
}
class languageImage {
  display() {
    push();

    translate(width / 2, height / 2);

    drawingContext.save();

    drawingContext.beginPath();
    drawingContext.roundRect(
      television.tvInnerX,
      television.tvInnerY,
      television.tvInnerWidth,
      television.tvInnerHeight,
      40
    );
    drawingContext.clip();
    if (imageWord.length > 0) {
      let index = floor(frameCount / 15) % imageWord.length;
      image(
        imageWord[index],
        television.tvInnerX,
        television.tvInnerY,
        television.tvInnerWidth,
        television.tvInnerHeight
      );
    }
    drawingContext.restore();
    pop();
  }
}

//动物块
//电视里的动物
class animalImage {
  display() {
    push();

    translate(width / 2, height / 2);

    drawingContext.save();

    drawingContext.beginPath();
    drawingContext.roundRect(
      television.tvInnerX,
      television.tvInnerY,
      television.tvInnerWidth,
      television.tvInnerHeight,
      40
    );
    drawingContext.clip();
    if (Pets.length > 0) {
      image(
        Pets[currentImg],
        television.tvInnerX,
        television.tvInnerY,
        television.tvInnerWidth,
        television.tvInnerHeight
      );
    }
    drawingContext.restore();
    pop();
  }
}
//打印机里的动物
class animalPrint {
  display() {
    push();

    translate(width / 2, height / 2);

    drawingContext.save();

    drawingContext.beginPath();
    drawingContext.roundRect(
      Printer.printerX,
      Printer.printerY,
      Printer.printerWidth,
      Printer.printerHeight,
      40
    );
    drawingContext.clip();
    if (Print.length > 0) {
      image(
        Print[currentImg],
        Printer.printerX + 20,
        Printer.printerY + 20,
        Printer.printerWidth - 40,
        Printer.printerHeight - 40
      );
    }
    drawingContext.restore();
    pop();
  }
}

//信封块
//第一张信封
class envelope1 {
  constructor() {
    this.envelopeX = random(-490,-470);
    this.envelopeY = random(-340,240);
    this.envelopeWidth = 180;
    this.envelopeHeight = 100;
    this.drag = false;
    this.dragX = 0;
    this.dragY = 0;
    this.sealX = this.envelopeX + this.envelopeWidth / 2;
    this.sealY = this.envelopeY + this.envelopeHeight / 2;
  }
  move() {
    let mouseDragX = mouseX - width / 2;
    let mouseDragY = mouseY - height / 2;
    
    if (mouseDragX >= this.envelopeX && mouseDragX <= this.envelopeX + this.envelopeWidth && mouseDragY >= this.envelopeY && mouseDragY <= this.envelopeY + this.envelopeHeight && mouseIsPressed == true && this.drag == false) {
      this.drag = true;
      this.dragX = mouseDragX - this.envelopeX;
      this.dragY = mouseDragY - this.envelopeY;
    }
    if (this.drag == true) {
      this.envelopeX = mouseDragX - this.dragX;
      this.envelopeY = mouseDragY - this.dragY;
      this.sealX = this.envelopeX + this.envelopeWidth / 2;
      this.sealY = this.envelopeY + this.envelopeHeight / 2;
    }
    if (mouseIsPressed == false) {
      this.drag = false;
    }
  }
  display() {
    push();
    translate(width / 2, height / 2);
    
    let distEnvelope = dist(
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2,
      0,0
    );
    if (distEnvelope <= 120 && paperOpen1 == true) {
      let paperWidth = 280; 
      let paperHeight = 360;
      let paperX = this.envelopeX + this.envelopeWidth / 2 - paperWidth / 2;
      let paperY = this.envelopeY + this.envelopeHeight / 2 - paperHeight / 2;
      noStroke();
      fill(255);
      noStroke();
      rect(
        paperX,
        paperY,
        paperWidth,
        paperHeight
      );
      noStroke();
      fill(80);
      textSize(12);
      textAlign(LEFT, TOP);
      text(
        `Imagine yourself lying by the sea, where the waves meet the shore, or resting in a field beneath an endless sky.

      Feel the wind brushing against your skin. Breathe in the scent of grass and earth. Let the world slow down around you.

      Sing a poem in your own language. Let your voice travel with the wind, carrying words that have always belonged to you.

      Now, be still.

      Listen to these words. Let them come and go like the waves. You do not need to understand. Just stay, and listen a little longer.

      Before the wind carries them away. 🍃`,
        paperX + 20,
        paperY + 20,
        240,
        320 
      );
    } else{
    fill(255);
    stroke(180);
    strokeWeight(1);

    rect(
      this.envelopeX,
      this.envelopeY,
      this.envelopeWidth,
      this.envelopeHeight
    );
    line(
      this.envelopeX,
      this.envelopeY,
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2
    );
    line(
      this.envelopeX + this.envelopeWidth,
      this.envelopeY,
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2
    );

    fill(180)
    text( "This is the first letter. Drag it to the center.",
      this.envelopeX + 10,
      this.envelopeY + 60,
      this.envelopeWidth - 10,
      30);

    //红色印章
    if(paperOpen1 == false){
    fill(210, 90, 90);
    noStroke();
    circle(this.sealX, this.sealY, 10);
    }
    }
    pop();
  }
}

class envelope2 {
  constructor() {
    this.envelopeX = random(-490,-470);
    this.envelopeY = random(-340,240);
    this.envelopeWidth = 180;
    this.envelopeHeight = 100;
    this.drag = false;
    this.dragX = 0;
    this.dragY = 0;
    this.sealX = this.envelopeX + this.envelopeWidth / 2;
    this.sealY = this.envelopeY + this.envelopeHeight / 2;
  }
  move() {
    let mouseDragX = mouseX - width / 2;
    let mouseDragY = mouseY - height / 2;

    if (mouseDragX >= this.envelopeX && mouseDragX <= this.envelopeX + this.envelopeWidth && mouseDragY >= this.envelopeY && mouseDragY <= this.envelopeY + this.envelopeHeight && mouseIsPressed == true && this.drag == false) {
      this.drag = true;
      this.dragX = mouseDragX - this.envelopeX;
      this.dragY = mouseDragY - this.envelopeY;
    }
    if (this.drag == true) {
      this.envelopeX = mouseDragX - this.dragX;
      this.envelopeY = mouseDragY - this.dragY;
      this.sealX = this.envelopeX + this.envelopeWidth / 2;
      this.sealY = this.envelopeY + this.envelopeHeight / 2;
    }
    if (mouseIsPressed == false) {
      this.drag = false;
    }
  }
  display() {
    push();
    translate(width / 2, height / 2);
    
    let distEnvelope = dist(
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2,
      0,0
    );
    if (distEnvelope <= 120 && paperOpen2 == true) {
      let paperWidth = 280;
      let paperHeight = 360;
      let paperX = this.envelopeX + this.envelopeWidth / 2 - paperWidth / 2;
      let paperY = this.envelopeY + this.envelopeHeight / 2 - paperHeight / 2;
      noStroke();
      fill(255);
      noStroke();
      rect(
        paperX,
        paperY,
        paperWidth,
        paperHeight
      );
      noStroke();
      fill(80);
      textSize(12);
      textAlign(LEFT, TOP);
      text(
        `Welcome to the Animal Channel. ❤️

        These little lives were shared with me by friends — beloved companions, and creatures from worlds beyond our own.

        We cherish them.  
        We share our lives, our moments, our memories.

        Press the second button to turn through the photographs.  
        Press the third to print one you wish to keep.  
        What happens next is yours to discover.

        This is a little box of memories.  
        Time may take some things away, but never the traces they leave in our hearts.

        Remember me.🎶`,
        paperX + 20,
        paperY + 20,
        240,
        320 
      );
    } else{
    fill(255);
    stroke(180);
    strokeWeight(1);

    rect(
      this.envelopeX,
      this.envelopeY,
      this.envelopeWidth,
      this.envelopeHeight
    );
    line(
      this.envelopeX,
      this.envelopeY,
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2
    );
    line(
      this.envelopeX + this.envelopeWidth,
      this.envelopeY,
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2
    );

    fill(180)
    text( "This is the second letter. Drag it to the center.",
      this.envelopeX + 10,
      this.envelopeY + 60,
      this.envelopeWidth - 10,
      30);
    if(paperOpen2 == false){
    fill(210, 90, 90);
    noStroke();
    circle(this.sealX, this.sealY, 10);
    }
    }
    pop();
  }
}

class envelope3 {
  constructor() {
    this.envelopeX = random(-490,-470);
    this.envelopeY = random(-340,240);
    this.envelopeWidth = 180;
    this.envelopeHeight = 100;
    this.drag = false;
    this.dragX = 0;
    this.dragY = 0;
    this.sealX = this.envelopeX + this.envelopeWidth / 2;
    this.sealY = this.envelopeY + this.envelopeHeight / 2;
  }
  move() {
    let mouseDragX = mouseX - width / 2;
    let mouseDragY = mouseY - height / 2;

    if (mouseDragX >= this.envelopeX && mouseDragX <= this.envelopeX + this.envelopeWidth && mouseDragY >= this.envelopeY && mouseDragY <= this.envelopeY + this.envelopeHeight && mouseIsPressed == true && this.drag == false) {
      this.drag = true;
      this.dragX = mouseDragX - this.envelopeX;
      this.dragY = mouseDragY - this.envelopeY;
    }
    if (this.drag == true) {
      this.envelopeX = mouseDragX - this.dragX;
      this.envelopeY = mouseDragY - this.dragY;
      this.sealX = this.envelopeX + this.envelopeWidth / 2;
      this.sealY = this.envelopeY + this.envelopeHeight / 2;
    }
    if (mouseIsPressed == false) {
      this.drag = false;
    }
  }
  display() {
    push();
    translate(width / 2, height / 2);
    
    let distEnvelope = dist(
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2,
      0,0
    );
    if (distEnvelope <= 120 && paperOpen3 == true) {
      let paperWidth = 320;
      let paperHeight = 400;
      let paperX = this.envelopeX + this.envelopeWidth / 2 - paperWidth / 2;
      let paperY = this.envelopeY + this.envelopeHeight / 2 - paperHeight / 2;
      noStroke();
      fill(255);
      noStroke();
      rect(
        paperX,
        paperY,
        paperWidth,
        paperHeight
      );
      noStroke();
      fill(80);
      textSize(11);
      textAlign(LEFT, TOP);
      text(
        `Hi!
        Thank you for staying until the end. I'm Camille. What's your name? Even though we've never met, perhaps we have, through this little world I've made. 😆

        The first channel holds languages slowly fading from memory. Though no longer spoken by their original speakers, they carry entire cultures, histories, and memories. I believe it matters that we remember they once existed.

        And the second? It is filled with little lives, and the memories we share with them. Did you notice how the printed photographs slowly become blurry? Move your cursor over them, and they will return to clarity. Our little companions may not stay with us forever, but the love and memories we share with them never truly fade.

        Thank you for sharing this little journey through memory with me. I hope your life is filled with memories that, whenever they find their way back to you, bring a smile to your face.

        With love,  
        Camille`,
        paperX + 15,
        paperY + 15,
        280,
        380 
      );
      enveMusicOn = true;
    } else{
    fill(255);
    stroke(180);
    strokeWeight(1);

    rect(
      this.envelopeX,
      this.envelopeY,
      this.envelopeWidth,
      this.envelopeHeight
    );
    line(
      this.envelopeX,
      this.envelopeY,
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2
    );
    line(
      this.envelopeX + this.envelopeWidth,
      this.envelopeY,
      this.envelopeX + this.envelopeWidth / 2,
      this.envelopeY + this.envelopeHeight / 2
    );

    fill(180)
    text( "This is the last letter. Drag it to the center.",
      this.envelopeX + 10,
      this.envelopeY + 60,
      this.envelopeWidth - 10,
      30);
    if(paperOpen3 == false){
    fill(210, 90, 90);
    noStroke();
    circle(this.sealX, this.sealY, 10);

    enveMusicOn = false;
    }
    }

    if(enveMusicOn == true && enveMusic.isPlaying() == false){
      enveMusic.play();
      
      musicOn = false;
      for (let i = 0; i < Music.length; i++) {
        Music[i].stop();
      }
    }
    
    pop();
  }
}

class printer{
  constructor(){
    //大框架
    this.printX = television.tvInnerX + television.tvInnerWidth + 150;
    this.printY = television.tvInnerY + television.tvInnerHeight - 150;
    this.printWidth = 280;
    this.printHeight = 180;
    //打印机出口
    this.printExitX = this.printX + 20;
    this.printExitY = this.printY + 30;
    this.printExitWidth = this.printWidth - 50;
    this.printExitHeight = this.printHeight - 175;
    //打印机按钮
    this.printStartX = this.printX + 250;
    this.printStartY = this.printY + 160;
    this.printStartR = 250;
    this.printStartG = 230;
    this.printStartB = 90;
    this.printStartT = 180;
    //照片比例
    this.originalWidth = Print[printIndex].width;
    this.originalHeight = Print[printIndex].height;
    this.maxPhotoWidth = this.printExitWidth;
    this.scale = this.maxPhotoWidth / this.originalWidth;
    this.photoWidth = this.originalWidth * this.scale;
    this.photoHeight = this.originalHeight * this.scale;
    this.photoX = this.printExitX + (this.printExitWidth - this.photoWidth) / 2;
  }

  move(){
    let mouseDragX = mouseX - width / 2;
    let mouseDragY = mouseY - height / 2;
    //照片拖动
    for (let i = 0; i < printPhotos.length; i++) {
    let p = printPhotos[i];
    let distDrag = dist(
      mouseDragX,
      mouseDragY,
      p.x + p.width / 2,
      p.y + p.height / 2
    );
    if (distDrag <= 50 && mouseIsPressed == true && p.drag == false) {
      p.drag = true;
      p.dragX = mouseDragX - p.x;
      p.dragY = mouseDragY - p.y;
    }
    if (p.drag == true) {
      p.x = mouseDragX - p.dragX;
      p.y = mouseDragY - p.dragY;
    }
    if (mouseIsPressed == false) {
      p.drag = false;
    }
    if(mouseDragX >= p.x && mouseDragX <= p.x + p.width && mouseDragY >= p.y && mouseDragY <= p.y + p.height){
      p.Blur -= 0.08;
      if(p.Blur <= 0){
      p.time = 0;
      p.Blur = 0;
    }
    }
   }
  }
  
  display(){
    push();
    translate(width / 2, height / 2);
    //打印机框架
    noStroke();
    fill(150)
    rect(this.printX, this.printY, this.printWidth, this.printHeight, 40);
    //打印机按钮
    noStroke();
    fill(this.printStartR, this.printStartG, this.printStartB, this.printStartT);
    circle(this.printStartX, this.printStartY, 15);
    //照片比例
    let originalWidth = Print[printIndex].width;
    let originalHeight = Print[printIndex].height;
    let maxPhotoWidth = this.printExitWidth;
    let scale = maxPhotoWidth / originalWidth;
    let photoWidth = originalWidth * scale;
    let photoHeight = originalHeight * scale;
    let photoX = this.printExitX + (this.printExitWidth - photoWidth) / 2;
    //打印
    if(printing == true){
      printMove += 1.5;
      if(printMove >= photoHeight){
        printMove = photoHeight;
        printing = false;
        
        printPhotos.push({
          x: photoX,
          y: this.printExitY - printMove,
          width: photoWidth,
          height: photoHeight,
          index: printIndex,
          drag: false,
          dragX: 0,
          dragY: 0,
          time: 0,
          Blur: 0
        });
        printMove = 0;
      }
    }1
    if(printMove > 0){
      drawingContext.save();
      drawingContext.beginPath();
      drawingContext.roundRect(
        photoX,
        this.printExitY - printMove,
        photoWidth,
        printMove,
      );
      drawingContext.clip();
      if (Print.length > 0) {
        image(
          Print[printIndex],
          photoX,
          this.printExitY - printMove,
          photoWidth,
          photoHeight
        );
      }
      drawingContext.restore();
    }
    //打印机出口
    fill(100)
    rect(this.printExitX, this.printExitY, this.printExitWidth, this.printExitHeight, 40);
    //拖动打印照片
    for (let i = 0; i < printPhotos.length; i++) {
      let p = printPhotos[i];
      //模糊
      p.time += 1;
      if (p.time >= 360 && p.Blur <= 10) {
        p.Blur += 0.01;
      }  
      drawingContext.save();
      drawingContext.filter = "blur(" + p.Blur + "px)";
      image(
        Print[p.index],
        p.x,
        p.y,
        p.width,
        p.height
      );
      drawingContext.restore();
    }
    //按钮颜色
    if(printing == true){
      this.printStartR = 40;
      this.printStartG = 200;
      this.printStartB = 40;
    } else{
      this.printStartR = 250;
      this.printStartG = 230;
      this.printStartB = 90;
    }
    pop();
  }
    
}