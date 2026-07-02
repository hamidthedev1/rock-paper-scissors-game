//computer choice function that generates a random number and returns rock, paper, or scissors based on the number chosen by the computer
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

// human choice function that prompts the user for input and returns the choice in lowercase
function getHumanChoice() {
    let userInput = prompt("Enter your choice (rock, paper, or scissors):")

      if (!userInput) return "invalid"; 

    let choice = userInput.toLowerCase();
   if(choice === "rock" || choice === "paper" || choice === "scissors") {
    return choice;   
   } else {
    alert("Invalid choice! Spells count as a loss.");
        return "invalid";
    }
}


function playGame() {
    //score variables
    let humanScore = 0;
    let computerScore = 0;

function playRound() {
    // CRITICAL HINT: We call the choice functions INSIDE the round 
    // to get fresh inputs every single time playRound() is called.

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
console.log(`You chose: ${humanSelection} | Computer chose: ${computerSelection}`);

if (humanSelection === computerSelection) {
    console.log("It's a tie!");
} else if ((humanSelection === "rock" && computerSelection === "scissors") ||
           (humanSelection === "paper" && computerSelection === "rock") ||
           (humanSelection === "scissors" && computerSelection === "paper")) {
    console.log(`You win! ${humanSelection} beats ${computerSelection}.`);
    humanScore++;
    
} else {
    console.log(`You lose! ${computerSelection} beats ${humanSelection}.`);
    computerScore++;
    
}
console.log(`Score -> You: ${humanScore}, Computer: ${computerScore}\n ------ `);

}
// Loop to play 5 rounds of the game
for(let i = 0; i < 5; i++) {
    playRound();
}

// 5. Declare final winner inside playGame where scores are accessible
if (humanScore > computerScore) {
    console.log("Congratulations! You are the overall winner!");
} else if (computerScore > humanScore) {
    console.log("Sorry, the computer is the overall winner.");
} else {
    console.log("The game is a tie!");
}

}

//Execute the game
playGame();
