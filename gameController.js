const displayController = generateDisplayController();
const cells = Array.from(document.querySelector(".board").children);
const game = createGame();
let playerMark = "";
let iaPlayerMark = "";

assignMarks();

console.log(cells);

cells.forEach(cell => cell.addEventListener("click", () => {
    let row = cell.dataset.row;
    let col = cell.dataset.col;
    let playResult;

    try {
        playResult = game.play(+row, +col, playerMark);
    } catch(err) {
        console.error(err);
        return;
    }

    displayController.writeMark({row, col}, playerMark);

    if (playResult && Object.keys(playResult).length > 0) { 
        displayController.highligthTris(playResult);
        return;
    }

    setTimeout(() => {
        try {

            const iaPlayCoord = game.playIA(iaPlayerMark);
            row = iaPlayCoord.row;
            col = iaPlayCoord.col;

            const iaPlayResult = game.play(row, col, iaPlayerMark);
            displayController.writeMark({row, col}, iaPlayerMark);
            if(iaPlayResult &&  Object.keys(iaPlayResult).length > 0) displayController.highligthTris(iaPlayResult);
        } catch(err) {
            console.error(err);
            return;
        }
    },1000)

    
    
}));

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