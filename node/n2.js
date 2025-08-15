// 2. Create a countdown timer using setTimeout(), use setTimeout() and console.log() to
// demonstrate asynchronous behaviour, and add another setTimeout with 1000ms execute.

console.log("Countdown starts:");

setTimeout(() => { console.log("3"); }, 1000);
setTimeout(() => { console.log("2"); }, 2000);
setTimeout(() => { console.log("1"); }, 3000);
setTimeout(() => { console.log("Go!"); }, 4000);

console.log("Start");

setTimeout(() => { console.log("Async Task A after 1000ms"); }, 1000);
setTimeout(() => { console.log("Async Task B after 500ms"); }, 500);

console.log("End");