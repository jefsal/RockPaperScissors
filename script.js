
console.log("Hello Worlds!")

function getComputerChoice(){
    let choice = 100 * Math.random()
    if (choice > 66){
        return "rock"
    } else if (choice > 33) {
        return "paper"
    } else 
        return "scissors"

}
console.log(getComputerChoice())

function getHumanChoice(){
    const moveButton = document.querySelector("#moveButton")
    const log = document.querySelector("#log");

    moveButton.addEventListener("click", () => {
    let move = prompt("Choose rock, paper, or scissors.");

    if (move.toLowerCase() === "rock") {
        log.innerText = "You chose rock!";
    } else if (move.toLowerCase() === "paper"){
        log.innerText = "You chose paper!";
    } else if (move.toLowerCase() === "scissors") {
        log.innerText = "You chose scissors!";
    } else {
        log.innerText = "Invalid Input";
        }
    });

}

console.log(getHumanChoice())

