const prompt = require('prompt-sync')();

let number1 = prompt("Insert the first number ");
let number2 = prompt("Insert the second number ");

let number1Int = parseInt(number1, 10);
let number2Int = parseInt(number2, 10);

while(isNaN(number1Int) || isNaN(number2Int))
{
    console.log("Enter valid values for both input")
    number1 = prompt("Insert the first number ");
    number2 = prompt("Insert the second number ");

    number1Int = parseInt(number1, 10);
    number2Int = parseInt(number2, 10);
}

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



