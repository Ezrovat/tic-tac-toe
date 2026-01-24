
function createPlayer(mark, n) {
    let score = 0;
    let marker = mark;
    let name = "";

    let ia = null;

    return  {
        get score() {return score},
        get marker() {return marker},
        get ia() {return ia},
        get name() {return name},

        increaseScore() {score++},
        resetScore() {score = 0},
        activateIA() {
            if(!ia) {
                ia = IAPlayer(marker);
            }
        }
    }
}
