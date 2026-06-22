const prompt = require('prompt-sync')();

let number1 = prompt("Insert the first number ");
let number2 = prompt("Insert the second number ");

let number1Int = parseInt(number1, 10);
let number2Int = parseInt(number2, 10);

if(isNaN(number1Int) || isNaN(number2Int))
    {
        prompt("Enter valid number")
    }
else
    {
        if( number1Int > number2Int )
        {
            console.log(number1Int + ' is greater than ' + number2Int);
        }
        if(number1Int == number2Int)
        {
            console.log((number1Int + ' is equal to ' + number2Int))
        }
        if( number1Int < number2Int )
        {
            console.log(number1Int + ' is lower than ' + number2Int);
        }
    }



