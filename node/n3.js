// 3. Create an event emitter that emits a greet event and logs a message, and emit a login event
// with a username and log &quot;&lt;username&gt; has logged in&quot;.

const EventEmitter = require('events');
const emitter = new EventEmitter();

// Listener for 'greet' event
emitter.on('greet', () => {
  console.log('Hello! Welcome to Node.js Events.');
});

// Listener for 'login' event with username
emitter.on('login', (username) => {
  console.log(`${username} has logged in`);
});

// Emit 'greet' event
emitter.emit('greet');

// Emit 'login' event with username 'John'
emitter.emit('login', 'John');
