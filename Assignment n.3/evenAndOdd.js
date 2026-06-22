const prompt = require('prompt-sync')();

let number = prompt("Insert a number ");

try
{
    let number1Int = parseInt(number, 10);
}
catch
{
    console.log("Invalid value")
}

if(number%2==0)
    {
        console.log(number + " is even")
    }
else
    {
        console.log(number + " is odd")
    }