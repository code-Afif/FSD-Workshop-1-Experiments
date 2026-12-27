// Experiment 3: Creating a Basic HTTP Server Using Node.js

const http = require("http");

const PORT = 3000;

// Create the HTTP server
const server = http.createServer((req, res) => {
  // Set status code and response headers
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("X-Workshop", "FSD-Workshop-I");

  // Send the response body and end the response
  res.end("Hello World");
});

// Start listening on port 3000
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
