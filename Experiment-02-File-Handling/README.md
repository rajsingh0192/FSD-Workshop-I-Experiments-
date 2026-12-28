# Experiment 02: File Handling Using the Node.js `fs` Module

- **Course Outcome:** CO2
- **Knowledge Level:** K3

## Aim
To perform asynchronous Create, Read, Update, and Delete (CRUD) operations on both files and directories using Node.js promise-based `fs/promises` module with proper `try/catch` error handling.

## Files
- `file-crud.js` — Demonstrates file CRUD (`writeFile`, `readFile`, `appendFile`, `unlink`) and directory CRUD (`mkdir`, `readdir`, `rename`, `rm`).
- `package.json` — Project metadata and start script.

## Steps to Run
```bash
cd Experiment-02-File-Handling
node file-crud.js
```

## Result
Successfully created, read, updated (appended), and deleted `notes.txt`, and verified its removal. Also created, listed, renamed, and deleted a temporary directory (`demo-dir`) using `fs/promises` inside a `try/catch` block.

## Output Screenshot
![Experiment 02 Output](../output/Experiment-02.png)
