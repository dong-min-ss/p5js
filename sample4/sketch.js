let colorT = 0; 

function setup() {
  createCanvas(600, 400);
  
  // 색상 모드를 HSB로 설정하여 자연스러운 색상 변화 구현
  colorMode(HSB, 360, 100, 100, 1);
  noStroke(); 
}

function draw() {
  // 배경 및 바닥
  background(197, 58, 94); // 파란 하늘
  
  // 바닥 풀밭: 시간에 따른 색상 변화 (초록 -> 연두)
  let grassHue = map(sin(frameCount * 0.01), -1, 1, 140, 100);
  fill(grassHue, 78, 71, 0.8);
  rect(0, 320, 600, 80);

  // 1. 크기 변화: 해가 숨쉬듯 커졌다 작아졌다 함
  let sunPulse = sin(frameCount * 0.02) * 10; // 크기 변화량
  fill(54, 100, 100, 0.6); // 해 외곽
  ellipse(530, 70, 90 + sunPulse, 90 + sunPulse); 
  fill(60, 100, 100); // 해 내부
  ellipse(530, 70, 60 + sunPulse, 60 + sunPulse); 

  // 2. 기본 애니메이션: 구름이 왼쪽으로 천천히 이동
  fill(0, 0, 100, 0.6); // 흰색 구름
  let cloudSpeed = 0.5;
  
  // 구름 1 이동 (x좌표에서 시간이 지날수록 뺌, 캔버스를 벗어나면 오른쪽에서 다시 등장)
  let cloud1X = (100 - frameCount * cloudSpeed) % (width + 100);
  if (cloud1X < -100) cloud1X += (width + 200); // 왼쪽으로 사라지면 오른쪽 끝으로
  ellipse(cloud1X, 100, 70, 50); 
  ellipse(cloud1X + 30, 115, 80, 60); 
  ellipse(cloud1X + 60, 100, 70, 50); 

  // 구름 2 이동
  let cloud2X = (380 - frameCount * cloudSpeed) % (width + 100);
  if (cloud2X < -100) cloud2X += (width + 200);
  ellipse(cloud2X, 80, 60, 40); 
  ellipse(cloud2X + 30, 90, 70, 50); 
  ellipse(cloud2X + 60, 80, 60, 40);

  // 3. 색상 변화: 하늘 자동차의 보라색이 시간에 따라 그라데이션
  // lerpColor()와 sin()을 조합하여 두 색상을 부드럽게 전환
  // [수정 완료] 오타 수정: startXarColor -> startCarColor
  colorT = map(sin(frameCount * 0.03), -1, 1, 0, 1);
  let startCarColor = color(270, 70, 100); // 보라
  let endCarColor = color(330, 70, 100); // 자주
  let carColor = lerpColor(startCarColor, endCarColor, colorT);

  // 자동차 3 (하늘을 나는 자동차)
  fill(carColor); 
  rect(200, 120, 100, 35); 
  // carColor에서 투명도만 낮춘 색상 (자동차 아래 부분)
  let alphaCarColor = color(hue(carColor), saturation(carColor), brightness(carColor), 0.6);
  fill(alphaCarColor);
  rect(220, 155, 60, 20); 
  fill(0, 0, 12); 
  ellipse(220, 115, 20, 20); 
  ellipse(280, 115, 20, 20); 

  // 집: 지붕이 아래로 (거꾸로)
  fill(0, 76, 100); // 빨간색 지붕 (HSB 값)
  triangle(80, 310, 150, 370, 220, 310); 
  
  fill(0, 0, 100, 0.87); // 흰색 벽
  rect(100, 220, 100, 90); 
  
  fill(0, 0, 12); // 검은색 문
  rect(140, 220, 20, 40); 

  // --- 빌딩 ---
  fill(216, 100, 78, 0.7); 
  rect(320, 120, 70, 200); 
  fill(0, 0, 100, 0.6); 
  rect(330, 140, 50, 5);
  rect(330, 180, 50, 5);
  rect(330, 220, 50, 5);
  
  // 자동차 1
  fill(150, 100, 78); 
  rect(440, 270, 110, 35); 
  fill(150, 100, 78, 0.6);
  rect(460, 245, 70, 25); 
  fill(0, 0, 16); 
  ellipse(465, 305, 25, 25); 
  ellipse(525, 305, 25, 25); 
  
  // 도로 선
  stroke(0, 0, 100, 0.4); 
  strokeWeight(4);
  line(0, 360, 600, 360); 
}

// GIF 저장을 위한 함수
function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('my_abstraction_animation', 5); // 5초 동안 녹화 후 GIF 저장
  }
}