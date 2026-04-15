// Name: Daniel Rose
const readlineSync = require('readline-sync');

let input = readlineSync.question('Enter a string: ');
let lowerInput = input.toLowerCase();
let counts = {};
let firstRepeated = null;

// Count letter frequencies a-z only
for (let i = 0; i < lowerInput.length; i++) {
  let ch = lowerInput[i];

  if (ch >= 'a' && ch <= 'z') {
    if (counts[ch]) {
      counts[ch]++;
    } else {
      counts[ch] = 1;
    }
  }
}

// Find first repeated letter
for (let i = 0; i < lowerInput.length; i++) {
  let ch = lowerInput[i];

  if (ch >= 'a' && ch <= 'z' && counts[ch] > 1) {
    firstRepeated = ch;
    break;
  }
}

console.log('Letter frequencies:');

for (let i = 0; i < lowerInput.length; i++) {
  let ch = lowerInput[i];

  if (ch >= 'a' && ch <= 'z' && counts[ch] !== 0) {
    console.log(ch + ': ' + counts[ch]);
    counts[ch] = 0;
  }
}

if (firstRepeated !== null) {
  console.log('First repeated letter: ' + firstRepeated);
} else {
  console.log('First repeated letter: none');
}