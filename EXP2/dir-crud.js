// Experiment 2 (Bonus): Directory CRUD Operations Using the Node.js fs Module

const fs = require("fs/promises");
const path = require("path");

const dirPath = path.join(__dirname, "sample-dir");
const renamedDirPath = path.join(__dirname, "renamed-dir");

async function runDirectoryCrud() {
  try {
    // Create directory
    await fs.mkdir(dirPath, { recursive: true });
    console.log("Directory created: sample-dir");

    // Read directory contents (create a sample file inside first)
    await fs.writeFile(path.join(dirPath, "info.txt"), "Inside directory", "utf8");
    const items = await fs.readdir(dirPath);
    console.log("Directory contents:", items);

    // Rename (Update) directory
    await fs.rename(dirPath, renamedDirPath);
    console.log("Directory renamed to: renamed-dir");

    // Delete directory recursively
    await fs.rm(renamedDirPath, { recursive: true, force: true });
    console.log("Directory deleted.");
  } catch (error) {
    console.error("Directory operation failed:", error.message);
  }
}

runDirectoryCrud();
