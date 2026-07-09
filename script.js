
 //score variables
    let humanScore = 0;
    let computerScore = 0;

//computer choice 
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


 

function playRound(humanSelection, computerSelection) {

if (humanSelection === computerSelection) {
   return "It's a tie!";

} else if ((humanSelection === "rock" && computerSelection === "scissors") ||
           (humanSelection === "paper" && computerSelection === "rock") ||
           (humanSelection === "scissors" && computerSelection === "paper")) {
               humanScore++;
  return `You win! ${humanSelection} beats ${computerSelection}.`;
    
} else {
    computerScore++;
    return `You lose! ${computerSelection} beats ${humanSelection}.`;
    
}

}

//check winner
function checkWinner(){

    if(humanScore ===5){
        return `🎉 Congratulation! You won!`;
       
    }
    
    if(computerScore === 5){
        return `💻 Computer wins!`
    }else  {
        return "";
    }
}
    //disable buttons when game over
function disableButtons() {
    humanChoiceButtons.forEach((button) => {
        button.disabled = true;
    });
}

// enable buttons to play again
function enableButtons() {
    humanChoiceButtons.forEach((button) => {
        button.disabled = false;
    });
}

// selecting html elements
const humanChoiceButtons = document.querySelectorAll('.human-choice-button');
const humanChoiceText = document.querySelector('.human-choice-text');
const computerChoiceText = document.querySelector('.computer-choice-text')
const humanScoreElement = document.querySelector('.human-score')
const computerScoreElement = document.querySelector('.computer-score')
const resultText = document.querySelector('.result');
const overAllResultText = document.querySelector('.overall-result')
const resetButton = document.querySelector('.reset-game')

//add event listener 
humanChoiceButtons.forEach((btn) => {
 btn.addEventListener('click', ()=>{
    // e.preventDefault();  because buttons aren't inside a form. 
    const humanSelection = btn.textContent.toLowerCase();
    const computerSelection = getComputerChoice();
    const message  = playRound(humanSelection, computerSelection);
    humanChoiceText.textContent = humanSelection;
    computerChoiceText.textContent = computerSelection;
    humanScoreElement.textContent = humanScore;
    computerScoreElement.textContent = computerScore;
    resultText.textContent = message;
    const overAllMessage = checkWinner();
    overAllResultText.textContent = overAllMessage;
 
if (humanScore === 5 || computerScore === 5) {
    disableButtons();
} 

 })
})

function resetGame(){
    humanScore = 0;
    computerScore = 0;
  humanScoreElement.textContent = 0;
  computerScoreElement.textContent = 0;
  humanChoiceText.textContent = '';
  computerChoiceText.textContent= '';
  overAllResultText.textContent = '';
  resultText.textContent = '';
 enableButtons();

}

resetButton.addEventListener('click', resetGame)


