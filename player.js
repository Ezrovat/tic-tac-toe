
function createPlayer(mark) {
    let score = 0;
    let marker = mark;

    let ia = null;

    return  {
        get score() {return score},
        get marker() {return marker},
        get ia() {return ia},

        increaseScore() {score++},
        resetScore() {score = 0},
        activateIA() {
            if(!ia) {
                ia = IAPlayer(marker);
            }
        }
    }
}
