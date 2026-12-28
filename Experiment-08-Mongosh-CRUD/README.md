# Experiment 08: MongoDB CRUD Operations Using `mongosh`

- **Course Outcome:** CO4
- **Knowledge Level:** K3

## Aim
To perform Create, Read, Update, and Delete operations on `studentDB.students` using `mongosh`: insert five student records, query students older than 20 using `$gt`, update a student's age using `$set`, and delete one student.

## Files
- `crud-operations.js` — `mongosh` script demonstrating `insertMany()`, `find({ age: { $gt: 20 } })`, `updateOne()` with `$set`, and `deleteOne()`.
- `.env.example` — Sample MongoDB connection URI variable.

## Steps to Run
Ensure MongoDB (`mongod`) is running locally on `127.0.0.1:27017`:
```bash
cd Experiment-08-Mongosh-CRUD
mongosh --file crud-operations.js
```

## Result
Successfully inserted five student records, retrieved the three students older than 20 (`Diya`, `Kabir`, `Rohan`), updated `CSE102` (`Diya`) age from `21` to `22` using `$set`, deleted `CSE104` (`Meera`), and verified that four documents remain in `studentDB.students`.

## Output Screenshot
![Experiment 08 Output](../output/Experiment-08.png)
