function generateRandomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

function getPlayerGuess() {
    let guess;

    while (true) {
        const input = prompt("Enter your guess (1-100):");

        if (input === null) {
            console.log("Game cancelled.");
            return null;
        }

        guess = parseInt(input, 10);

        if (!isNaN(guess) && guess >= 1 && guess <= 100) {
            return guess;
        }

        console.log("Invalid input. Please enter a whole number between 1 and 100.");
    }
}

function checkGuess(playerGuess, correctNumber) {
    if (playerGuess < correctNumber) {
        return "Too low!";
    }

    if (playerGuess > correctNumber) {
        return "Too high!";
    }

    return "Correct!";
}

function calculateScore(attempts, won) {
    if (!won) {
        return 0;
    }

    const maxAttempts = 10;
    return (maxAttempts - attempts + 1) * 10;
}

function game() {
    const correctNumber = generateRandomNumber();
    const maxAttempts = 10;
    let attempts = 0;
    let won = false;

    console.log("Welcome to the Number Guessing Game!");
    console.log("Guess the number between 1 and 100. You have up to 10 attempts.");

    while (attempts < maxAttempts) {
        attempts++;

        console.log(`Attempt ${attempts} of ${maxAttempts}`);

        const playerGuess = getPlayerGuess();

        if (playerGuess === null) {
            console.log("You gave up. The evil AI wins!");
            console.log(`Attempts used: ${attempts - 1}`);
            console.log(`Score: ${calculateScore(attempts - 1, false)}`);
            return;
        }

        const result = checkGuess(playerGuess, correctNumber);
        console.log(result);

        if (result === "Correct!") {
            won = true;
            break;
        }
    }

    if (won) {
        console.log("You defeated the evil AI! You guessed the number!");
    } else {
        console.log(`You lost! The correct number was ${correctNumber}.`);
    }

    console.log(`Attempts used: ${attempts}`);
    console.log(`Score: ${calculateScore(attempts, won)}`);
}

game();
