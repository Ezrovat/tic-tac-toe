function createGame() {
    
    let player1, player2, board

    (function init() {
        player1 = createPlayer("X");
        player2 = createPlayer("O");

        resetBoard();
    })();

    function reset() {
        init();
    }

    function resetBoard() {
        board = createGameBoard();
    }

    function setIaPlayer(mark) {
        if(player1.marker === mark) player1.activateIA();

        if(player2.marker === mark) player2.activateIA();
    }

    function playIA(mark) {

        let iaPlay;

        if(player1.marker === mark) iaPlay = player1.ia.play(board.board);

        if(player2.marker === mark) iaPlay = player2.ia.play(board.board);

        return iaPlay;

        //return board.playAt(+iaPlay.row, iaPlay.col, mark);
    }

    function increaseWinningScore(mark) {
        if(mark === player1.marker) player1.increaseScore();

        if(mark === player2.marker) player2.increaseScore();
    }

    function play(r, c, mark) {
        const res = board.playAt(r, c, mark);

        if (Object.keys(res).length > 0) increaseWinningScore(mark);

        return res;
    }

    return {
        get players() { return [player1, player2]; },
        get gameOver() { return board.gameOver; },
        play,
        setIaPlayer,
        reset,
        resetBoard,
        playIA
    };

    
}