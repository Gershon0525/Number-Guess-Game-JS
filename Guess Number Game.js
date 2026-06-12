let gameResult = document.getElementById("gameResult");
let userInput = document.getElementById("userInput");
let randomNumber = Math.ceil(Math.random() * 100);
console.log(randomNumber);

function checkGuess() {
    let guessNumber = parseInt(userInput.value);
    console.log(guessNumber);
    if (guessNumber > randomNumber) {
        gameResult.textContent = "Too high! Try again";
        gameResult.style.backgroundColor = "#1e217c";
    } else if (guessNumber < randomNumber) {
        gameResult.textContent = "Too less! Try again";
        gameResult.style.backgroundColor = "1e217c";
    } else if (guessNumber === randomNumber) {
        gameResult.textContent = "Congratulations!";
        gameResult.style.backgroundColor = "green";
    }
}