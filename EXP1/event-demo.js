// Experiment 1: Node.js Event-Driven Programming and Event Loop

// 1. Import the EventEmitter class from the built-in 'events' module
const EventEmitter = require("events");

// --- Part 1: Custom EventEmitter ("greet" and "exit") ---
const customEmitter = new EventEmitter();

// Register a listener for the "greet" event
customEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

// Register a listener for the "exit" event
customEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

// Emit the custom events
customEmitter.emit("greet", "Student");
customEmitter.emit("exit", 0);

// --- Part 2: Simulate DOM-like Event Handling ("click") ---
const button = new EventEmitter();

// Register multiple listeners on the same "click" event
button.on("click", () => {
  console.log("Listener 1: button clicked");
});

button.on("click", () => {
  console.log("Listener 2: update interface");
});

// Emit the "click" event to trigger both listeners
button.emit("click");

// --- Part 3: Visualize the Node.js Event Loop ---
console.log("1. Synchronous start");

// Scheduled in the timers phase
setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

// Scheduled in the check phase
setImmediate(() => {
  console.log("4. setImmediate callback");
});

// Scheduled in the nextTick queue (runs immediately after current operation, before event loop phases)
process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

console.log("5. Synchronous end");
