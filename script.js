
let humanScore = 0;
let computerScore = 0;
let result = 0;         


function getComputerChoice() {
    let choice = Math.random()
    if (choice > .66) return "rock"
    if (choice > .33) return "paper"
    return "scissors"

}


function getHumanChoice() {
    return new Promise((resolve) => {
        const moveButton = document.querySelector("#moveButton");
        const log = document.querySelector("#log");

        moveButton.addEventListener(
            "click", () => {
                const move = prompt("Choose rock, paper, or scissors.").toLowerCase();
                log.innerText = `You chose ${move}!`
                resolve(move);
            },
            { once: true }
        );
    });
}

// Print Winner/ Loser/ Tie
function printWinner(humanChoice, computerChoice) {
    console.log(`${humanChoice} beats ${computerChoice}. You won!`);
    result = 3;
}
function printTie(humanChoice, computerChoice) {
    console.log(`${computerChoice} and ${humanChoice}. You tied.`);
    result = 2;
}
function printLoser(humanChoice, computerChoice) {
    console.log(`${humanChoice} loses to ${computerChoice}. You lost.`);
    result = 1
}

// Play Round Logic
async function playRound() {
    const humanChoice = await getHumanChoice();
    const computerChoice = getComputerChoice();

    if (humanChoice === "rock") {
        if (computerChoice === "paper") {
            computerScore += 1;
            printLoser(humanChoice, computerChoice);
        } else if (computerChoice === "scissors") {
            humanScore += 1;
            printWinner(humanChoice, computerChoice);
        } else if (computerChoice === "rock") {
            printTie(humanChoice, computerChoice);
        }
    } else if (humanChoice === "paper") {
        if (computerChoice === "scissors") {
            computerScore += 1;
            printLoser(humanChoice, computerChoice);
        } else if (computerChoice === "rock") {
            humanScore += 1;
            printWinner(humanChoice, computerChoice);
        } else if (computerChoice === "paper") {
            printTie(humanChoice, computerChoice);
        }
    } else if (humanChoice === "scissors") {
        if (computerChoice === "paper") {
            humanScore += 1;
            printWinner(humanChoice, computerChoice);
        } else if (computerChoice === "scissors") {
            printTie(humanChoice, computerChoice);
        } else if (computerChoice === "rock") {
            computerScore += 1;
            printLoser(humanChoice, computerChoice);
        }
    }

    console.log(`You: ${humanScore} | CPU: ${computerScore}`);
    document.getElementById("score").textContent = (`You: ${humanScore} | CPU: ${computerScore}`);
}   

// Print Winner/Loser on screen
function declareEnd(){
    document.getElementById("result").textContent = " Game Over!";
}

(async function playGame() {
    for (let i = 0; i <= 2; i++){
        await playRound();
    }
    declareEnd();
    console.log("Game over!");
})();
