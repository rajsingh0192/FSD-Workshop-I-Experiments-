// Experiment 07: MongoDB Database and Collection Setup
// Run with: mongosh --file setup-studentdb.js

const studentDB = db.getSiblingDB("studentDB");

print("Switched to database: " + studentDB.getName());

// Drop existing students collection for a clean, repeatable demo run
studentDB.students.drop();

// Create the students collection explicitly
const createRes = studentDB.createCollection("students");
print("db.createCollection('students'):");
printjson(createRes);

// Insert a sample document so studentDB is persisted and visible in show dbs
const insertRes = studentDB.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE",
});
print("\ndb.students.insertOne(...):");
printjson(insertRes);

// Inspect collections and documents
print("\nCollections in studentDB:");
printjson(studentDB.getCollectionNames());

print("\nDocuments in studentDB.students:");
printjson(studentDB.students.find().toArray());

print("\nDatabases on MongoDB server:");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));
