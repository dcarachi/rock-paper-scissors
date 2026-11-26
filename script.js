const MAX_ROUNDS = 5;

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    switch (getRandomInt(3)) {
        case 0: return 'Rock';
        case 1: return 'Paper';
        case 2: return 'Scissors';
    }
}

function getPlayerChoice(btnId) {
    switch (btnId) {
        case "btnRock": return 'Rock';
        case "btnPaper": return 'Paper';
        case "btnScissors": return 'Scissors';
    }
}

function hasWon(playerChoice1, playerChoice2) {
    if (playerChoice1 == playerChoice2) {
        return null;
    }
    switch (playerChoice1) {
        case 'Rock': return playerChoice2 == 'Scissors';
        case 'Scissors': return playerChoice2 == 'Paper';
        case 'Paper': return playerChoice2 == 'Rock';
        default: return false;
    }
}

let playerScore;
let computerScore;
let round;

const tableBody = document.querySelector("tbody");

function playRound(event) {
    if (playerScore >= 5 || computerScore >= 5) {
        announceWinner();
        return;
    }

    const playerChoice = getPlayerChoice(event.target.id);
    const computerChoice = getComputerChoice();

    const tableRow = document.createElement("tr");
    tableBody.appendChild(tableRow);

    const roundCell = document.createElement("th");
    tableRow.appendChild(roundCell);
    roundCell.textContent = `Round ${round}`;

    const playerCell = document.createElement("td");
    tableRow.appendChild(playerCell);
    playerCell.textContent = playerChoice.toString();

    const computerCell = document.createElement("td");
    tableRow.appendChild(computerCell);
    computerCell.textContent = computerChoice.toString();

    const outcomeCell = document.createElement("td");
    tableRow.appendChild(outcomeCell);

    const won = hasWon(playerChoice, computerChoice);
    if (won) {
        outcomeCell.textContent = "Player";
        playerScore++;
    } else if (won == null) {
        outcomeCell.textContent = "Tie";
        playerScore++;
        computerScore++;
    } else {
        outcomeCell.textContent = "Computer";
        computerScore++;
    }

    round++;
}

function announceWinner() {
    const tableBody = document.querySelector("tbody");

    if (!tableBody.querySelector("#totalScore")) {
        const tableRow = document.createElement("tr");
        tableRow.id = "totalScore";
        tableBody.appendChild(tableRow);

        const roundCell = document.createElement("td");
        roundCell.textContent = "Total Score";
        tableRow.appendChild(roundCell);

        const playerCell = document.createElement("td");
        playerCell.textContent = playerScore.toString();
        tableRow.appendChild(playerCell);

        const computerCell = document.createElement("td");
        computerCell.textContent = computerScore.toString();
        tableRow.appendChild(computerCell);

        let emptyCell = document.createElement("td");
        tableRow.appendChild(emptyCell);
    }

    if (playerScore > computerScore) {
        alert("Congratulations! You won.");
    } else if (playerScore == computerScore) {
        alert("A tie!");
    } else {
        alert("Sorry. You lose!");
    }
}

function newGame() {
    playerScore = 0;
    computerScore = 0;
    round = 1;

    const tableBody = document.querySelector("table tbody");
    tableBody.replaceChildren();
}

const gameBtns = document.querySelectorAll("#btnRock, #btnPaper, #btnScissors");
const resetBtn = document.querySelector("[type='reset']");

for (const gameBtn of gameBtns) {
    gameBtn.addEventListener("click", playRound);
}

resetBtn.addEventListener("click", (event) => {
    event.preventDefault();
    newGame();
});

newGame();
