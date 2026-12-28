# Experiment 10: Version Control and GitHub Submission

- **Course Outcome:** CO5
- **Knowledge Level:** K6

## Aim
To initialize and manage a Git repository for the Express + MongoDB Student REST API project with a proper `README.md`, `.gitignore`, and clean folder structure, and push the code to GitHub without exposing secrets (`node_modules/` or `.env`).

## Repository Details
- **GitHub Repository:** `https://github.com/rajsingh0192/FSD-Workshop-I-Experiments-.git`
- **Branch:** `main`
- **API Project Referenced:** [`../Experiment-09-REST-API`](../Experiment-09-REST-API)

## Key Concepts
- **Repository:** Tracks project files and full commit history.
- **Commit:** A snapshot of staged changes with a descriptive message.
- **Branch:** An independent line of development (`main` is the default branch).
- **Remote (`origin`):** The hosted GitHub repository where local commits are pushed.
- **`.gitignore`:** Prevents committing `node_modules/`, `.env`, logs, and build artifacts.

## Clean Folder Structure (Student REST API)
```text
Experiment-09-REST-API/
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example        # Safe template (no real passwords or secrets)
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Security Verification
- `.env` and `node_modules/` are excluded via root and project `.gitignore` files.
- Only `.env.example` (placeholder URI/port) is tracked in Git.
- Every experiment (1 through 10) has its own sequential commit in `git log`.

## Steps to Run / Verify
```bash
git status
git remote -v
git log --oneline
git ls-files | grep -E "(\.env$|node_modules)"   # Should return nothing
```

## Result
Successfully pushed the Express + MongoDB project and all prior experiments sequentially to GitHub with clean folder organization, complete documentation, and zero leaked secrets or `node_modules`.

## Output Screenshot
![Experiment 10 Git & GitHub Output](../output/Experiment-10.png)
