var gifts = createSprite(30,230);
var h = createSprite(250,200);
var a = createSprite(50,275);
var l = createSprite(50,275) ;
var w = 0;
var r = 0;
var x = 0;
var launch = 0;
var yipee = 0;
var boo = 0;
var score = 0;
var fire = 0;
function draw() {
  gifts.setAnimation("gifts");
  h.setAnimation("animation_1");
  if(fire === 1){
    h.setAnimation("fire");
  }
  h.scale = 3;
l.setAnimation("animation_2");
a.setAnimation("animation_3");

r = r +1;

if(r > 80){
  r = -80;
}

l.rotation = Math.abs(r);

background("navy");

if(launch === 1){
a.y = a.y + w;
a.x = a.x + x;
w = w + 1 ;
}

fill("white");

rect(0,200,400,200);
if(launch === 0){
if(keyDown("space")){
  launch = 1;
  x = 24*Math.sin(l.rotation*(PI/180));
  w = -24*Math.cos(l.rotation*(PI/180));
}
}
if(265 < a.x && a.x < 325 && a.y < 85 && a.y > 75){
  yipee = 1;
}
if(270 < a.x && a.x < 290 && a.y < 225 && a.y > 175){
  fire = 1;
    launch = 0;
  a.x = 50;
  a.y = 275;
}
if(a.y > 400){
  boo = 1;
}
drawSprites();

if (yipee === 1){
  launch = 0;
  a.x = 50;
  a.y = 275;
  yipee = 0;
  score = score + 1;
}
if (boo === 1){
    launch = 0;
  a.x = 50;
  a.y = 275;
  boo = 0;
}
fill("red");
textSize(35);
text(score,50,50);
}
