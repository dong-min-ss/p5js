let bgMode = 0; 

function setup() {
  createCanvas(600, 400);
}

function draw() {
  // 배경색 테마 설정
  if (bgMode === 0) background(230, 245, 255);
  else if (bgMode === 1) background(255, 240, 230);
  else background(220, 255, 220);

  // 숨쉬는 동작 효과
  let breathe = sin(frameCount * 0.05) * 3;

  // 상반신 및 니트 질감
  fill(60, 100, 60);
  noStroke();
  rect(150, 300 + breathe, 300, 150, 80, 80, 0, 0);
  stroke(40, 80, 40);
  strokeWeight(3);
  for (let x = 180; x <= 420; x += 30) {
    line(x, 310 + breathe, x, 400);
  }

  // 목 및 라운드 넥
  noStroke();
  fill(255, 210, 190);
  rect(275, 260 + breathe, 50, 50);
  arc(300, 300 + breathe, 100, 40, 0, PI);

  // 얼굴형 및 귀
  ellipse(300, 180 + breathe, 180, 220);
  ellipse(210, 190 + breathe, 20, 30);
  ellipse(390, 190 + breathe, 20, 30);

  // 머리카락 및 앞머리 가닥
  fill(30);
  arc(300, 170 + breathe, 195, 200, PI, TWO_PI);
  rect(203, 130 + breathe, 194, 50, 30, 30, 15, 15);
  fill(255, 210, 190);
  for (let x = 240; x <= 360; x += 60) {
    triangle(x, 180 + breathe, x + 10, 180 + breathe, x + 5, 145 + breathe);
  }

  // 눈 (마우스 위치에 따른 눈동자 이동)
  fill(255);
  ellipse(260, 190 + breathe, 35, 20);
  ellipse(340, 190 + breathe, 35, 20);
  let mx = map(mouseX, 0, width, -5, 5);
  let my = map(mouseY, 0, height, -3, 3);
  fill(0);
  ellipse(260 + mx, 190 + my + breathe, 12, 12);
  ellipse(340 + mx, 190 + my + breathe, 12, 12);
  fill(255);
  ellipse(263 + mx, 187 + my + breathe, 4, 4);
  ellipse(343 + mx, 187 + my + breathe, 4, 4);

  // 눈썹 (마우스 클릭 시 반응)
  let browUp = 0;
  if (mouseIsPressed) browUp = -5;
  stroke(0);
  strokeWeight(5);
  noFill();
  arc(260, 172 + breathe + browUp, 35, 12, PI, TWO_PI);
  arc(340, 172 + breathe + browUp, 35, 12, PI, TWO_PI);

  // 안경
  stroke(50);
  strokeWeight(3);
  ellipse(260, 190 + breathe, 70, 70);
  ellipse(340, 190 + breathe, 70, 70);
  line(295, 190 + breathe, 305, 190 + breathe);

  // 코
  stroke(150, 100, 80);
  strokeWeight(2);
  line(297, 200 + breathe, 300, 225 + breathe);
  line(303, 200 + breathe, 300, 225 + breathe);

  // 입술 (마우스 클릭 시 미소 확장)
  fill(230, 130, 130);
  noStroke();
  let smile = 0;
  if (mouseIsPressed) smile = 10;
  arc(300, 242 + breathe, 75 + smile, 12, PI, TWO_PI);
  arc(300, 242 + breathe, 75 + smile, 22 + smile, 0, PI);
}

// 키보드 이벤트: 배경 전환 및 GIF 저장
function keyPressed() {
  if (key === '1') bgMode = 0;
  if (key === '2') bgMode = 1;
  if (key === '3') bgMode = 2;
  if (key === 's' || key === 'S') saveGif('my_animation', 3);
}