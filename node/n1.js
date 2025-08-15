// 1. Write a Node.js program that defines a function add(a, b, callback) which adds two
// numbers and returns the result via a callback. Chain this with another callback to
// multiply the result by 10 and log it. Finally, use fs.readFile() to read and display the
// contents of a file named info.txt.


const fs = require('fs');

function add(a, b, callback) {
  const sum = a + b;
  callback(sum);
}

function multiplyBy10(value, callback) {
  const multiplied = value * 10;
  callback(multiplied);
}

function logResult(value) {
  console.log("Final result:", value);
}

add(10, 20, (sum) => {
  multiplyBy10(sum, (result) => {
    logResult(result);

    fs.readFile('info.txt', 'utf8', (err, data) => {
      if (err) {
        console.error("Error reading file:", err);
        return;
      }
      console.log("Contents of info.txt:", data);
    });
  });
});
