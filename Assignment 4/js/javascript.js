function generateRandomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

function getPlayerGuess() {
    let guess;
    let inputStatus = "invalid";

    while (inputStatus === "invalid") {
        const input = prompt("Enter your guess (1-100):");

        if (input === null) {
            console.log("Game cancelled.");
            return null;
        }

        guess = parseInt(input, 10);

        if (isNaN(guess) || guess < 1 || guess > 100) {
            console.log("Invalid input. Please enter a whole number between 1 and 100.");
        } else {
            inputStatus = "valid";
        }
    }

    return guess;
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

function calculateScore(attempts, gameStatus) {
    if (gameStatus !== "won") {
        return 0;
    }

    const maxAttempts = 10;
    return (maxAttempts - attempts + 1) * 10;
}

function game() {
    const correctNumber = generateRandomNumber();
    const maxAttempts = 10;
    let attempts = 0;
    let gameStatus = "playing";
    console.log("Welcome to the Number Guessing Game!");
    console.log("Guess the number between 1 and 100. You have up to 10 attempts.");

    while (attempts < maxAttempts && gameStatus === "playing") {
        attempts++;

        console.log(`Attempt ${attempts} of ${maxAttempts}`);

        const playerGuess = getPlayerGuess();

        if (playerGuess === null) {
            gameStatus = "cancelled";
            break;
        }

        const result = checkGuess(playerGuess, correctNumber);
        console.log(result);

        if (result === "Correct!") {
            gameStatus = "won";
        }
    }

    if (gameStatus === "playing") {
        gameStatus = "lost";
    }

    if (gameStatus === "won") {
        console.log("You defeated the evil AI! You guessed the number!");
    } else if (gameStatus === "lost") {
        console.log(`You lost! The correct number was ${correctNumber}.`);
    } else if (gameStatus === "cancelled") {
        console.log("You gave up. The evil AI wins!");
    }

    const attemptsUsed = gameStatus === "cancelled" ? attempts - 1 : attempts;

    console.log(`Attempts used: ${attemptsUsed}`);
    console.log(`Score: ${calculateScore(attemptsUsed, gameStatus)}`);
}

game();
