const canvas = document.getElementById("tetris");
const ctx = canvas.getContext("2d");

const score_message = document.getElementById("score");
const message = document.getElementById("message");

const ROWS = 20;
const COLS = 10;
const BLOCK_SIZE = 30;

let board = [];
let score = 0;
let gameOver = false;


let pieces = [
    [[1, 1, 1, 1]],

    [[1, 1],
     [1, 1]],

    [[0, 1, 0],
     [1, 1, 1]],

    [[1, 0, 0],
     [1, 1, 1]],

    [[0, 0, 1],
     [1, 1, 1]],

    [[1, 1, 0],
     [0, 1, 1]],

    [[0, 1, 1],
     [1, 1, 0]]
];

let colours = [
    "rgb(255, 157, 0)",
    "rgb(244, 195, 89)",
    "rgb(250, 250, 67)",
    "rgb(201, 255, 115)",
    "rgb(130, 241, 96)",
    "rgb(105, 219, 250)",
    "rgb(104, 163, 246)"
];

let piece;
let piece_colour;
let x;
let y;

function create_board() {

    board = [];

    for (let rows = 0; rows < ROWS; rows++) {
        board.push([]);

        for (let columns = 0; columns < COLS; columns++) {
            board[rows][columns] = 0;
        }
    }
}



function new_piece() {
    let random = Math.floor(Math.random() * pieces.length);
    piece = pieces[random].map(row => [...row]);
    piece_colour = colours[random];
    x = 4;
    y = 0;
 
 
    if (collision(x, y, piece)) {
        gameOver = true;
        message.textContent = "Game Over";
    }
}
function draw_board() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let rows = 0; rows < ROWS; rows++) {
        for (let columns = 0; columns < COLS; columns++) {

            if (board[rows][columns] !== 0) {
                ctx.fillStyle = board[rows][columns];

                ctx.fillRect(
                    columns * BLOCK_SIZE,
                    rows * BLOCK_SIZE,
                    BLOCK_SIZE - 1,
                    BLOCK_SIZE - 1
                );
            }
        }
    }

    draw_piece(x, y, piece_colour);
}

function draw_piece(x, y, colour) {
    for (let rows = 0; rows < piece.length; rows++) {
        for (let columns = 0; columns < piece[rows].length; columns++) {
         
         
            if (piece[rows][columns] == 1) {
                            ctx.fillStyle = colour;
                ctx.fillRect(
                    (x + columns) * BLOCK_SIZE,
                    (y + rows) * BLOCK_SIZE,
                    BLOCK_SIZE - 1,
                    BLOCK_SIZE - 1

                );
            }
            }    }
}

function collision(newX, newY, shape) {
    for (let rows = 0; rows < shape.length; rows++) {
        for (let columns = 0; columns < shape[rows].length; columns++) {
            if (shape[rows][columns] == 1) {
                
                let newRow = newY + rows;
                let newCol = newX + columns;
                    if (newCol < 0 || newCol >= COLS) {
                    return true;
                }

                if (newRow >= ROWS) {
                    return true;
                }

                if (newRow >= 0 && board[newRow][newCol] != 0) {
                    return true;
                }
            }
        }
    }

    return false;
}

function fall() {

     if (gameOver) {
        return;
    }

    if (!collision(x, y + 1, piece)) {
        y++;
        
    } else {
        fix_position();
        score += 10;
        score_message.textContent = score;
        clear_lines();
        new_piece();
    }

    draw_board();
}

 function moveDown() {

    if (gameOver) {
        return;
    }

    if (!collision(x, y + 1, piece)) {
        y++;
            score += 2;
    score_message.textContent = score;
   
    } else {
        fix_position();
        score += 10;
        score_message.textContent = score;
        clear_lines();
        new_piece();
    }

    draw_board();

}

function moveLeft() {

    if (!gameOver) {
        if (!collision(x - 1, y, piece)) {
            x--;
        }
    }

    draw_board();
}


function moveRight() {

    if (!gameOver) {
        if (!collision(x + 1, y, piece)) {
            x++;
        }
    }

    draw_board();
}
function rotate() {

    if (gameOver) {
        return;
    }

    let rotatedPiece = [];

    for (let column = 0; column < piece[0].length; column++) {
        rotatedPiece.push([]);

        for (let row = piece.length - 1; row >= 0; row--) {
            rotatedPiece[column].push(piece[row][column]);
        }
    }

    if (!collision(x, y, rotatedPiece)) {
        piece = rotatedPiece;
    }

    draw_board();
} 

function fix_position() {
    for (let rows = 0; rows < piece.length; rows++) {
        for (let columns = 0; columns < piece[rows].length; columns++) {

            if (piece[rows][columns] == 1 && y + rows >= 0) {
                board[y + rows][x + columns] = piece_colour;
            }
        }
  }
}

function clear_lines() {

    for (let rows = ROWS - 1; rows >= 0; rows--) {

        if (board[rows].every(cell => cell !== 0)) {

            board.splice(rows, 1);
            board.unshift(new Array(COLS).fill(0));
            score += 100;
            score_message.textContent = score;

            rows++;
        }

}
}

document.addEventListener("keydown", function(event) {

    if (event.key == "ArrowLeft") {
        moveLeft();
    }

    if (event.key == "ArrowRight") {
        moveRight();
    }

    if (event.key == "ArrowDown") {
        moveDown();
    }

    if (event.key == "ArrowUp" || event.key == " ") {
        rotate();
    }

});

document.getElementById("left").onclick = moveLeft;
document.getElementById("right").onclick = moveRight;
document.getElementById("down").onclick = moveDown;
document.getElementById("rotate").onclick = rotate;


function startGame() {
 
    score = 0;
    score_message.textContent = score;
    message.textContent = "";
    gameOver = false;

    create_board();
    new_piece();
    draw_board();

}

document.getElementById("start").onclick = startGame;

create_board();
new_piece();
draw_board();

setInterval(function() {

    if (!gameOver) {
        fall();
    }

}, 700);
