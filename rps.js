let humanScore=0;
let computerScore=0;

function getComputerChoice(){
    let temp=Math.random();
    if (temp<=0.33) return "rock"
    else if (temp > 0.33 && temp <=0.66) return "paper"
    else return "scissor";
}

function getHumanChoice(){
    let input=prompt("Rock, paper, scissor?");
    return input;
}

function playRound(humanChoice, computerChoice){
    let caseSensitive="";
    let temp;
    for (let i=0; i<humanChoice.length; i++)
    {
        temp=humanChoice.charAt(i).toLowerCase();
        caseSensitive += temp;
    }
    if (caseSensitive === "rock" && computerChoice ==="scissor"){ humanScore++; console.log("you beat PC")} //return `You win ${caseSensitive} beats ${computerChoice}`}
    else if (caseSensitive === "paper" && computerChoice === "rock"){ humanScore++; console.log("you beat PC")} //return `You win ${caseSensitive} beats ${computerChoice}`}
    else if (caseSensitive==="scissor" && computerChoice==="paper"){ humanScore++; console.log("you beat PC")} //return `You win ${caseSensitive} beats ${computerChoice}`}
    else if (computerChoice === "rock" && caseSensitive ==="scissor"){ computerScore++; console.log("PC beat you")} //return `You lose ${computerChoice} beats ${caseSensitive}`}
    else if (computerChoice === "paper" && caseSensitive === "rock"){ computerScore++; console.log("PC beat you")} //return `You lose ${computerChoice} beats ${caseSensitive}`}
    else if (computerChoice==="scissor" && caseSensitive==="paper") { computerScore++; console.log("PC beat you")} //return `You lose ${computerChoice} beats ${caseSensitive}`}
    else if (computerChoice===caseSensitive) {computerScore++;
         humanScore++; console.log("round draw")}
}

function playGame(){
    for (let i=0; i<=4; i++){
        playRound(getHumanChoice(), getComputerChoice());
       }
    if  (humanScore<computerScore) return "Game over, computer wins!"
    else if (humanScore>computerScore) return "Game over, you win!"
    else return "DRAW!";

}

let result=playGame();
console.log(result);