
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

// New elements
let turnIndicator = document.querySelector("#turn-indicator");
let scoreO = document.querySelector("#score-o");
let scoreX = document.querySelector("#score-x");
let drawCount = document.querySelector("#draw-count");

let turnO = true;

// Score variables
let playerOScore = 0;
let playerXScore = 0;
let draws = 0;

// Winning combinations
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

// Reset game
const resetGame = () => {
    turnO = true;
    enableBoxes();

    msgContainer.classList.add("hide");
    turnIndicator.innerText = "Player O's Turn";
};

// Player moves
boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            turnO = false;
            turnIndicator.innerText = "Player X's Turn";
        } else {
            box.innerText = "X";
            turnO = true;
            turnIndicator.innerText = "Player O's Turn";
        }

        box.disabled = true;

        checkWinner();
    });
});

// Disable all boxes
const disabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable all boxes
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// Update scoreboard
const updateScoreboard = () => {
    scoreO.innerText = playerOScore;
    scoreX.innerText = playerXScore;
    drawCount.innerText = draws;
};

// Show winner
const showWinner = (winner) => {
    msg.innerText = `Congratulations! Player ${winner} Wins!`;

    if (winner === "O") {
        playerOScore++;
    } else {
        playerXScore++;
    }

    updateScoreboard();
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

// Show draw
const showDraw = () => {
    msg.innerText = "It's a Draw!";

    draws++;
    updateScoreboard();

    msgContainer.classList.remove("hide");
    disabledBoxes();
};

// Check winner
const checkWinner = () => {

    for (let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (
            pos1Val !== "" &&
            pos2Val !== "" &&
            pos3Val !== ""
        ) {
            if (
                pos1Val === pos2Val &&
                pos2Val === pos3Val
            ) {
                showWinner(pos1Val);
                return;
            }
        }
    }

    // Check draw
    let isDraw = [...boxes].every((box) => {
        return box.innerText !== "";
    });

    if (isDraw) {
        showDraw();
    }
};

// Button events
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
