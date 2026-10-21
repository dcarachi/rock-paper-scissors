const MAX_ROUNDS = 5;

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    switch (getRandomInt(3)) {
        case 0: return "rock";
        case 1: return "paper";
        case 2: return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Rock, paper or scissors?").toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    console.log(`Player chooses '${humanChoice}'; computer chooses '${computerChoice}'.`);
    const playerWon = hasWon(humanChoice, computerChoice);
    if (playerWon) {
        humanScore++;
        console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
    } else if (playerWon === null) {
        humanScore++;
        computerScore++;
        console.log(`Tie! Player and computer choose ${humanChoice}`);
    } else {
        computerScore++;
        console.log(`You lose!`);
    }
}

function hasWon(playerChoice, computerChoice) {
    if (playerChoice == computerChoice) return null;
    switch (playerChoice) {
        case "rock":
            return computerChoice == "scissors";
        case "scissors":
            return computerChoice == "paper";
        case "paper":
            return computerChoice == "rock";
    }
}

function playGame() {
    for (let i = 1; i <= MAX_ROUNDS; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        
        playRound(humanChoice, computerChoice);
        console.log(`Round ${i} - Player: ${humanScore}  Computer: ${computerScore}`);
    }

    if (humanScore > computerScore) {
        console.log("You won the game!")
    } else if (humanScore == computerScore) {
        console.log("A tie!");
    } else {
        console.log("You lost the game!");
    }
}

playGame();
