// 4. Create a buffer from the string &quot;Node.js&quot; and print it in hexadecimal form, then modify
// the first letter of the buffer from &quot;N&quot; to &quot;C&quot; and print the result.

const buffer = Buffer.from('Node.js');
console.log('Hexadecimal form:', buffer.toString('hex'));

buffer[0] = 67 // Replace 'N' with 'C'
console.log('Modified Buffer:', buffer.toString());