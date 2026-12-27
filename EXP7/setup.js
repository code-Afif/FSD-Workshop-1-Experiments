// Experiment 7: MongoDB Database and Collection Setup
// Run with: mongosh --file setup.js

// 1. Switch to (or create) the studentDB database
const studentDB = db.getSiblingDB("studentDB");
print("Switched to db: " + studentDB.getName());

// 2. Create the 'students' collection
const collectionResult = studentDB.createCollection("students");
print("createCollection('students'):");
printjson(collectionResult);

// 3. Insert at least one sample student document so the database persists
const insertResult = studentDB.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
});
print("insertOne():");
printjson(insertResult);

// 4. Display available databases and collections
print("Available databases:");
printjson(db.getMongo().getDBNames());

print("Collections in studentDB:");
printjson(studentDB.getCollectionNames());

// 5. Retrieve and display all documents in students
print("Documents in studentDB.students:");
printjson(studentDB.students.find().toArray());
