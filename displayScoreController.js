function createDisplayScoreController(players) {
    let [player1, player2] = players;

    player1.displayScore = () => {document.querySelector(".player-1 span").textContent = player1.score};
    player2.displayScore = () => {document.querySelector(".player-2 span").textContent = player2.score};

    function updateScore() {
        player1.displayScore();
        player2.displayScore();
    }

    return {updateScore};
}