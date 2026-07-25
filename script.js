// game variables

//stores the randomly generated lucky number
let luckyNumber;

// stores the maximum number based on difficulty
let maxNumber = 100;

// starting score
let score = 100;

// number of attempts remaining
let attempts = 10;

// stores every previous guess
let guessHistory = [];

// stores leaderboard data
let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

// html elements

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");

const hintBtn = document.getElementById("hintBtn");
const newGameBtn = document.getElementById("newGameBtn");

const difficulty = document.getElementById("difficulty");

const message = document.getElementById("message");

const scoreDisplay = document.getElementById("score");
const attemptsDisplay = document.getElementById("attempts");
const rangeDisplay = document.getElementById("range");

const guessHistoryDisplay = document.getElementById("guessHistory");

const leaderboardDisplay = document.getElementById("leaderboard");

// start game

startGame();

// event listeners

// guess button
guessBtn.addEventListener("click", makeGuess);

// press enter to guess
guessInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        makeGuess();

    }

});

// difficulty changed
difficulty.addEventListener("change", function () {

    startGame();

});

// hint button
hintBtn.addEventListener("click", giveHint);

// new game button
newGameBtn.addEventListener("click", startGame);

// start a new game

function startGame() {

    // reset score
    score = 100;

    // reset previous guesses
    guessHistory = [];

    // determine difficulty
    switch (difficulty.value) {

        case "easy":

            maxNumber = 100;
            attempts = 10;

            break;

        case "medium":

            maxNumber = 500;
            attempts = 8;

            break;

        case "hard":

            maxNumber = 1000;
            attempts = 6;

            break;

    }

    // generate a random lucky number
    luckyNumber = Math.floor(Math.random() * maxNumber) + 1;

    // reset displays
    scoreDisplay.textContent = score;

    attemptsDisplay.textContent = attempts;

    rangeDisplay.textContent = `1 - ${maxNumber}`;

    guessHistoryDisplay.textContent = "No guesses yet.";

    message.textContent = "🍀 Good luck! Start guessing.";

    guessInput.value = "";

    // load leaderboard
    displayLeaderboard();

}

// main guess function

function makeGuess() {

    // convert input into a number
    const guess = Number(guessInput.value);

    // validate input
    if (isNaN(guess) || guess < 1 || guess > maxNumber) {

        message.textContent =
            `Please enter a number between 1 and ${maxNumber}.`;

        return;

    }

    // prevent duplicate guesses
    if (guessHistory.includes(guess)) {

        message.textContent =
            "You've already guessed that number.";

        return;

    }

    // save guess
    guessHistory.push(guess);

    // display guess history
    guessHistoryDisplay.textContent =
        guessHistory.join(", ");

    // lose attempt
    attempts--;

    attemptsDisplay.textContent = attempts;

    // lose score
    score = Math.max(score - 10, 0);

    scoreDisplay.textContent = score;

    // correct guess
    if (guess === luckyNumber) {

        playerWon();

        return;

    }

    // too low
    if (guess < luckyNumber) {

        message.textContent =
            "⬆️ Too low! Try a higher number.";

    }

    // too high
    else {

        message.textContent =
            "⬇️ Too high! Try a lower number.";

    }

    // out of attempts
    if (attempts === 0) {

        playerLost();

    }

    guessInput.value = "";

    guessInput.focus();

}

// player wins

function playerWon() {

    message.textContent =
        `🎉 Congratulations! ${luckyNumber} was the lucky number!`;

    // disable guessing
    guessBtn.disabled = true;
    guessInput.disabled = true;

    // ask for player's name
    const playerName = prompt(
        "You made the leaderboard!\nEnter your name:"
    );

    // save score if a name was entered
    if (playerName !== null && playerName.trim() !== "") {

        leaderboard.push({
            name: playerName.trim(),
            score: score
        });

        // sort highest scores first
        leaderboard.sort((a, b) => b.score - a.score);

        // keep only the top 10 scores
        leaderboard = leaderboard.slice(0, 10);

        // save leaderboard
        localStorage.setItem(
            "leaderboard",
            JSON.stringify(leaderboard)
        );

    }

    displayLeaderboard();

}

// player loses

function playerLost() {

    message.textContent =
        `💔 Game Over! The lucky number was ${luckyNumber}.`;

    guessBtn.disabled = true;
    guessInput.disabled = true;

}

// hint system

function giveHint() {

    // Don't give hints after the game ends
    if (attempts <= 0 || guessBtn.disabled) {

        return;

    }

    // small score penalty
    score = Math.max(score - 5, 0);

    scoreDisplay.textContent = score;

    // even / odd hint
    if (luckyNumber % 2 === 0) {

        message.textContent =
            "💡 Hint: The lucky number is EVEN.";

    }

    else {

        message.textContent =
            "💡 Hint: The lucky number is ODD.";

    }

}

// display leaderboard

function displayLeaderboard() {

    leaderboardDisplay.innerHTML = "";

    // no scores yet
    if (leaderboard.length === 0) {

        leaderboardDisplay.innerHTML =
            "<li>No scores yet.</li>";

        return;

    }

    leaderboard.forEach(function(player) {

        const listItem = document.createElement("li");

        listItem.textContent =
            `${player.name} — ${player.score}`;

        leaderboardDisplay.appendChild(listItem);

    });

}

// reset buttons

// every new game should re-enable the controls
function resetControls() {

    guessBtn.disabled = false;

    guessInput.disabled = false;

    hintBtn.disabled = false;

}

// helper functions

// returns a random integer between the minimum and maximum values
function getRandomNumber(min, max) {

    return Math.floor(Math.random() * (max - min + 1)) + min;

}

// formats the score
function updateScoreDisplay() {

    scoreDisplay.textContent = score;

}

// updates the attempts display
function updateAttemptsDisplay() {

    attemptsDisplay.textContent = attempts;

}

// clears the guess input and places the cursor back inside it
function clearInput() {

    guessInput.value = "";

    guessInput.focus();

}

// keyboard accessibility

// allows esc to quickly start a new game
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        startGame();

    }

});

// initial Setup

// load any saved leaderboard when the page first opens
displayLeaderboard();

// ensure controls are enabled
resetControls();

// make sure displays are current
updateScoreDisplay();
updateAttemptsDisplay();

// cursor starts in the input field
guessInput.focus();

// end of Lucky Number