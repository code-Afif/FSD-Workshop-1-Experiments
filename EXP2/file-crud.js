// Experiment 2: File CRUD Operations Using the Node.js fs Module

const fs = require("fs/promises");
const path = require("path");

// Target file path in the current experiment folder
const filePath = path.join(__dirname, "notes.txt");

async function runFileCrud() {
  try {
    // 1. Create / Write initial content to notes.txt
    await fs.writeFile(filePath, "FSD Workshop-I\n", "utf8");
    console.log("File created.");

    // 2. Read the original file contents
    const originalContent = await fs.readFile(filePath, "utf8");
    console.log("Original content:");
    console.log(originalContent);

    // 3. Update / Append new text to the existing file
    await fs.appendFile(filePath, "Learning Node.js file system module.\n", "utf8");

    // 4. Read the updated file contents
    const updatedContent = await fs.readFile(filePath, "utf8");
    console.log("Updated content:");
    console.log(updatedContent);

    // 5. Delete the file
    await fs.unlink(filePath);
    console.log("File deleted.\n");

    // 6. Verify that the file no longer exists
    try {
      await fs.access(filePath);
    } catch {
      console.log("Verification: notes.txt is no longer present after the program completes.");
    }
  } catch (error) {
    console.error("File operation failed:", error.message);
  }
}

runFileCrud();
