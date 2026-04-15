// Name: Daniel Rose
const readlineSync = require('readline-sync');

let n = parseInt(readlineSync.question('Enter how many Fibonacci numbers to generate: '));

while (isNaN(n) || n <= 0) {
  n = parseInt(readlineSync.question('Invalid input. Enter a number greater than 0: '));
}

let fib = [];

if (n >= 1) {
  fib.push(0);
}
if (n >= 2) {
  fib.push(1);
}

for (let i = 2; i < n; i++) {
  fib.push(fib[i - 1] + fib[i - 2]);
}

let oddFib = [];

for (let i = 0; i < fib.length; i++) {
  if (fib[i] % 2 !== 0) {
    oddFib.push(fib[i]);
  }
}

console.log('Full sequence: [' + fib.join(', ') + ']');
console.log('Odd Fibonacci numbers: [' + oddFib.join(', ') + ']');