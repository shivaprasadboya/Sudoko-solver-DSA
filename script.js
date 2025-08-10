// Generate empty Sudoku board in HTML
function createBoard() {
    const boardDiv = document.getElementById("sudoku-board");
    for (let i = 0; i < 81; i++) {
        const cell = document.createElement("input");
        cell.type = "number";
        cell.min = 1;
        cell.max = 9;
        boardDiv.appendChild(cell);
    }
}

// Get current board values from HTML into a 2D array
function getBoard() {
    const cells = document.querySelectorAll("#sudoku-board input");
    let board = [];
    for (let i = 0; i < 9; i++) {
        board[i] = [];
        for (let j = 0; j < 9; j++) {
            const value = cells[i * 9 + j].value;
            board[i][j] = value ? parseInt(value) : 0;
        }
    }
    return board;
}

// Fill board in HTML with solved values
function setBoard(board) {
    const cells = document.querySelectorAll("#sudoku-board input");
    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            cells[i * 9 + j].value = board[i][j] || "";
        }
    }
}

// Clear board
function clearBoard() {
    document.querySelectorAll("#sudoku-board input").forEach(cell => cell.value = "");
}

// =========================
//  Pseudocode-style Solver
// =========================
function solveSudoku(board) {
    // Step 1: If solved, return true
    let emptyCell = findEmptyCellWithMRV(board);
    if (!emptyCell) return true; // no empty cell means solved

    let [row, col] = emptyCell;

    // Step 2: Get candidates for this cell
    let candidates = getPossibleValues(board, row, col);

    // Step 3: Try each candidate
    for (let num of candidates) {
        board[row][col] = num;           // place number
        if (solveSudoku(board)) return true; // recurse
        board[row][col] = 0;              // backtrack
    }

    // Step 4: No number fits, return false
    return false;
}

// Find cell with minimum remaining values (MRV heuristic)
function findEmptyCellWithMRV(board) {
    let bestCell = null;
    let minOptions = 10; // more than max possible (9)
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (board[r][c] === 0) {
                let options = getPossibleValues(board, r, c);
                if (options.length < minOptions) {
                    minOptions = options.length;
                    bestCell = [r, c];
                }
            }
        }
    }
    return bestCell;
}

// Get possible values for a cell
function getPossibleValues(board, row, col) {
    let possible = new Set([1,2,3,4,5,6,7,8,9]);

    // Remove numbers from same row
    for (let x = 0; x < 9; x++) {
        possible.delete(board[row][x]);
    }
    // Remove numbers from same column
    for (let y = 0; y < 9; y++) {
        possible.delete(board[y][col]);
    }
    // Remove numbers from same 3x3 block
    let startRow = Math.floor(row / 3) * 3;
    let startCol = Math.floor(col / 3) * 3;
    for (let r = startRow; r < startRow + 3; r++) {
        for (let c = startCol; c < startCol + 3; c++) {
            possible.delete(board[r][c]);
        }
    }

    return Array.from(possible);
}

// Solve button action
function solve() {
    let board = getBoard();
    if (solveSudoku(board)) {
        setBoard(board);
    } else {
        alert("No solution found!");
    }
}

// Initialize board on page load
createBoard();
