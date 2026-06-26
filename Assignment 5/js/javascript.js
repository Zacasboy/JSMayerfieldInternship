function computerPlay() {
    const choices = ["Rock", "Paper", "Scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function playRound(playerSelection, computerSelection) {
    const player = playerSelection.trim().toLowerCase();
    const computer = computerSelection.toLowerCase();

    const formatChoice = (choice) => {
        return choice.charAt(0).toUpperCase() + choice.slice(1);
    };

    const playerChoice = formatChoice(player);
    const computerChoice = formatChoice(computer);

    if (player === computer) {
        return `It's a tie! Both chose ${playerChoice}.`;
    }

    const winningPlays = {
        rock: "scissors",
        paper: "rock",
        scissors: "paper"
    };

    if (winningPlays[player] === computer) {
        return `You Win! ${playerChoice} beats ${computerChoice}`;
    }

    return `You Lose! ${computerChoice} beats ${playerChoice}`;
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
