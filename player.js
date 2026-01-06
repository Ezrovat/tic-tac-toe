
function createPlayer(mark) {
    let score = 0;
    let marker = mark;


    return  {
        get score() {return score},
        get marker() {return marker},
        increaseScore() {score++},
        resetScore() {score = 0}
    }
}
