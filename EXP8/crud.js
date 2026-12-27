// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run with: mongosh --file crud.js

const studentDB = db.getSiblingDB("studentDB");

// Reset collection so this script produces deterministic output on repeated runs
studentDB.students.deleteMany({});

// 1. Insert five student documents using insertMany()
const insertResult = studentDB.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);
print("After insertMany():");
printjson(insertResult);

// 2. Display all student records
print("All students:");
printjson(studentDB.students.find().toArray());

// 3. Find students older than 20 using $gt
print("Query: db.students.find({ age: { $gt: 20 } })");
printjson(studentDB.students.find({ age: { $gt: 20 } }).toArray());

// 4. Update one student's age using updateOne() and $set
const updateResult = studentDB.students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);
print("After updateOne():");
printjson(updateResult);

// 5. Verify the updated document using findOne()
print("Updated document:");
printjson(studentDB.students.findOne({ rollNo: "CSE102" }));

// 6. Verify target student before deletion, then delete using deleteOne()
print("Student selected for deletion:");
printjson(studentDB.students.findOne({ rollNo: "CSE104" }));

const deleteResult = studentDB.students.deleteOne({ rollNo: "CSE104" });
print("After deleteOne():");
printjson(deleteResult);

// 7. Verify remaining records
const remaining = studentDB.students.find().toArray();
print("Remaining students (" + remaining.length + " documents):");
printjson(remaining);
