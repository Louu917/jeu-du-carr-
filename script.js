const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const restartBtn = document.querySelector("button");

let score = 0;
let timeLeft = 20;

const size = 30;
let x = 0;
let y = 0;

let timer;
let move;

// position aléatoire
function randomPosition(){
  x = Math.random() * (canvas.width - size);
  y = Math.random() * (canvas.height - size);
}

// dessiner le jeu
function draw(){

  ctx.clearRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle = "red";
  ctx.fillRect(x,y,size,size);

  ctx.fillStyle = "black";
  ctx.font = "16px Arial";
  ctx.fillText("Score : " + score,10,20);
  ctx.fillText("Temps : " + timeLeft,350,20);
}

// clic souris
canvas.addEventListener("click",function(event){

  const rect = canvas.getBoundingClientRect();

  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;

  if(
    clickX >= x &&
    clickX <= x + size &&
    clickY >= y &&
    clickY <= y + size
  ){

    score++;
    randomPosition();
    draw();

  }

});

// écran Game Over
function gameOver(){

  ctx.clearRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle = "black";
  ctx.font = "40px Arial";
  ctx.fillText("GAME OVER",130,140);

  ctx.font = "20px Arial";
  ctx.fillText("Score final : " + score,170,180);

  restartBtn.style.display = "inline-block";

}

// recommencer le jeu
function restartGame(){

  restartBtn.style.display = "none";

  clearInterval(timer);
  clearInterval(move);

  score = 0;
  timeLeft = 20;

  randomPosition();
  draw();

  timer = setInterval(()=>{

    timeLeft--;

    if(timeLeft <= 0){

      clearInterval(timer);
      clearInterval(move);
      gameOver();

    }

    draw();

  },1000);

  move = setInterval(()=>{

    randomPosition();
    draw();

  },1500);

}

// lancer le jeu
restartGame();
