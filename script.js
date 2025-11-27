const board = document.querySelector('.board');
const startBtn = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGame = document.querySelector('.start-game');
const gameOver = document.querySelector('.game-over');
const restartbtn = document.querySelector('.btn-restart');

const heighScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score')
const timeElement = document.querySelector('#time')

const blockHigh = 30;
const blockWidth = 30;

let highScore = localStorage.getItem("highScore") || 0
let score = 0;
let time = `00-00`;

heighScoreElement.innerText =highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHigh);
let intervalId = null;
let timerIntervalId = null;
let food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};


const blocks = [];

let snake = [
    {x: 1, y: 8},
];

let direction = 'right';


    // Nested loop to create grid
for (let row = 0; row < rows; row++){
    for (let col = 0; col < cols; col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}


function render(){
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add('food');

    if (direction === 'left'){
        head = {x: snake[0].x, y: snake[0].y - 1};
    }else if (direction === 'right'){
        head = {x: snake[0].x, y: snake[0].y + 1};
    }else if (direction === 'up'){
        head = {x: snake[0].x - 1, y: snake[0].y};
    }else if (direction === 'down'){
        head = {x: snake[0].x + 1, y: snake[0].y};
    } 


    if(head.x <0 || head.x >= rows || head.y < 0 || head.y >= cols){
        clearInterval(intervalId);
        clearInterval(timerIntervalId);

        modal.style.display = 'flex';
        startGame.style.display = 'none'; 
        gameOver.style.display = 'flex';

        return;
    }

    // food consume logic 
    if(head.x === food.x && head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};

        snake.unshift(head);

        score += 1;
        scoreElement.innerText = score

        if(score > highScore){
            highScore = score;
            localStorage.setItem("highScore", highScore.toString())
        }

    }


    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    })

    snake.unshift(head);
    snake.pop();

    snake.forEach(segment => {
        // console.log(segment);
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    })
}



startBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    intervalId = setInterval(() => {render();}, 300);
    timerIntervalId = setInterval(()=>{
        let [min,sec] = time.split("-").map(Number)

        if(sec === 59){
            min +=1;
            sec =0;
        }else{
            sec+=1;
        }

        time = `${min}-${sec}`
        timeElement.innerText = time

    }, 1000)
})


restartbtn.addEventListener('click',  restartGame);



function restartGame(){

    blocks[`${food.x}-${food.y}`].classList.remove('food');
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    })

    score = 0;
    time = `00-00`

    scoreElement.innerText = score;
    timeElement.innerText = time;
    heighScoreElement.innerText = highScore;

    if (timerIntervalId) clearInterval(timerIntervalId);


    modal.style.display = 'none';
    
    
   
    snake=[{x:1, y:8}]; 
    direction = 'right'; 

    food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};

    intervalId = setInterval(() => {render();}, 300);
    
    timerIntervalId = setInterval(()=>{
        let [min,sec] = time.split("-").map(Number)

        if(sec === 59){
            min +=1;
            sec =0;
        }else{
            sec+=1;
        }

        time = `${min}-${sec}`
        timeElement.innerText = time

    }, 1000)
}


addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft'){
        direction = 'left'; 
    }else if (e.key === 'ArrowRight'){
        direction = 'right'; 
    }else if (e.key === 'ArrowUp'){
        direction = 'up'; 
    }else if (e.key === 'ArrowDown'){
        direction = 'down'; 
    }   
})