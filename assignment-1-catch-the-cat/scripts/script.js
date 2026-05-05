/* ------------------------
Student Name: Amjad Albanna  
Student ID: 9007200
Course: Computer Programming
Assignment: Assignment # 01 
---------------------------------------*/
let cat = document.querySelector("#cat");
let scoreDisplay = document.querySelector("#score");
let gameArea = document.querySelector("#game-area");
let timerDisplay = document.querySelector("#timer");

let movementInterval;
let countdownInterval;

function catClick() {
  let score = 1;
  cat.addEventListener("click", () => {
    scoreDisplay.innerHTML = `Score: ${score++}`;
  });
}
catClick();

movementInterval = setInterval(moveCat, 500);

function setTimer() {
  let timeLeft = 30;
  countdownInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft === 0) {
      alert(`Time's out, your final score is ${scoreDisplay.innerHTML}`),
        clearInterval(movementInterval);
      clearInterval(countdownInterval);
      cat.remove();
      timerDisplay.remove();
    }
    timerDisplay.textContent = `Time: ${timeLeft}`;
  }, 1000);
}
setTimer();

function moveCat() {
  let maxX = gameArea.offsetWidth - cat.offsetWidth;
  let maxY = gameArea.offsetHeight - cat.offsetHeight;

  let randomX = Math.random() * maxX;
  let randomY = Math.random() * maxY;

  cat.style.left = randomX + "px";
  cat.style.top = randomY + "px";
}
