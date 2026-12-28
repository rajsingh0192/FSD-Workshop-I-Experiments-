# Experiment 07: MongoDB Database and Collection Setup

- **Course Outcome:** CO4
- **Knowledge Level:** K3

## Aim
To connect to MongoDB using `mongosh`, create a database named `studentDB` with a collection named `students`, insert a sample student document, and verify persistence.

## Files
- `setup-studentdb.js` — `mongosh` script that switches to `studentDB`, creates `students`, inserts one sample student, and lists collections/databases.
- `.env.example` — Sample MongoDB connection URI variable (no real credentials).

## Steps to Run
Ensure MongoDB (`mongod`) is running locally on `127.0.0.1:27017` (or pass your Atlas URI):
```bash
cd Experiment-07-MongoDB-Setup
mongosh --file setup-studentdb.js
```
Or interactively inside `mongosh`:
```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({ rollNo: "CSE001", name: "Aarav Sharma", age: 20, branch: "CSE" })
db.students.find()
show dbs
```

## Result
Successfully connected to local MongoDB (v9.0.2) via `mongosh`, created the `studentDB` database and `students` collection, inserted a sample student record, and verified it using `find()` and `listDatabases`.

## Output Screenshot
![Experiment 07 Output](../output/Experiment-07.png)
