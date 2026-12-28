// Experiment 08: MongoDB CRUD Operations Using mongosh
// Run with: mongosh --file crud-operations.js

const studentDB = db.getSiblingDB("studentDB");
const students = studentDB.students;

// Reset collection for a clean demonstration
students.deleteMany({});

// 1. CREATE: Insert five student records using insertMany()
const insertResult = students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" },
]);
print("1. insertMany() result:");
printjson({
  acknowledged: insertResult.acknowledged,
  insertedCount: Object.keys(insertResult.insertedIds).length,
});

// 2. READ: Find all students older than 20 using $gt
print("\n2. Students older than 20 (age: { $gt: 20 }):");
printjson(students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());

// 3. UPDATE: Update Diya's age (CSE102) using $set
const updateResult = students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);
print("\n3. updateOne() result:");
printjson(updateResult);

print("Updated document (CSE102):");
printjson(students.findOne({ rollNo: "CSE102" }, { _id: 0 }));

// 4. DELETE: Delete one student (CSE104 - Meera)
const deleteResult = students.deleteOne({ rollNo: "CSE104" });
print("\n4. deleteOne() result:");
printjson(deleteResult);

// 5. VERIFY: Show remaining documents
print("\n5. Final remaining documents (" + students.countDocuments() + "):");
printjson(students.find({}, { _id: 0 }).toArray());
