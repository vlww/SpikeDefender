

var p5Inst = new p5(null, 'sketch');

window.preload = function () {
  initMobileControls(p5Inst);

  p5Inst._predefinedSpriteAnimations = {};
  p5Inst._pauseSpriteAnimationsByDefault = false;
  var animationListJSON = {"orderedKeys":["7342b755-05ba-45e2-86a4-aef5dc7a9db6","f47c05c2-50f9-4515-a417-61b15fa1e645","15a3cd99-2bf6-404a-bb0c-16c2efd108b6","093191dc-2347-4dca-8f69-2d41276ecf86","73a58063-4680-490c-8240-6e43ef644b52","efee0410-3e02-4d89-85ac-6ad56ae420d9","523c4040-dc4c-42ca-a77b-92db84d0c03c","51d584d0-de5f-4f66-bd81-8b7221d4eb60","78b26599-dc02-44a9-84c0-96905cd8936d","0ea2d74e-ddfd-444c-9adf-c2cb940c40f3","9a0669fc-8e57-44fe-bab9-2ce1d92e9516","beb45463-0512-4da1-8742-7ba2c0c9b8e5","5d106ca2-1677-4987-aadc-fc50c6cffd15","905a0b7c-c181-4656-a97c-38b7e4c9a9c0","55367992-6a93-4246-8ce1-1d307216ba52","9eac5a8e-cf3a-44e0-832d-e8baba151d0e","093b118d-9e9c-4ceb-9561-f799ec4f4036","8183f6e9-a13d-4061-a234-686878f01c6c","faa80f9d-31cb-4fb8-ba21-a2598340f96a","3b1f7167-e8a2-4ff0-8679-0a8979c84b41","d6459bcc-af42-4df3-8097-cd9bf6df7881","9955315c-cc66-4908-a0ba-d32be2501161","9b9d9b66-910c-4203-a4c7-89f95af87f08","759773fb-feec-4d08-b963-c32da0dfbb37","5a39b46b-6d0c-4695-a8b2-18c22e8cfd61","5508a6f1-0438-494a-ae07-287e50cbc802"],"propsByKey":{"7342b755-05ba-45e2-86a4-aef5dc7a9db6":{"name":"tank","sourceUrl":null,"frameSize":{"x":458,"y":260},"frameCount":1,"looping":true,"frameDelay":12,"version":"lIwKa9.VBDME6wBqHwvetSyseBhywhg6","loadedFromSource":true,"saved":true,"sourceSize":{"x":458,"y":260},"rootRelativePath":"assets/7342b755-05ba-45e2-86a4-aef5dc7a9db6.png"},"f47c05c2-50f9-4515-a417-61b15fa1e645":{"name":"streamliner","sourceUrl":null,"frameSize":{"x":608,"y":260},"frameCount":1,"looping":true,"frameDelay":12,"version":"TTdBp4oe68rixWvTyP49EOjF7st83qi2","loadedFromSource":true,"saved":true,"sourceSize":{"x":608,"y":260},"rootRelativePath":"assets/f47c05c2-50f9-4515-a417-61b15fa1e645.png"},"15a3cd99-2bf6-404a-bb0c-16c2efd108b6":{"name":"minigun","sourceUrl":null,"frameSize":{"x":533,"y":260},"frameCount":1,"looping":true,"frameDelay":12,"version":"4FphpsWe9C_H8gbjLfgmVFcbF6TwFmlr","loadedFromSource":true,"saved":true,"sourceSize":{"x":533,"y":260},"rootRelativePath":"assets/15a3cd99-2bf6-404a-bb0c-16c2efd108b6.png"},"093191dc-2347-4dca-8f69-2d41276ecf86":{"name":"background","sourceUrl":null,"frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":12,"version":"_sul04ZYLKw_Ey4Wh0fgIz6DXPUoA1Jf","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/093191dc-2347-4dca-8f69-2d41276ecf86.png"},"73a58063-4680-490c-8240-6e43ef644b52":{"name":"backgroundinv","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/73a58063-4680-490c-8240-6e43ef644b52.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"ac2hUABhEeJRi_pcbgIQGU2UUUQzqnvO","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/73a58063-4680-490c-8240-6e43ef644b52.png"},"efee0410-3e02-4d89-85ac-6ad56ae420d9":{"name":"bullet","sourceUrl":null,"frameSize":{"x":80,"y":80},"frameCount":1,"looping":true,"frameDelay":12,"version":"6E.CD_p73WZBNDiGsE4JB8yC2ae_0U1k","loadedFromSource":true,"saved":true,"sourceSize":{"x":80,"y":80},"rootRelativePath":"assets/efee0410-3e02-4d89-85ac-6ad56ae420d9.png"},"523c4040-dc4c-42ca-a77b-92db84d0c03c":{"name":"spike","sourceUrl":null,"frameSize":{"x":640,"y":640},"frameCount":1,"looping":true,"frameDelay":12,"version":"El2BImQuUwl73jLZU8Rc38dHqIKvQsOr","loadedFromSource":true,"saved":true,"sourceSize":{"x":640,"y":640},"rootRelativePath":"assets/523c4040-dc4c-42ca-a77b-92db84d0c03c.png"},"51d584d0-de5f-4f66-bd81-8b7221d4eb60":{"name":"spikedamaged","sourceUrl":null,"frameSize":{"x":640,"y":640},"frameCount":1,"looping":true,"frameDelay":12,"version":"RvCUsdBf8TN8tD3j6K2jDY08H4.yoisu","loadedFromSource":true,"saved":true,"sourceSize":{"x":640,"y":640},"rootRelativePath":"assets/51d584d0-de5f-4f66-bd81-8b7221d4eb60.png"},"78b26599-dc02-44a9-84c0-96905cd8936d":{"name":"tankdamaged","sourceUrl":null,"frameSize":{"x":458,"y":260},"frameCount":1,"looping":true,"frameDelay":12,"version":"MiCTLI26FzojyMacNQ2te8Fug_bW6.rN","loadedFromSource":true,"saved":true,"sourceSize":{"x":458,"y":260},"rootRelativePath":"assets/78b26599-dc02-44a9-84c0-96905cd8936d.png"},"0ea2d74e-ddfd-444c-9adf-c2cb940c40f3":{"name":"healthbar","sourceUrl":null,"frameSize":{"x":260,"y":30},"frameCount":1,"looping":true,"frameDelay":12,"version":"MIPlJ.rI6DUG3y.r1sOqNcJl3Lkk8SJ.","loadedFromSource":true,"saved":true,"sourceSize":{"x":260,"y":30},"rootRelativePath":"assets/0ea2d74e-ddfd-444c-9adf-c2cb940c40f3.png"},"9a0669fc-8e57-44fe-bab9-2ce1d92e9516":{"name":"health","sourceUrl":null,"frameSize":{"x":260,"y":30},"frameCount":1,"looping":true,"frameDelay":12,"version":".IV2kj2Hdh1_V_gRrOLrQw1C2.IKiWlM","loadedFromSource":true,"saved":true,"sourceSize":{"x":260,"y":30},"rootRelativePath":"assets/9a0669fc-8e57-44fe-bab9-2ce1d92e9516.png"},"beb45463-0512-4da1-8742-7ba2c0c9b8e5":{"name":"scoreboard","sourceUrl":null,"frameSize":{"x":650,"y":110},"frameCount":1,"looping":true,"frameDelay":12,"version":"O3stI9SS5fdYjGmy8WqRhCL0Ys3xMK2d","loadedFromSource":true,"saved":true,"sourceSize":{"x":650,"y":110},"rootRelativePath":"assets/beb45463-0512-4da1-8742-7ba2c0c9b8e5.png"},"5d106ca2-1677-4987-aadc-fc50c6cffd15":{"name":"scoreline","sourceUrl":null,"frameSize":{"x":650,"y":110},"frameCount":1,"looping":true,"frameDelay":12,"version":"bhruwdwDlgwtuWQqBv0hn3diN49VuYkp","loadedFromSource":true,"saved":true,"sourceSize":{"x":650,"y":110},"rootRelativePath":"assets/5d106ca2-1677-4987-aadc-fc50c6cffd15.png"},"905a0b7c-c181-4656-a97c-38b7e4c9a9c0":{"name":"scoreoutline","sourceUrl":null,"frameSize":{"x":660,"y":120},"frameCount":1,"looping":true,"frameDelay":12,"version":"ay1SRCxJnDu_D369R2MFaPq4k22jb.re","loadedFromSource":true,"saved":true,"sourceSize":{"x":660,"y":120},"rootRelativePath":"assets/905a0b7c-c181-4656-a97c-38b7e4c9a9c0.png"},"55367992-6a93-4246-8ce1-1d307216ba52":{"name":"backgroundred","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/55367992-6a93-4246-8ce1-1d307216ba52.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"_99lzVlhd7a5acMvmpuc0FyIbT8CfWw1","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/55367992-6a93-4246-8ce1-1d307216ba52.png"},"9eac5a8e-cf3a-44e0-832d-e8baba151d0e":{"name":"backgroundorange","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/9eac5a8e-cf3a-44e0-832d-e8baba151d0e.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"1.UESPU1dvgnedJuW6IKbxJNfAe0OBTk","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/9eac5a8e-cf3a-44e0-832d-e8baba151d0e.png"},"093b118d-9e9c-4ceb-9561-f799ec4f4036":{"name":"backgroundyellow","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/093b118d-9e9c-4ceb-9561-f799ec4f4036.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"jU5lFTokPTbzLgwvuQtPOOJSwEEP77yU","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/093b118d-9e9c-4ceb-9561-f799ec4f4036.png"},"8183f6e9-a13d-4061-a234-686878f01c6c":{"name":"backgroundgreen","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/8183f6e9-a13d-4061-a234-686878f01c6c.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"4aQdxmFBaTANzr3Vry5RFjD95wmNaqI0","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/8183f6e9-a13d-4061-a234-686878f01c6c.png"},"faa80f9d-31cb-4fb8-ba21-a2598340f96a":{"name":"backgroundlime","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/faa80f9d-31cb-4fb8-ba21-a2598340f96a.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"M6nTf2MLxMdEBuMdlArTtaHOGlmGTnL.","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/faa80f9d-31cb-4fb8-ba21-a2598340f96a.png"},"3b1f7167-e8a2-4ff0-8679-0a8979c84b41":{"name":"backgroundcyan","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/3b1f7167-e8a2-4ff0-8679-0a8979c84b41.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"FfONsF3SP1GdmbdvH2VcDCKiCqjttRv2","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/3b1f7167-e8a2-4ff0-8679-0a8979c84b41.png"},"d6459bcc-af42-4df3-8097-cd9bf6df7881":{"name":"backgroundblue","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/d6459bcc-af42-4df3-8097-cd9bf6df7881.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"q0hHwg1ofJa6sW5PSszB88x_gh.xKbhz","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/d6459bcc-af42-4df3-8097-cd9bf6df7881.png"},"9955315c-cc66-4908-a0ba-d32be2501161":{"name":"backgroundpurple","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/9955315c-cc66-4908-a0ba-d32be2501161.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"8YmRq1WSxheMxltH7VKTZY.yz_kV7Nn2","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/9955315c-cc66-4908-a0ba-d32be2501161.png"},"9b9d9b66-910c-4203-a4c7-89f95af87f08":{"name":"backgroundpink","sourceUrl":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/9b9d9b66-910c-4203-a4c7-89f95af87f08.png","frameSize":{"x":828,"y":828},"frameCount":1,"looping":true,"frameDelay":4,"version":"e7DNiUgkhE1kwQH73nD4wbYQkUbJti9_","loadedFromSource":true,"saved":true,"sourceSize":{"x":828,"y":828},"rootRelativePath":"assets/v3/animations/39jONw-8tWTqVKre6G89VOo9-T-joSgBCpFmlO3CT3o/9b9d9b66-910c-4203-a4c7-89f95af87f08.png"},"759773fb-feec-4d08-b963-c32da0dfbb37":{"name":"startscreen","sourceUrl":null,"frameSize":{"x":400,"y":500},"frameCount":1,"looping":true,"frameDelay":12,"version":"KshvqDxkQtDVC5WUat97rhxmFQPguK77","loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":500},"rootRelativePath":"assets/759773fb-feec-4d08-b963-c32da0dfbb37.png"},"5a39b46b-6d0c-4695-a8b2-18c22e8cfd61":{"name":"minigundamaged","sourceUrl":null,"frameSize":{"x":533,"y":260},"frameCount":1,"looping":true,"frameDelay":12,"version":"Bxw65JIfmpzPzZIV40HDJzyB8Wo1mXiH","loadedFromSource":true,"saved":true,"sourceSize":{"x":533,"y":260},"rootRelativePath":"assets/5a39b46b-6d0c-4695-a8b2-18c22e8cfd61.png"},"5508a6f1-0438-494a-ae07-287e50cbc802":{"name":"streamlinerdamaged","sourceUrl":null,"frameSize":{"x":608,"y":260},"frameCount":1,"looping":true,"frameDelay":12,"version":"LC6n.1Ie_v7bPP8H7SMeN0wVZLR9fhO7","loadedFromSource":true,"saved":true,"sourceSize":{"x":608,"y":260},"rootRelativePath":"assets/5508a6f1-0438-494a-ae07-287e50cbc802.png"}}};
  var orderedKeys = animationListJSON.orderedKeys;
  var allAnimationsSingleFrame = false;
  orderedKeys.forEach(function (key) {
    var props = animationListJSON.propsByKey[key];
    var frameCount = allAnimationsSingleFrame ? 1 : props.frameCount;
    var image = loadImage(props.rootRelativePath, function () {
      var spriteSheet = loadSpriteSheet(
          image,
          props.frameSize.x,
          props.frameSize.y,
          frameCount
      );
      p5Inst._predefinedSpriteAnimations[props.name] = loadAnimation(spriteSheet);
      p5Inst._predefinedSpriteAnimations[props.name].looping = props.looping;
      p5Inst._predefinedSpriteAnimations[props.name].frameDelay = props.frameDelay;
    });
  });

  function wrappedExportedCode(stage) {
    if (stage === 'preload') {
      if (setup !== window.setup) {
        window.setup = setup;
      } else {
        return;
      }
    }
// -----

//start game
var start = false;
//create backgrounds
var back = createSprite(200, 200);
back.setAnimation("background");
back.visible = true;
var backred = createSprite(200, 200);
backred.setAnimation("backgroundred");
backred.visible = false;
var backorange = createSprite(200, 200);
backorange.setAnimation("backgroundorange");
backorange.visible = false;
var backyellow = createSprite(200, 200);
backyellow.setAnimation("backgroundyellow");
backyellow.visible = false;
var backlime = createSprite(200, 200);
backlime.setAnimation("backgroundlime");
backlime.visible = false;
var backgreen = createSprite(200, 200);
backgreen.setAnimation("backgroundgreen");
backgreen.visible = false;
var backcyan = createSprite(200, 200);
backcyan.setAnimation("backgroundcyan");
backcyan.visible = false;
var backblue = createSprite(200, 200);
backblue.setAnimation("backgroundblue");
backblue.visible = false;
var backpurple = createSprite(200, 200);
backpurple.setAnimation("backgroundpurple");
backpurple.visible = false;
var backpink = createSprite(200, 200);
backpink.setAnimation("backgroundpink");
backpink.visible = false;
var backinv = createSprite(200, 200);
backinv.setAnimation("backgroundinv");
backinv.visible = false;
//create sprites
var bullet = [];
var j = 0;
for (var i = 0; i < 21; i++) {
  bullet[i] = createSprite(10000, 200);
  bullet[i].setAnimation("bullet");
  bullet[i].scale = 0.21;
  bullet[i].setCollider("circle", 0, 0, 40);
}
var enemy1 = createSprite(450, 200);
enemy1.setAnimation("spike");
enemy1.scale = 0.115;
enemy1.setCollider("circle", 0, 0, 220);
var enemy2 = createSprite(randomNumber(0, 100) || randomNumber(300, 400), 0);
enemy2.setAnimation("spike");
enemy2.scale = 0.115;
enemy2.setCollider("circle", 0, 0, 220);
enemy2.velocityY = 2;
var enemy3 = createSprite(0, randomNumber(0, 100) || randomNumber(300, 400));
enemy3.setAnimation("spike");
enemy3.scale = 0.115;
enemy3.setCollider("circle", 0, 0, 220);
enemy3.velocityX = 2;
var tank = createSprite(200, 200);
tank.setAnimation("tank");
tank.scale = 0.2;
tank.setCollider("circle", 0, 0, 128);
//create health bars
var tankBar = createSprite(tank.x, tank.y + 36);
tankBar.setAnimation("healthbar");
tankBar.scale = 0.21;
var enemy1Bar = createSprite(enemy1.x, enemy1.y + 36);
enemy1Bar.setAnimation("healthbar");
enemy1Bar.scale = 0.21;
var enemy2Bar = createSprite(enemy2.x, enemy2.y + 36);
enemy2Bar.setAnimation("healthbar");
enemy2Bar.scale = 0.21;
var enemy3Bar = createSprite(enemy3.x, enemy3.y + 36);
enemy3Bar.setAnimation("healthbar");
enemy3Bar.scale = 0.21;
var tankHealth = createSprite(tank.x, tank.y + 36);
tankHealth.setAnimation("health");
tankHealth.scale = 0.21;
var enemy1Health = createSprite(enemy1.x, enemy1.y + 36);
enemy1Health.setAnimation("health");
enemy1Health.scale = 0.21;
var enemy2Health = createSprite(enemy2.x, enemy2.y + 36);
enemy2Health.setAnimation("health");
enemy2Health.scale = 0.21;
var enemy3Health = createSprite(enemy3.x, enemy3.y + 36);
enemy3Health.setAnimation("health");
enemy3Health.scale = 0.21;
var scoreboard = createSprite(310,20);
scoreboard.setAnimation("scoreboard");
scoreboard.scale = 0.25;
var scoreline = createSprite(310,20);
scoreline.setAnimation("scoreline");
scoreline.scale = 0.25;
var scoreboard = createSprite(310,20);
scoreboard.setAnimation("scoreboard");
scoreboard.scale = 0.25;
var scoreoutline = createSprite(310,20);
scoreoutline.setAnimation("scoreoutline");
scoreoutline.scale = 0.25;
var startscreen = createSprite(200,210);
startscreen.setAnimation("startscreen");
startscreen.visible = true;
createEdgeSprites();
//non-sprite variables
var score = 0;
var timer = 0;
var reload = 8;
var randomRespawn = randomNumber(1,4);
//sprite variables
var tankHP = 100;
var enemy1HP = 100;
var enemy2HP = 100;
var enemy3HP = 100;
//draw loop
function draw() {
  startGame();
  if (start == true) {
    setBackground();
    playerControls();
    reloadRate();
    shootBullets();
    enemyMovement();
    enemyCollision();
    bulletCollision();
    bulletCooldown();
    playerCollision();
    wallCollision();
    resetEnemies();
    healthRegen();
    maxHealth();
    drawSprites();
    showScore();
    scoreBar();
    healthBar();
    gameOver();
  } else {
    howToPlay();
  }
}
//start screen
function startGame() {
  if (keyDown("space")) {
    start = true;
  }
}
function howToPlay() {
  drawSprites();
  stroke("black");
  strokeWeight(4);
  fill("white");
  textSize(36);
  text("Diep.io Spike Defender", 15, 40);
  strokeWeight(3);
  line(15, 52, 385, 52);
  stroke("#1188a9");
  fill("#1bb5df");
  textSize(22);
  text("PLAYER", 10, 82);
  stroke("#b1373c");
  fill("#f14e54");
  text("ENEMY", 298, 80);
  stroke("black");
  strokeWeight(3);
  fill("white");
  textSize(18);
  text("Dodge the enemies and shoot to destroy them!", 15, 200);
  text("Get enough score to upgrade to better tanks!", 20, 225);
  line(15, 235, 385, 235);
  strokeWeight(4);
  textSize(28);
  text("Controls:", 144, 268);
  strokeWeight(3);
  textSize(18);
  text("WASD or arrow keys to move", 79, 290);
  text("Move cursor to aim", 124, 315);
  text("Click to shoot", 146, 340);
  line(15, 348, 385, 348);
  textSize(28);
  strokeWeight(4);
  text("PRESS SPACE TO START", 31, 380);
}
//set background
function setBackground() {
  startscreen.visible = false;
  if (score < 10) {
    back.visible = true;
  }
  if (score >= 10 && score < 20) {
    back.visible = false;
    backred.visible = true;
  }
  if (score >= 20 && score < 30) {
    backred.visible = false;
    backorange.visible = true;
  }
  if (score >= 30 && score < 40) {
    backorange.visible = false;
    backyellow.visible = true;
  }
  if (score >= 40 && score < 50) {
    backyellow.visible = false;
    backlime.visible = true;
  }
  if (score >= 50 && score < 60) {
    backlime.visible = false;
    backgreen.visible = true;
  }
  if (score >= 60 && score < 70) {
    backgreen.visible = false;
    backcyan.visible = true;
  }
  if (score >= 70 && score < 80) {
    backcyan.visible = false;
    backblue.visible = true;
  }
  if (score >= 80 && score < 90) {
    backblue.visible = false;
    backpurple.visible = true;
  }
  if (score >= 90 && score < 100) {
    backpurple.visible = false;
    backpink.visible = true;
  }
  if (score >= 100) {
    backpink.visible = false;
    backinv.visible = true;
  }
}
//user input
function playerControls() {
  tank.pointTo(World.mouseX, World.mouseY);
  if (keyDown("w") || keyDown("up")) {
    tank.y = tank.y - 3;
  }
  if (keyDown("a") || keyDown("left")) {
    tank.x = tank.x - 3;
  }
  if (keyDown("s") || keyDown("down")) {
    tank.y = tank.y + 3;
  }
  if (keyDown("d") || keyDown("right")) {
    tank.x = tank.x + 3;
  }
}
function reloadRate() {
  if (score >= 100) {
    reload = 4;
  } else if (score >= 50) {
    reload = 6;
  } else {
    reload = 8;
  }
}
function shootBullets() {
  if (mouseDown("leftButton") && timer >= reload) {
    var angleX = World.mouseX - tank.x;
		var angleY = World.mouseY - tank.y;
		var angleLength = Math.sqrt(angleX * angleX + angleY * angleY);
		angleX = angleX / angleLength;
		angleY = angleY / angleLength;
		bullet[j].x = tank.x;
	  bullet[j].y = tank.y;
	  bullet[j].visible = true;
		bullet[j].velocityX = angleX * 10;
		bullet[j].velocityY = angleY * 10;
		tank.x = tank.x - angleX * 3;
		tank.y = tank.y - angleY * 3;
		timer = 0;
    j = j + 1;
    if (j > 20) {
      j = 0;
    }
  }
}
function bulletCooldown() {
  timer = timer + 1;
}
//enemy controls
function enemyMovement() {
  enemy1.rotationSpeed = 7;
  enemy2.rotationSpeed = 7;
  enemy3.rotationSpeed = 7;
  enemy1Follow();
  enemy2Movement();
  enemy3Movement();
}
function resetEnemies() {
  if (enemy1.x > 500 || enemy1.x < -100 || enemy1.y > 500 || enemy1.y < -100) {
    resetEnemy1();
  }
  if (enemy2.x > 425 || enemy2.x < -25 || enemy2.y > 425 || enemy2.y < -25) {
    resetEnemy2();
  }
  if (enemy3.x > 425 || enemy3.x < -25 || enemy3.y > 425 || enemy3.y < -25) {
    resetEnemy3();
  }
  if (enemy1HP <= 0) {
    resetEnemy1();
    enemy1HP = 100;
    score = score + 1;
  }
  if (enemy2HP <= 0) {
    resetEnemy2();
    enemy2HP = 100;
    score = score + 1;
  }
  if (enemy3HP <= 0) {
    resetEnemy3();
    enemy3HP = 100;
    score = score + 1;
  }
} 
function resetEnemy1() {
  randomRespawn = randomNumber(1,4);
  if (randomRespawn == 1) {
    enemy1.x = randomNumber(425, 500);
    enemy1.y = randomNumber(0, 400);
  }
  if (randomRespawn == 2) {
    enemy1.x = randomNumber(-100, 25);
    enemy1.y = randomNumber(0, 400);
  }
  if (randomRespawn == 3) {
    enemy1.x = randomNumber(0, 400);
    enemy1.y = randomNumber(425, 500);
  }
  if (randomRespawn == 4) {
    enemy1.x = randomNumber(0, 400);
    enemy1.y = randomNumber(-100, 25);
  }
  enemy1.velocityX = 0;
  enemy1.velocityY = 0;
}
function resetEnemy2() {
  enemy2.x = randomNumber(0, 400);
  enemy2.y = 0;
  enemy2.velocityY = 2;
}
function resetEnemy3() {
  enemy3.x = 0;
  enemy3.y = randomNumber(0, 400);
  enemy3.velocityX = 2;
}
function enemy1Follow() {
  if (enemy1.x > tank.x + 2) {
    enemy1.x = enemy1.x - (1 + (score/50));
  }
  if (enemy1.x < tank.x - 2) {
    enemy1.x = enemy1.x + (1 + (score/50));
  }
  if (enemy1.x < tank.x + 2 && enemy1.x > tank.x - 2) {
    enemy1.velocityX = 0;
  }
  if (enemy1.y > tank.y + 2) {
    enemy1.y = enemy1.y - (1 + (score/50));
  }
  if (enemy1.y < tank.y - 2) {
    enemy1.y = enemy1.y + (1 + (score/50));
  }
  if (enemy1.y < tank.y + 2 && enemy1.y > tank.y - 2) {
    enemy1.velocityY = 0;
  }
}
function enemy2Movement() {
  //complex movement: acceleration
  enemy2.velocityX = 0;
  if (enemy2.y < 200) {
    enemy2.velocityY = enemy2.velocityY + 0.1;
  }
  //complex movement: deceleration
  if (enemy2.y > 200) {
    enemy2.velocityY = enemy2.velocityY - 0.1;
  }
}
function enemy3Movement() {
  enemy3.velocityY = 0;
  if (enemy3.x < 200) {
    enemy3.velocityX = enemy3.velocityX + 0.1;
  } 
  //complex movement: slow down and reverse
  if (enemy3.x > 200) {
    enemy3.velocityX = enemy3.velocityX - 0.1;
  }
}
//all sprite interactions (including collision)
function enemyCollision() {
  enemy1.collide(enemy2);
  enemy2.collide(enemy3);
  enemy3.collide(enemy1);
}
//collision
function bulletCollision() {
  for (var k = 0; k < 21; k++) {
    if (enemy1.isTouching(bullet[k])) {
      bullet[k].x = 10000;
      enemy1.setAnimation("spikedamaged");
      enemy1HP = enemy1HP - 9;
      setTimeout(revertAnimation1, 200);
    }
  } 
  for (var l = 0; l < 21; l++) {
    if (enemy2.isTouching(bullet[l])) {
      bullet[l].x = 10000;
      enemy2.setAnimation("spikedamaged");
      enemy2HP = enemy2HP - 9;
      setTimeout(revertAnimation2, 200);
    }
  }
  for (var m = 0; m < 21; m++) {
    if (enemy3.isTouching(bullet[m])) {
      bullet[m].x = 10000;
      enemy3.setAnimation("spikedamaged");
      enemy3HP = enemy3HP - 9;
      setTimeout(revertAnimation3, 200);
    }
  }
}
function playerCollision() {
  if (tank.isTouching(enemy1)) {
    if (score >= 100) {
      tank.setAnimation("streamlinerdamaged");
    } else if (score >= 50) {
      tank.setAnimation("minigundamaged");
    } else {
      tank.setAnimation("tankdamaged");
    }
    tankHP = tankHP - 2;
    enemy1HP = enemy1HP - 0.5;
  } else if (tank.isTouching(enemy2)) {
    if (score >= 100) {
      tank.setAnimation("streamlinerdamaged");
    } else if (score >= 50) {
      tank.setAnimation("minigundamaged");
    } else {
      tank.setAnimation("tankdamaged");
    }
    tankHP = tankHP - 2;
    enemy1HP = enemy1HP - 0.5;
  } else if (tank.isTouching(enemy3)) {
    if (score >= 100) {
      tank.setAnimation("streamlinerdamaged");
    } else if (score >= 50) {
      tank.setAnimation("minigundamaged");
    } else {
      tank.setAnimation("tankdamaged");
    }
    tankHP = tankHP - 2;
    enemy1HP = enemy1HP - 0.5;
  } else if (score >= 100) {
    tank.setAnimation("streamliner");
  } else if (score >= 50) {
    tank.setAnimation("minigun");
  } else {
    tank.setAnimation("tank");
  }
}
function wallCollision() {
  edges.displace(tank);
}
//damage animation
function revertAnimation1() {
  enemy1.setAnimation("spike");
}
function revertAnimation2() {
  enemy2.setAnimation("spike");
}
function revertAnimation3() {
  enemy3.setAnimation("spike");
}
//health stats
function healthRegen() {
  tankHP = tankHP + 0.066;
  enemy1HP = enemy1HP + 0.033;
  enemy2HP = enemy2HP + 0.033;
  enemy3HP = enemy3HP + 0.033;
}
function maxHealth() {
  if (tankHP > 100) {
    tankHP = 100;
  }
  if (enemy1HP > 100) {
    enemy1HP = 100;
  }
  if (enemy2HP > 100) {
    enemy2HP = 100;
  }
  if (enemy3HP > 100) {
    enemy3HP = 100;
  }
}
//display score
function showScore() {
  if (tankHP > 0) {
    stroke("black");
    strokeWeight(2.5);
    fill("white");
    textSize(18);
    text("Score: " + score, 275, 25);
  } 
  if (tankHP <= 0){
    stroke("lightgray");
    fill("lightgray");
    text("Score: " + score, 275, 25);
  }
}
function scoreBar() {
  if (score < 50) {
    scoreboard.width = score * 13;
    scoreboard.x = 230 + score/0.62;
  }
  if (score >= 50 && score < 100) {
    scoreboard.width = (score - 50) * 13;
    scoreboard.x = 230 + (score - 50)/0.62;
  }
  if (score >= 100) {
    scoreboard.width = 650;
    scoreboard.x = 310;
  }
}
//health bars
function healthBar() {
  tankBar.x = tank.x;
  tankBar.y = tank.y + 36;
  tankHealth.width = tankHP * 2.6;
  tankHealth.x = tankBar.x - ((100 - (tankHP))/3.64);
  tankHealth.y = tank.y + 36;
  enemy1Bar.x = enemy1.x;
  enemy1Bar.y = enemy1.y + 36;
  enemy1Health.width = enemy1HP * 2.6;
  enemy1Health.x = enemy1Bar.x - ((100 - (enemy1HP))/3.64);
  enemy1Health.y = enemy1.y + 36;
  enemy2Bar.x = enemy2.x;
  enemy2Bar.y = enemy2.y + 36;
  enemy2Health.width = enemy2HP * 2.6;
  enemy2Health.x = enemy2Bar.x - ((100 - (enemy2HP))/3.64);
  enemy2Health.y = enemy2.y + 36;
  enemy3Bar.x = enemy3.x;
  enemy3Bar.y = enemy3.y + 36;
  enemy3Health.width = enemy3HP * 2.6;
  enemy3Health.x = enemy3Bar.x - ((100 - (enemy3HP))/3.64);
  enemy3Health.y = enemy3.y + 36;
}
//end game
function gameOver() {
  if (tankHP <= 0) {
    tankHP = -100;
    back.destroy();
    backinv.destroy();
    tank.destroy();
    enemy1.destroy();
    enemy2.destroy();
    enemy3.destroy();
    for (var n = 0; n < 21; n++) {
      bullet[n].destroy();
    } 
    tankBar.destroy();
    enemy1Bar.destroy();
    enemy2Bar.destroy();
    enemy3Bar.destroy();
    tankHealth.destroy();
    enemy1Health.destroy();
    enemy2Health.destroy();
    enemy3Health.destroy();
    scoreboard.destroy();
    background("lightgray");
    stroke("black");
    strokeWeight(7);
    fill("white");
    textSize(64);
    text("You died!", 75, 200);
    strokeWeight(5);
    textSize(36);
    text("Score: " + score, 135, 250);
    if (score >= 100) {
      strokeWeight(3);
      textSize(18);
      text("Congrats! You're a master spike defender!", 40, 280);
    } else {
      strokeWeight(3);
      textSize(18);
      text("Reload the page to try again", 87, 280);
    }
  }
}
// -----
    try { window.draw = draw; } catch (e) {}
    switch (stage) {
      case 'preload':
        if (preload !== window.preload) { preload(); }
        break;
      case 'setup':
        if (setup !== window.setup) { setup(); }
        break;
    }
  }
  window.wrappedExportedCode = wrappedExportedCode;
  wrappedExportedCode('preload');
};

window.setup = function () {
  window.wrappedExportedCode('setup');
};
