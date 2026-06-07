function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(230, 245, 255);

  fill(60, 100, 60);
  noStroke();
  rect(150, 300, 300, 150, 80, 80, 0, 0);

  stroke(40, 80, 40);
  strokeWeight(3);
  for (let x = 180; x <= 420; x += 30) {
    line(x, 310, x, 400);
  }

  noStroke();
  fill(255, 210, 190);
  rect(275, 260, 50, 50);
  
  arc(300, 300, 100, 40, 0, PI);

  noStroke();
  fill(255, 210, 190);
  ellipse(300, 180, 180, 220);

  fill(255, 210, 190);
  noStroke();
  ellipse(210, 190, 20, 30);
  ellipse(390, 190, 20, 30);

  fill(30);
  noStroke();
  arc(300, 170, 195, 200, PI, TWO_PI);
  rect(203, 130, 194, 50, 30, 30, 15, 15);

  fill(255, 210, 190);
  noStroke();
  for (let x = 240; x <= 360; x += 60) {
    let yBase = 180;
    triangle(x, yBase, x + 10, yBase, x + 5, yBase - 35);
  }

  fill(255);
  noStroke();
  ellipse(260, 190, 35, 20);
  ellipse(340, 190, 35, 20);

  fill(0);
  ellipse(260, 190, 12, 12);
  ellipse(340, 190, 12, 12);

  fill(255);
  ellipse(263, 187, 4, 4);
  ellipse(343, 187, 4, 4);

  stroke(0);
  strokeWeight(5);
  noFill();
  arc(260, 172, 35, 12, PI, TWO_PI);
  arc(340, 172, 35, 12, PI, TWO_PI);

  stroke(50);
  strokeWeight(3);
  noFill();
  ellipse(260, 190, 70, 70);
  ellipse(340, 190, 70, 70);
  line(295, 190, 305, 190);

  stroke(150, 100, 80);
  strokeWeight(2);
  line(297, 200, 300, 225);
  line(303, 200, 300, 225);

  fill(230, 130, 130);
  noStroke();
  // 입술 너비를 65 -> 75로 넓히고 높이를 조절해 미소 짓는 입매로 수정
  arc(300, 242, 75, 12, PI, TWO_PI); 
  arc(300, 242, 75, 22, 0, PI);
}