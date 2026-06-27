function computerPlay() {
    const choices = ["Rock", "Paper", "Scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function playRound(playerSelection, computerSelection) {
    const player = playerSelection.trim().toLowerCase();
    const computer = computerSelection.trim().toLowerCase();

    if (player === computer) {
        return "It's a tie! Both chose the same.";
    }

    if (player === "rock" && computer === "scissors") {
        return "You Win! Rock beats Scissors";
    }
    if (player === "rock" && computer === "paper") {
        return "You Lose! Paper beats Rock";
    }
    if (player === "paper" && computer === "scissors") {
        return "You Lose! Scissors beats Paper";
    }
    if (player === "scissors" && computer === "rock") {
        return "You Lose! Rock beats Scissors";
    }
    if (player === "paper" && computer === "rock") {
        return "You Win! Paper beats Rock";
    }
    if (player === "scissors" && computer === "paper") {
        return "You Win! Scissors beats Paper";
    }
}

function getPlayerSelection() {
    while (true) {
        const input = prompt("Choose Rock, Paper, or Scissors:");

        if (input === null) {
            return null;
        }

        const choice = input.trim().toLowerCase();

        if (choice === "rock" || choice === "paper" || choice === "scissors") {
            return choice;
        }

        console.log("Invalid choice. Please enter Rock, Paper, or Scissors.");
    }
}

function game() {
    let playerScore = 0;
    let computerScore = 0;

    console.log("The evil AI has challenged you to Rock, Paper, Scissors!");
    console.log("Win 3 out of 5 rounds to save the world. Good luck!");

    for (let i = 0; i < 5; i++) {
        console.log(`--- Round ${i + 1} of 5 ---`);

        let playerSelection = getPlayerSelection();

        if (playerSelection === null) {
            console.log("You fled from battle. The evil AI wins by default!");
            return;
        }

        const computerSelection = computerPlay();
        const result = playRound(playerSelection, computerSelection);

        console.log(`Computer chose: ${computerSelection}`);
        console.log(result);

        if (result.startsWith("You Win")) {
            playerScore++;
        } else if (result.startsWith("You Lose")) {
            computerScore++;
        }

        console.log(`Score - You: ${playerScore} | Computer: ${computerScore}`);
    }

    console.log("--- Final Results ---");

    if (playerScore > computerScore) {
        console.log(`Victory! You beat the evil AI ${playerScore} to ${computerScore}!`);
    } else if (computerScore > playerScore) {
        console.log(`Defeat! The evil AI wins ${computerScore} to ${playerScore}.`);
    } else {
        console.log(`It's a draw! Both scored ${playerScore} points.`);
    }
}

game();
