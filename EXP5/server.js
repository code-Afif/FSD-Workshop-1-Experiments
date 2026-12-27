// Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

const http = require("http");

const PORT = 3000;

// In-memory array of student records
let students = [{ id: 1, name: "Aarav", age: 20 }];

// Helper to send a JSON response
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// Helper to read and parse JSON body from request
function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body.trim()) {
        return reject(new Error("Request body is empty"));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  // Strip query string if present
  const urlPath = req.url.split("?")[0];

  // GET /students -> return all students
  if (req.method === "GET" && urlPath === "/students") {
    return sendJson(res, 200, students);
  }

  // POST /students -> create a new student
  if (req.method === "POST" && urlPath === "/students") {
    try {
      const data = await parseJsonBody(req);
      if (!data.name || typeof data.name !== "string" || typeof data.age !== "number") {
        return sendJson(res, 400, { error: "Valid name (string) and age (number) are required" });
      }

      const newStudent = {
        id: Date.now(),
        name: data.name.trim(),
        age: data.age
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }

  // Match /students/:id for PUT and DELETE
  const match = urlPath.match(/^\/students\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
      return sendJson(res, 404, { error: "Student not found" });
    }

    // PUT /students/:id -> update matching student
    if (req.method === "PUT") {
      try {
        const data = await parseJsonBody(req);
        if (!data.name || typeof data.name !== "string" || typeof data.age !== "number") {
          return sendJson(res, 400, { error: "Valid name (string) and age (number) are required" });
        }

        students[index] = {
          id,
          name: data.name.trim(),
          age: data.age
        };
        return sendJson(res, 200, students[index]);
      } catch (error) {
        return sendJson(res, 400, { error: error.message });
      }
    }

    // DELETE /students/:id -> delete matching student
    if (req.method === "DELETE") {
      students.splice(index, 1);
      return sendJson(res, 200, { message: "Student deleted" });
    }
  }

  // Unrecognized route
  return sendJson(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
