

function createGameBoard() {

    class GameboardError extends Error {
        constructor(message, param) {
            super(message);
            this.name = "GambeBoardError";
            this.param = param;
        }
    }

    const board = [["*","*","*"],["*","*","*"],["*","*","*"]];
    let gameOver = false;

    const playAt = function(row, col, point) {

        validateParams(row, col,point);

        board[row][col] = point;

        return checkWin(row, col, point)
    }

    function checkWin (row, col, point) {

        gameOver = true;

        if(gameOverRow(row,point)) {
            return {row, point};
        }

        if(gameOverCol(col, point)) {
            return {col, point};
        }

        if(gameOverMainDiag(point)) {
            return {dir:1, point};
        }

        if(gameOverInvDiag(point)) {
            return {dir:-1, point};
        }

        if(boardNotFilled()) gameOver = false;
        return {};

    }

    function boardNotFilled() {
        return board.some(row => row.some(cell => cell === "*"));
    }

    function gameOverRow(row, point) {
        for(let i = 0; i < board.length; i++) {
            if (board[row][i] !== point) return false;
        }

        return true;
    }

    function gameOverCol(col, point) {
        for(let i = 0; i < board.length; i++) {
            if(board[i][col] !== point) return false;
        }

        return true;
    }

    function gameOverMainDiag(point) {
        for(let i = 0; i < board.length; i++) {
            if(board[i][i] !== point) return false;
        }

        return true;
    }

    function gameOverInvDiag(point) {
        for(let i = 0; i < board.length; i++) {
            if(board[i][board.length-i-1] !== point) return false;
        }

        return true;
    }

    function validateParams(row, col, point) {
        const noIntegerMessage = "Cell parameter must be integer";
        const outOfRangeMessage = `Cell out of range: value must be between 0 and ${board.length}`;
        const occupiedCellMessage = `Cell ${row}:${col} already taken`; 
        const nonValidPoint = "Point must be X or O";
        const gameIsOver = "The game is over";

        if(!Number.isInteger(row)) {
            throw new GameboardError(noIntegerMessage, "row");
        }

        if(!Number.isInteger(col)) {
            throw new GameboardError(noIntegerMessage, "col");
        }

        if(gameOver) {
            throw new GameboardError(gameIsOver);
        }


        if(row < 0 || row >= board.length) {
            throw new GameboardError(outOfRangeMessage , "row");
        }

        if(col < 0 || col >= board[0].length) {
            throw new GameboardError(outOfRangeMessage , "col");
        }

        if(board[row][col] !== "*") {
            throw new GameboardError(occupiedCellMessage);
        }


        if(point !== "X" && point !== "O") {
            throw new GameboardError(nonValidPoint, point);
        }

    }

    return {
        playAt, 
        get board() { return board.map(row => row.slice()) },
        get gameOver() {return gameOver}
    }
}