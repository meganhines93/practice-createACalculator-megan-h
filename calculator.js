const input = require('readline-sync');
let isValidInput = false;
console.log("Choose a number (1-6)")
while (!isValidInput) {const operation = input.question(`Which operation do you want to do? 
    - 1: Find Absolute Value
    - 2: Find Power
    - 3: Find Square Root
    - 4: Find Max and Min
    - 5: Random Number Generator
    - 6: 2 Decimal Rounding

    `);

for (const char of operation){
    if ((char >= '1') && (char <= '6')) {
        isValidInput = true;
    } else {console.log("Input was not accepted, please enter a number between 1 and 6. ")}
}
// Absolute Value Calculation: Given any number, return its absolute value.
if (operation === "1") {
    console.log(`You Choose Find Absolute Value
        `)
    const absoluteNumberInsert = input.question(`Insert a number to find the absolute value: 
        `);
        let absoluteAnswer = Math.abs(absoluteNumberInsert);
        console.log(`The absolute value of ${absoluteNumberInsert} is ${absoluteAnswer}.`);
} else if 
// Power Calculation: Calculate and return the value of a base raised to a specific power.
    (operation === "2") {
        console.log(`You Choose Find Power
            `)
        const powerBaseInsert = input.question(`Insert a base number:  
            `);
        const powerExponentInsert = input.question(`Insert an exponent number: `)
            let powerAnswer = Math.pow(powerBaseInsert,powerExponentInsert);
            console.log(`${powerBaseInsert} to the power of ${powerExponentInsert} is ${powerAnswer}.`);
} else if
// Square Root Finder: Calculate the square root of a number.
    (operation === "3"){
        console.log(`You Choose Find Square Root
            `);
        const squareRootNumberInsert = input.question(`Insert a number to find the square root of:
            `);
        let squareRootAnswer = Math.sqrt(squareRootNumberInsert);
        console.log(`The square root of ${squareRootNumberInsert} is ${squareRootAnswer}.`);
    } else if
// Maximum and Minimum Finder: From a given set of numbers, determine the largest and smallest values.
    (operation === "4"){
        console.log(`You Choose Find Max and Min
            `);
        const maxMinValueListInsert = input.question(`Insert a string of numbers separated by commas:
            `);
        let numbers = maxMinValueListInsert.split(",").map(Number);

        let maxNumAnswer = Math.max(...numbers);
        let minNumAnswer = Math.min(...numbers);
        console.log(`In the provided string, the maximum number is ${maxNumAnswer} and the minimum number is ${minNumAnswer}.`);

    } else if
// Random Number Generator: Generate a random integer within a specified range.
    (operation === "5"){
        console.log(`You Choose Random Number Generator
            `)
        const firstRandomNumInsert = input.question(`Insert first number: `);
        const secondRandomNumInsert = input.question(`Insert second number: `);
        let randomNumberAnswer =
            Math.floor(Math.random() *
            (secondRandomNumInsert - firstRandomNumInsert + 1))
            + Number(firstRandomNumInsert);
        console.log(`A random number between ${firstRandomNumInsert} and ${secondRandomNumInsert} is ${randomNumberAnswer}.`)
    } else if
// Custom Rounding: Round a number to a specified number of decimal places.
    (operation === "6"){
        console.log(`You Choose 2 Decimal Rounding
            `)
        const customRoundingInsert = input.question(`Insert a number with decimals greater than 2
            `)
        let customRoundingAnswer = Math.round(customRoundingInsert*100)/100;
        console.log(`${customRoundingInsert} rounds to ${customRoundingAnswer}.`);
    } 
}
