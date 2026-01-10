function IAPlayer(m) {
    
    const cellMap = new Map();
    let board = [];
    let mark = "";
    let opponentMark = "";
    let firstPlay = null;

    (function init() {
        cellMap.set("TOP_LEFT", new Cell(0,0));
        cellMap.set("TOP_RIGHT", new Cell(0,2));
        cellMap.set("BOTTOM_LEFT", new Cell(2,0));
        cellMap.set("BOTTOM_RIGHT", new Cell(2,2));
        cellMap.set("TOP_SIDE", new Cell(0,1));
        cellMap.set("LEFT_SIDE", new Cell(1,0));
        cellMap.set("RIGHT_SIDE", new Cell(1,2));
        cellMap.set("BOTTOM_SIDE", new Cell(2,1));
        cellMap.set("CENTER", new Cell(1,1));

        firstPlay = true;

        mark = m;
        opponentMark = m === "X" ?  "O" : "X";
    })();

    function Cell(row, col) {
        this.row = row;
        this.col = col
    }

    play = function(b) {
        board = b;

        if(isFirst()) {
            firstPlay = false;
            return getRandomCorner();
        }

        if(isSecond()) {
            firstPlay = false;
            let playCenter = isCenterFree();
            if(playCenter) {
                return playCenter;
            } 

            return isOppositeCornerFree();



            /*if(oppPlayCenter()) {
                return getRandomCorner();
            }

            if(oppPlayCorner() || oppPlaySide()) {
                return cellMap.get("CENTER");
            }*/

        }

        let win = canWinNextTurn();
        if(win.length > 0) {
            return win[0];
        }

        let blockOpponent = oppWinNextTurn();
        if(blockOpponent.length > 0) {
            return blockOpponent[0];
        }

        let fork = canFork();
        if(fork) {
            return fork;
        }

        let blockOppoFork = oppCanForks();
        if(blockOppoFork) {
            return blockOppoFork;
        }

        let playCenter = isCenterFree();
        if(playCenter) {
            return playCenter;
        }
        
        let oppositeCorner = isOppositeCornerFree();
        if(oppositeCorner) {
            return oppositeCorner;
        }

        return getRandomSide();

    }

    function isFirst() {
        if(!firstPlay) {
            return false;
        }

        return board.every(row => row.every(cell => cell === "*"));
        
    }

    function isSecond() {
        if(!firstPlay) {
            return false;
        }

        return board.some(row => row.some(cell => cell !== "*"));
    }

    function canWinNextTurn() {
        return checkWin(mark,board);
    }

    function oppWinNextTurn() {
        return checkWin(opponentMark,board);
    }

    function checkWin(m, board) {
        let countMark;
        let countEmpty;
        let winningCell;

        let winningCells = []

        function checkCell(r,c) {
            if(board[r][c] === m) countMark++;

            if(cellIsEmpty(board,r,c)) {
                countEmpty++;
                winningCell = new Cell(r,c);
            }
        }

        // Check win by row
        for(let r = 0; r < board.length; r++) {
            countMark = 0;
            countEmpty = 0;
            winningCell = null;

            for(let c = 0; c < board.length; c++) checkCell(r,c);

            if(countMark === board.length-1 && countEmpty === 1) winningCells.push(winningCell);

        }

        // Check win by column
        for(let c = 0; c < board.length; c++) {
            countMark = 0;
            countEmpty = 0;
            winningCell = null;

            for(let r = 0; r < board.length; r++) checkCell(r,c);

            if(countMark === board.length-1 && countEmpty === 1) winningCells.push(winningCell);
        }

        // Check win by main diagonal
        countMark = 0;
        countEmpty = 0;
        winningCell = null;
        for(let i = 0; i < board.length; i++) checkCell(i,i);

        if(countMark === board.length-1 && countEmpty === 1) winningCells.push(winningCell);

        // Check win by reverse diagonal
        countMark = 0;
        countEmpty = 0;
        winningCell = null;
        for(let i = 0; i < board.length; i++) checkCell(i,board.length-1-i);

        if(countMark === board.length-1 && countEmpty === 1) winningCells.push(winningCell);

        return winningCells;
    }

    function checkFork(m) {
        for(let r = 0; r < board.length; r++) {
            for(let c = 0; c < board.length; c++) {
                if(cellIsEmpty(board,r,c)) {
                    const copyBoard = board.map(row => row.slice())
                    copyBoard[r][c] = m;

                    const wins = checkWin(m, copyBoard);

                    if(wins.length > 1) {
                        return new Cell(r,c);
                    }
                }
            }
        }

        return null;
    }

    function canFork() {
        return checkFork(mark)
    }

    function oppCanForks() {
        return checkFork(opponentMark);
    }

    function getRandomCorner() {
        const random = getRandomInt(4)

        if(random === 0) return cellMap.get("TOP_LEFT");

        if(random === 1) return cellMap.get("TOP_RIGHT");

        if(random === 2) return cellMap.get("BOTTOM_LEFT");

        if(random === 3) return cellMap.get("BOTTOM_RIGHT");
    }

    function getRandomSide() {
        const random = getRandomInt(4);

        if(random === 0) return cellMap.get("LEFT_SIDE");

        if(random === 1) return cellMap.get("TOP_SIDE");

        if(random === 2) return cellMap.get("RIGHT_SIDE");

        if(random === 3) return cellMap.get("BOTTOM_SIDE");

    }

    function isCenterFree() {
        if(cellIsEmpty(board, cellMap.get("CENTER").row, cellMap.get("CENTER").col)) {
            return cellMap.get("CENTER");
        }

        return null;
    }

    function isOppositeCornerFree() {
        if (
            cellTakenByOpponent(cellMap.get("TOP_LEFT")) && 
            cellIsEmpty(board, cellMap.get("BOTTOM_RIGHT").row, cellMap.get("BOTTOM_RIGHT").col)
        ) return cellMap.get("BOTTOM_RIGHT");

        if (
            cellTakenByOpponent(cellMap.get("TOP_RIGHT")) && 
            cellIsEmpty(board, cellMap.get("BOTTOM_LEFT").row, cellMap.get("BOTTOM_LEFT").col)
        ) return cellMap.get("BOTTOM_LEFT");

        if (
            cellTakenByOpponent(cellMap.get("BOTTOM_LEFT")) && 
            cellIsEmpty(board, cellMap.get("TOP_RIGHT").row, cellMap.get("TOP_RIGHT").col)
        ) return cellMap.get("TOP_LEFT");

        if (
            cellTakenByOpponent(cellMap.get("BOTTOM_RIGHT")) && 
            cellIsEmpty(board, cellMap.get("TOP_LEFT").row, cellMap.get("TOP_LEFT").col)
        ) return cellMap.get("TOP_LEFT");

        return null;
    }

    function cellTakenByOpponent(cell) {
        return board[cell.row][cell.col] === opponentMark;
    }

    function cellTakenByIA(cell) {
        return  board[cell.row][cell.col] === mark;
    }

    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    function cellIsEmpty(b,row, col) { return b[row][col] === "*"; }

}
