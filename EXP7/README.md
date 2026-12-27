# Experiment 7: MongoDB Database and Collection Setup

## Interactive `mongosh` Commands (for Lab Session / Screenshots)

Start MongoDB locally and open `mongosh`, then run:

```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
})
show dbs
show collections
db.students.find()
```

## Run Script Directly

```powershell
mongosh --file setup.js
```
