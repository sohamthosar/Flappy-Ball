let start = document.querySelector(".scr1");
let startbtn = document.getElementById("sbtn");
let game = document.querySelector(".scr");
game.style.display = "none";
let restart = document.querySelector(".scr2");
restart.style.display = "none";
let restartbtn = document.getElementById("rbtn");
let exitbtn = document.getElementById("exitbtn");
let highscore = 0;

startbtn.onclick = () => {
    start.style.display = "none";
    startGame();
};

function startGame(){
    game.style.display = "flex";
    const bird = document.getElementById('bird');
    const scr = document.querySelector('.scr');
    var birdY = 200, birdX = scr.clientWidth*0.15, vel = 0; 
    bird.style.left = birdX + "px";
    const gameHeight = scr.clientHeight;
    const gameWidth = scr.clientWidth;
    const pipeGap = gameHeight*0.25;
    let pipeX = scr.clientWidth;
    let gameRun = true;
    let pipes = [];

    
    requestAnimationFrame(gameLoop);
    
    
    function fall(){
        vel += 0.5;
        birdY += vel;
        bird.style.top = birdY + "px";
    }
    
    scr.onclick = () => {
        vel=-10;
    };
    
    
    function drawpipe(){
        const pipe1 = document.createElement("div");
        const pipe2 = document.createElement("div");
        let topHeight = Math.floor(Math.random()*gameHeight*0.5) + gameHeight*0.1;
        let bottomHeight = gameHeight - topHeight - pipeGap;
        
        pipe1.style.height = topHeight + "px";
        pipe1.style.width = gameWidth*0.15;
        pipe1.style.top = "0px";
        pipe1.style.backgroundColor = "green";
        pipe1.style.left = scr.clientWidth + "px";
        pipe1.style.position = "absolute";
        scr.append(pipe1);
        
        pipe2.style.height = bottomHeight + "px";
        pipe2.style.width = gameWidth*0.15;
        pipe2.style.bottom = "0px";
        pipe2.style.backgroundColor = "green";
        pipe2.style.left = scr.clientWidth + "px";
        pipe2.style.position = "absolute";
        scr.append(pipe2);
        
        pipes.push({
            x: scr.clientWidth,
            topPipe: pipe1,
            bottomPipe: pipe2,
            topHeight: topHeight,
            bottomHeight: bottomHeight,
            scored: false
        });
    }
    
    let pipeSpawnner = setInterval(drawpipe, 2000);
    
    function run(){
        for(let i = pipes.length - 1; i >= 0; i--){
            
            pipes[i].x -= 3;
            
            pipes[i].topPipe.style.left = pipes[i].x + "px";
            pipes[i].bottomPipe.style.left = pipes[i].x + "px";
            
            if(pipes[i].x < -100){
                
                pipes[i].topPipe.remove();
                pipes[i].bottomPipe.remove();
                pipes.splice(i, 1);
            }
        }
    }
    
function collision(){
    const birdR = bird.getBoundingClientRect();
    const hitbox = {
        left : birdR.left + 5,
        right : birdR.right - 5,
        top : birdR.top + 5,
            bottom : birdR.bottom - 5,
        };
        
        for(let pipe of pipes){
            const pipeR1 = pipe.topPipe.getBoundingClientRect();
            const pipeR2 = pipe.bottomPipe.getBoundingClientRect();
            
            if(hitbox.left<pipeR1.left && hitbox.right>pipeR1.left && hitbox.top<pipeR1.bottom){
                gameRun = false;
            }
            else if(hitbox.left>pipeR1.left && hitbox.right<pipeR1.right && hitbox.top<pipeR1.bottom){
                gameRun = false;
            }
            else if(hitbox.left<pipeR1.right && hitbox.right>pipeR1.right && hitbox.top<pipeR1.bottom){
                gameRun = false;
            }
            
            if(hitbox.left<pipeR2.left && hitbox.right>pipeR2.left && hitbox.bottom>pipeR2.top){
                gameRun = false;
            }
            else if(hitbox.left>pipeR2.left && hitbox.right<pipeR2.right && hitbox.bottom>pipeR2.top){
                gameRun = false;
            }
            else if(hitbox.left<pipeR2.right && hitbox.right>pipeR2.right && hitbox.bottom>pipeR2.top){
                gameRun = false;
            }
            
            if(hitbox.top<0 || hitbox.bottom>scr.clientHeight){
                gameRun = false;
            }
        }
    }
    
    let score = 0;
    function scoreCheck(){
        let sc = document.getElementById("score");
        sc.textContent = "Score: " + score;
        
        const birdR = bird.getBoundingClientRect();
        const hitbox = {
            left : birdR.left + 5,
            right : birdR.right - 5,
            top : birdR.top + 5,
            bottom : birdR.bottom - 5,
        };
        
        for(let pipe of pipes){
            const pipeR1 = pipe.topPipe.getBoundingClientRect();
            
            if(!pipe.scored && hitbox.left>pipeR1.right){
                pipe.scored = true;
                score++;
            }
        }
    }
    
    function gameLoop(){
        
        if(gameRun==false){
            game.style.display = "none";
            clearInterval(pipeSpawnner);
            for(let pipe of pipes){
                pipe.topPipe.remove();
                pipe.bottomPipe.remove();
            }
            restartGame(score);
            return;
        }
        
        fall();
        run();
        collision();
        scoreCheck();
        
        requestAnimationFrame(gameLoop);
    }
}

function restartGame(score){
    restart.style.display = "flex";
    if(score>highscore){
        highscore = score;
    }

    let display = document.getElementById("scoreDisplay");
    display.innerText = "Your Score: " + score + "\nHighest Score: " + highscore;
    display.style.fontFamily = "monospace";
    display.style.fontSize = "40px";
    display.style.fontWeight = "bold";
    
    let restartbtn = document.getElementById("rbtn");
    restartbtn.onclick = () => {
        restart.style.display = "none";
        startGame();
    };

    let exitbtn = document.getElementById("exitbtn");
    exitbtn.onclick = () => {
        restart.style.display = "none";
        start.style.display = "flex";
    };
}

