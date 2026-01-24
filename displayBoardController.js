function generateDisplayController() {

    let boardContainer;
    let cells = [];


    (function init(){
        boardContainer = document.querySelector(".board");
        cells = Array.from(boardContainer.children);
    })();

    function writeMark(coordinates, mark) {
   

        const cell = cells.find(
            c => c.dataset.row == coordinates.row && c.dataset.col == coordinates.col
        );

        if(!cell.textContent) cell.textContent = mark;
    }

    function highligthTris(winningInfo){
        let winningCells =  [];

        console.log(winningInfo)
        if(winningInfo.row) {
            winningCells = cells.
                filter(cell => cell.dataset.row == winningInfo.row)
        }

        if(winningInfo.col) {
            winningCells = cells.
                filter(cell => cell.dataset.col == winningInfo.col);
        }

        if(winningInfo.dir) {
            if(winningInfo.dir == 1) {
                winningCells = cells.filter(cell => 
                    cell.dataset.row == 0 && cell.dataset.col == 0 ||
                    cell.dataset.row == 1 && cell.dataset.col == 1 ||
                    cell.dataset.row == 2 && cell.dataset.col == 2 );
            }

            else if(winningInfo.dir == -1) {
                winningCells = cells.filter(cell => 
                    cell.dataset.row == 2 && cell.dataset.col == 0 ||
                    cell.dataset.row == 1 && cell.dataset.col == 1 ||
                    cell.dataset.row == 0 && cell.dataset.col == 2 );
            }
        }

        winningCells.forEach(cell => cell.classList.add("win"));
    }

    function reset() {
        const cells = Array.from(boardContainer.children);
        cells.forEach(cell => {
            cell.textContent="";
            cell.classList.remove("win");
        });
    }


    return {writeMark, reset, highligthTris};
}