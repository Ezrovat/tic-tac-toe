const displayController = generateDisplayController();
const cells = Array.from(document.querySelector(".board").children);
const game = createGame();
const displayScoreController = createDisplayScoreController(game.players);
let playerMark = "";
let iaPlayerMark = "";
let blockCellEvent = false;

assignMarks();

iaStart();


cells.forEach(cell => cell.addEventListener("click", () => {
    if(blockCellEvent || game.gameOver) return;

    blockCellEvent = true;
    let row = cell.dataset.row;
    let col = cell.dataset.col;

    play(row, col, playerMark);


    iaPlay();


}));

function play(row, col, mark) {
    try {
        playResult = game.play(+row, +col, mark);
        displayController.writeMark({row, col}, mark);
        if (playResult && Object.keys(playResult).length > 0) { 
            displayController.highligthTris(playResult);
            displayScoreController.updateScore();
        }

       
    } catch(err) {
        console.error(err);
        blockCellEvent=false;
        return;
    }
    
}

function iaPlay() {
    blockCellEvent = true;
    setTimeout(() => {
        const iaPlayCoordinates = game.playIA(iaPlayerMark);
        play(iaPlayCoordinates.row, iaPlayCoordinates.col, iaPlayerMark);
        if(blockCellEvent)blockCellEvent = false;
    },1000);
}

document.querySelector("button").addEventListener("click", () => {
    game.resetBoard();
    displayController.reset();
    iaStart();
})

function iaStart() {
    if(Math.floor(Math.random()*2) === 0) iaPlay();
}

function assignMarks(){
    if(Math.floor(Math.random()*2) === 0) {
        game.setIaPlayer("X");
        iaPlayerMark = "X";
        playerMark = "O";
    } else {
        game.setIaPlayer("O");
        playerMark = "X"
        iaPlayerMark = "O";
    }
}