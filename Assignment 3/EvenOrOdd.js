// Function to check if a number is even or odd
function checkEvenOrOdd() {
    // Take input from the user via a prompt dialog box
    let userInput = prompt("Please enter an integer:");

    // Convert the input string into an integer
    let number = parseInt(userInput);

    // Validate if the input is actually a valid number
    if (isNaN(number)) {
        console.log("That's not a valid integer! Please refresh and try again.");
        alert("That's not a valid integer! Please refresh and try again.");
        return;
    }

    // Check if the remainder is 0 when divided by 2
    if (number % 2 === 0) {
        console.log(`${number} is an EVEN number.`);
        alert(`${number} is an EVEN number.`);
    } else {
        console.log(`${number} is an ODD number.`);
        alert(`${number} is an ODD number.`);
    }
}

// Run the function
checkEvenOrOdd();