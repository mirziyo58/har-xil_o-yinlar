// O'yinlar panellarini almashtirish tizimi
function switchGame(id) {
    document.querySelectorAll('.game-wrapper').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.menu-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(`game${id}`).classList.add('active');
    event.target.classList.add('active');
    
    // Faollashtirilganda ishga tushadigan start funksiyalari
    if(id === 1) initDino();
    if(id === 2) initSnake();
    if(id === 8) initMath();
    if(id === 9) initColorGame();
    if(id === 10) initBlockJump();
}

// ==========================================
// 1. DINO GAME LOGIC
// ==========================================
let dinoY, dinoVelocity, dinoObstacleX, dinoScore, dinoActive = false;
function initDino() {
    if(dinoActive) return; dinoActive = true;
    const cvs = document.getElementById('dinoCanvas'); const ctx = cvs.getContext('2d');
    dinoY = 160; dinoVelocity = 0; dinoObstacleX = 500; dinoScore = 0;
    function loop() {
        if(!document.getElementById('game1').classList.contains('active')) { dinoActive = false; return; }
        dinoVelocity += 0.5; dinoY += dinoVelocity; if(dinoY > 160) { dinoY = 160; dinoVelocity = 0; }
        dinoObstacleX -= 6; if(dinoObstacleX < -20) { dinoObstacleX = 500 + Math.random()*200; dinoScore++; }
        if(dinoObstacleX > 40 && dinoObstacleX < 70 && dinoY >= 140) { dinoScore = 0; dinoObstacleX = 500; }
        document.getElementById('dino-score').innerText = "Ball: " + dinoScore;
        ctx.clearRect(0,0,500,200); ctx.fillStyle = '#00ffcc'; ctx.fillRect(50, dinoY, 20, 40);
        ctx.fillStyle = '#ff3366'; ctx.fillRect(dinoObstacleX, 160, 20, 40);
        requestAnimationFrame(loop);
    }
    window.addEventListener('keydown', (e) => { if(e.code === 'Space' && dinoY === 160) dinoVelocity = -10; });
    cvs.addEventListener('click', () => { if(dinoY === 160) dinoVelocity = -10; });
    loop();
}

// ==========================================
// 2. SNAKE LOGIC
// ==========================================
let snake, apple, sScore, sDx, sDy, snakeActive = false;
function initSnake() {
    if(snakeActive) return; snakeActive = true;
    const cvs = document.getElementById('snakeCanvas'); const ctx = cvs.getContext('2d');
    snake = [{x:160, y:160}]; apple = {x:80, y:80}; sScore = 0; sDx = 20; sDy = 0;
    function sLoop() {
        if(!document.getElementById('game2').classList.contains('active')) { snakeActive = false; return; }
        setTimeout(() => {
            let head = {x: snake[0].x + sDx, y: snake[0].y + sDy}; snake.unshift(head);
            if(head.x === apple.x && head.y === apple.y) { sScore += 10; apple = {x: Math.floor(Math.random()*20)*20, y: Math.floor(Math.random()*20)*20}; } 
            else { snake.pop(); }
            if(head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400) { snake = [{x:160, y:160}]; sScore = 0; sDx = 20; sDy = 0; }
            document.getElementById('snake-score').innerText = "Ball: " + sScore;
            ctx.clearRect(0,0,400,400); ctx.fillStyle = '#00ffcc'; snake.forEach(c => ctx.fillRect(c.x, c.y, 18, 18));
            ctx.fillStyle = '#ff3366'; ctx.fillRect(apple.x, apple.y, 18, 18);
            sLoop();
        }, 100);
    }
    sLoop();
}
window.addEventListener('keydown', e => {
    if(e.key === 'ArrowLeft' && sDx === 0) { sDx = -20; sDy = 0; }
    if(e.key === 'ArrowRight' && sDx === 0) { sDx = 20; sDy = 0; }
    if(e.key === 'ArrowUp' && sDy === 0) { sDy = -20; sDx = 0; }
    if(e.key === 'ArrowDown' && sDy === 0) { sDy = 20; sDx = 0; }
});

// ==========================================
// 3. TIC TAC TOE LOGIC
// ==========================================
let tttPlayer = "X", tttState = ["","","","","","","","",""];
const tttBoard = document.getElementById('ttt-board');
function resetTTT() {
    tttBoard.innerHTML = ''; tttState = ["","","","","","","","",""]; tttPlayer = "X";
    document.getElementById('ttt-status').innerText = "X ning navbati";
    for(let i=0; i<9; i++) {
        let cell = document.createElement('div'); cell.classList.add('cell-3x3');
        cell.addEventListener('click', () => {
            if(tttState[i] === "" && !document.getElementById('ttt-status').innerText.includes("yutdi")) {
                tttState[i] = tttPlayer; cell.innerText = tttPlayer;
                if(checkTTTWin()) { document.getElementById('ttt-status').innerText = tttPlayer + " yutdi! 🎉"; }
                else { tttPlayer = tttPlayer === "X" ? "O" : "X"; document.getElementById('ttt-status').innerText = tttPlayer + " navbati"; }
            }
        });
        tttBoard.appendChild(cell);
    }
}
function checkTTTWin() {
    const w = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    return w.some(c => c.every(i => tttState[i] === tttPlayer));
}
resetTTT();

// ==========================================
// 4. POP IT CLICKER LOGIC
// ==========================================
let clickCount = 0;
function doClick() {
    clickCount++; document.getElementById('click-score').innerText = "Bosishlar soni: " + clickCount;
    document.getElementById('clicker-target').style.background = '#' + Math.floor(Math.random()*16777215).toString(16);
}

// ==========================================
// 5. MEMORY GAME LOGIC
// ==========================================
let memSelected = [];
function resetMemory() {
    const board = document.getElementById('memory-board'); board.innerHTML = ''; memSelected = [];
    let em = ['🍎','🍎','🍌','🍌','🦊','🦊','🚀','🚀','💎','💎','⚽','⚽','🎸','🎸','🚗','🚗'].sort(() => 0.5 - Math.random());
    em.forEach(icon => {
        let card = document.createElement('div'); card.classList.add('memory-card'); card.innerText = '❓';
        card.addEventListener('click', () => {
            if(memSelected.length < 2 && card.innerText === '❓') {
                card.innerText = icon; memSelected.push(card);
                if(memSelected.length === 2) {
                    if(memSelected[0].innerText !== memSelected[1].innerText) {
                        setTimeout(() => { memSelected[0].innerText = '❓'; memSelected[1].innerText = '❓'; memSelected = []; }, 600);
                    } else { memSelected = []; }
                }
            }
        });
        board.appendChild(card);
    });
}
resetMemory();

// ==========================================
// 6. ROCK PAPER SCISSORS
// ==========================================
function playRPS(user) {
    let options = ['✊', '✌️', '✋']; let bot = options[Math.floor(Math.random()*3)];
    let res = user === bot ? "Durrang! 🤝" : ((user==='✊'&&bot==='✌️')||(user==='✌️'&&bot==='✋')||(user==='✋'&&bot==='✊')) ? "Siz yutdingiz! 🎉" : "Bot yutdi! 🤖";
    document.getElementById('rps-result').innerText = `Siz: ${user} vs Bot: ${bot} -> ${res}`;
}

// ==========================================
// 7. GUESS NUMBER
// ==========================================
let secretNum = Math.floor(Math.random()*100)+1;
function checkGuess() {
    let val = parseInt(document.getElementById('guess-input').value);
    let hint = document.getElementById('guess-hint');
    if(val === secretNum) { hint.innerText = "To'g'ri topdingiz! 🎉 Yangi son o'ylandil."; secretNum = Math.floor(Math.random()*100)+1; }
    else { hint.innerText = val > secretNum ? "Kichikroq son ayting 👇" : "Kattaroq son ayting 👆"; }
}

// ==========================================
// 8. MATH SPEED LOGIC
// ==========================================
let mathAns, mathScore = 0;
function initMath() {
    let n1 = Math.floor(Math.random()*20)+1, n2 = Math.floor(Math.random()*20)+1;
    mathAns = n1 + n2; document.getElementById('math-quest').innerText = `${n1} + ${n2} = ?`;
    let opts = [mathAns, mathAns+2, mathAns-3].sort(() => 0.5 - Math.random());
    let div = document.getElementById('math-options'); div.innerHTML = '';
    opts.forEach(o => {
        let b = document.createElement('button'); b.classList.add('btn'); b.style.margin = "5px"; b.innerText = o;
        b.onclick = () => {
            if(parseInt(b.innerText) === mathAns) { mathScore++; initMath(); } else { mathScore = 0; initMath(); }
            document.getElementById('math-score').innerText = "Ball: " + mathScore;
        };
        div.appendChild(b);
    });
}

// ==========================================
// 9. COLOR GUESS LOGIC
// ==========================================
function initColorGame() {
    let r = Math.floor(Math.random()*256), g = Math.floor(Math.random()*256), b = Math.floor(Math.random()*256);
    let targetColor = `RGB(${r}, ${g}, ${b})`; document.getElementById('color-target').innerText = targetColor;
    let div = document.getElementById('color-options'); div.innerHTML = '';
    let colors = [targetColor, `RGB(${g},${r},${b})`, `RGB(${b},${g},${r})`].sort(() => 0.5 - Math.random());
    colors.forEach(c => {
        let box = document.createElement('div'); box.style.width = "60px"; box.style.height = "60px"; box.style.background = c; box.style.cursor = "pointer"; box.style.borderRadius = "5px";
        box.onclick = () => { if(c === targetColor) { alert("To'g'ri! 🎉"); initColorGame(); } else { alert("Xato! ❌"); } };
        div.appendChild(box);
    });
}

// ==========================================
// 10. BLOCK JUMP LOGIC
// ==========================================
let bjY, bjVelocity, bjObstacleX, bjScore, bjActive = false;
function initBlockJump() {
    if(bjActive) return; bjActive = true;
    const cvs = document.getElementById('bjCanvas'); const ctx = cvs.getContext('2d');
    bjY = 160; bjVelocity = 0; bjObstacleX = 500; bjScore = 0;
    function loop() {
        if(!document.getElementById('game10').classList.contains('active')) { bjActive = false; return; }
        bjVelocity += 0.4; bjY += bjVelocity; if(bjY > 160) { bjY = 160; bjVelocity = 0; }
        bjObstacleX -= 5; if(bjObstacleX < -20) { bjObstacleX = 500; bjScore++; }
        if(bjObstacleX > 45 && bjObstacleX < 65 && bjY >= 140) { bjScore = 0; bjObstacleX = 500; }
        document.getElementById('bj-score').innerText = "Ball: " + bjScore;
        ctx.clearRect(0,0,500,200); ctx.fillStyle = '#ffcc00'; ctx.fillRect(50, bjY, 20, 40);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(bjObstacleX, 170, 20, 30);
        requestAnimationFrame(loop);
    }
    window.addEventListener('keydown', (e) => { if(e.code === 'Space' && bjY === 160) bjVelocity = -9; });
    cvs.addEventListener('click', () => { if(bjY === 160) bjVelocity = -9; });
    loop();
}

// Birinchi o'yinni yoqish
initDino();