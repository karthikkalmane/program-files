// 6. Write a program to write &quot;Welcome to Node.js&quot; into a file named welcome.txt, and read
// the content of welcome.txt and log it using a callback.

const fs = require('fs');

// Write to welcome.txt
fs.writeFile('welcome.txt', 'Welcome to Node.js', (err) => {
  if (err) {
    console.error('Error writing to file:', err);
    return;
  }
  console.log('File written successfully!');

  // Read from welcome.txt after writing is done
  fs.readFile('welcome.txt', 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading the file:', err);
      return;
    }
    console.log('File content:', data);
  });
});