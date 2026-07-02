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