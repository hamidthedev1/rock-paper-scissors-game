function getComputerChoice() {
    let randomNumber = Math.random();
    if(randomNumber <= 1/3) {
        return "rock";
    } else if(randomNumber <= 2/3) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice(input) {
if(input === "rock" || input === "paper" || input === "scissors") {
    return input;   
} else {
    return "Invalid choice. Please choose rock, paper, or scissors.";
    }
}

let userInput = prompt("Enter your choice (rock, paper, or scissors):");

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
if (humanChoice === computerChoice) {
    console.log("It's a tie!");
} else if ((humanChoice === "rock" && computerChoice === "scissors") ||
           (humanChoice === "paper" && computerChoice === "rock") ||
           (humanChoice === "scissors" && computerChoice === "paper")) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
    humanScore++;
} else {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
    computerScore++;
    
}

}

const humanSelection = getHumanChoice(userInput);
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);