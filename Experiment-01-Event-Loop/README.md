# Experiment 01: Node.js Event-Driven Programming and Event Loop

- **Course Outcome:** CO1
- **Knowledge Level:** K2

## Aim
To create a custom `EventEmitter` that triggers `greet` and `exit` events, simulate DOM-like event handling in Node.js using the built-in `events` module, and visualize the Node.js event loop execution order using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Files
- `event-demo.js` — Demonstrates custom event emitters, multi-listener click simulation, and event loop scheduling.
- `package.json` — Project metadata and start script.

## Steps to Run
```bash
cd Experiment-01-Event-Loop
node event-demo.js
```

## Result
Successfully created custom `EventEmitter` instances for `greet`, `exit`, and DOM-like `click` events. Running `event-demo.js` multiple times confirmed that synchronous logs execute first, followed by `process.nextTick()`, and then `setTimeout(0)` and `setImmediate()` (whose relative order from the main module may vary between runs).

## Output Screenshot
![Experiment 01 Output](../output/Experiment-01.png)
