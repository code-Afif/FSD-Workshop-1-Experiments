// Experiment 6: Express Server Serving Multiple HTML Pages

import express from "express";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// Determine the absolute path of the project directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to read and send an HTML file from the public folder
async function sendHtmlPage(fileName, res) {
  const filePath = path.join(__dirname, "public", fileName);
  try {
    const content = await fs.readFile(filePath, "utf8");
    res.status(200).type("html").send(content);
  } catch (error) {
    console.error(`Error reading ${fileName}:`, error.message);
    res.status(500).send("Internal Server Error");
  }
}

// Route handlers
app.get("/", (req, res) => sendHtmlPage("index.html", res));
app.get("/about", (req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (req, res) => sendHtmlPage("contact.html", res));

// Final handler for unknown routes
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
