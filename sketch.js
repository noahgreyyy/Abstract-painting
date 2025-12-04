let columSize, rowSize, colum1, colum2, colum3, colum4, colum5, colum6, colum7, row1, row2, row3, row4, row5, row6, row7;
let angle1, angle2, angle3, angle4; 


function setup() {
    createCanvas(windowWidth, windowHeight);

angleMode(DEGREES);
    angle1 = 0;
    angle2 = 0;
    angle3 = 0;
    angle4 = 0; 

    columSize = width/8;
    rowSize = height/8;

    colum1 = columSize;
    colum2 = columSize*2;
    colum3 = columSize*3;
    colum4 = columSize*4;
    colum5 = columSize*5;
    colum6 = columSize*6;
    colum7 = columSize*7;

    row1 = rowSize;
    row2 = rowSize*2;
    row3 = rowSize*3;
    row4 = rowSize*4;
    row5 = rowSize*5;
    row6 = rowSize*6;
    row7 = rowSize*7;
    




}

function draw () {
    background(11,60,94);
    
   // stroke(255);

   // line(colum1,0,colum1,height);
  //  line(colum2,0,colum2,height);
    //line(colum3,0,colum3,height);
   // line(colum4,0,colum4,height);
    //line(colum5,0,colum5,height);
    //line(colum6,0,colum6,height);
    //line(colum7,0,colum7,height);

   // line(0,row1,width,row1);
   // line(0,row2,width,row2);
   // line(0,row3,width,row3);
   // line(0,row4,width,row4);
   // line(0,row5,width,row5);
   // line(0,row6,width,row6);
  //  line(0,row7,width,row7);

    noStroke();
    fill(94,13,11);
    triangle(0,0,0,height,width,height);
    fill(114,168,128);
    triangle(colum3,row3,width,row3,width,height);

    fill(158,30,12);
    rect(0,row6,columSize*5,rowSize*2);
    fill(18,88,158);
    rect(0,row3,columSize*3,rowSize*3);

    push();
    translate(colum4, row3+rowSize/2);
    fill(224,95,39);
    rectMode(CENTER);
    rotate(angle1);
    rect(0,0,columSize*3,rowSize*4);
    pop();

push();
translate(colum4, row5);
rectMode(CENTER);
fill(224,95,39);
rotate(angle2);
rect(0,0,columSize*2,rowSize*3);
pop(); 

push();
stroke(0);
strokeWeight(4);

let circSize = rowSize*1.8;
translate(colum7,row1);
circle(0,0,circSize);
line(0,0,circSize/2,0);
pop();

angle1 += 1;
angle2 -= 0.5;
angle3 += 40;

 

}