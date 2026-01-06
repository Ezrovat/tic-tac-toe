function displayBoard(board) {
    console.log(board.map(row => row.join(" ")).join("\n"));
}