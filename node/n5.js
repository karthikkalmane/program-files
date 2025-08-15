// 5. Use a readable stream to read data.txt and log chunks to the console, and explain the
// benefit of using streams instead of fs.readFile().

const fs = require('fs');

const readStream = fs.createReadStream('data.txt', 'utf8');

readStream.on('data', (chunk) => {
  console.log('Chunk:', chunk);
});

readStream.on('end', () => {
  console.log('Finished reading.');
});

readStream.on('error', (err) => {
  console.error('Error reading file:', err);
});