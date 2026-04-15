// Name: Daniel Rose
const readlineSync = require('readline-sync');

// Fixed: converted input from string to integer using parseInt
let start = parseInt(readlineSync.question("Enter start number: "));

// Fixed: converted input from string to integer using parseInt
let end = parseInt(readlineSync.question("Enter end number: "));

let count = 0;

for (let i = start; i <= end; i++) {
  // Fixed: used modulus operator (%) to check if a number is even
  if (i % 2 === 0) {
    // Fixed: changed =+ to += so count increases correctly
    count += 1;
  }
}

console.log("Even numbers between " + start + " and " + end + ": " + count);