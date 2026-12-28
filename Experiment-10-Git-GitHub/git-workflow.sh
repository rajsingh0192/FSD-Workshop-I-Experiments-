#!/usr/bin/env bash
# Experiment 10: Standard Git & GitHub Workflow Commands

# 1. Check Git version and identity
git --version
git config --global --list

# 2. Initialize local repository and branch
git init
git checkout -b main

# 3. Stage files (while .gitignore excludes node_modules/ and .env)
git status
git add .

# 4. Commit changes with a clear message
git commit -m "Experiment 09: REST API using Express and MongoDB"

# 5. Connect remote GitHub repository and push
git remote add origin https://github.com/rajsingh0192/FSD-Workshop-I-Experiments-.git
git push -u origin main

# 6. Inspect commit history and tracked files
git log --oneline -n 15
git ls-files
