const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, 'notes.txt');
const dirPath = path.join(__dirname, 'demo-dir');
const dirFilePath = path.join(dirPath, 'sample.txt');

async function runFileAndDirCRUD() {
  try {
    console.log('=== File CRUD Operations ===');

    // CREATE
    await fs.writeFile(filePath, 'FSD Workshop-I', 'utf8');
    console.log('File created.');

    // READ
    const originalContent = await fs.readFile(filePath, 'utf8');
    console.log('Original content:');
    console.log(originalContent);

    // UPDATE (append)
    await fs.appendFile(filePath, '\nLearning Node.js file system module.', 'utf8');
    const updatedContent = await fs.readFile(filePath, 'utf8');
    console.log('\nUpdated content:');
    console.log(updatedContent);

    // DELETE
    await fs.unlink(filePath);
    console.log('\nFile deleted.');

    // Verify file removal
    try {
      await fs.access(filePath);
    } catch {
      console.log('Verification: notes.txt is no longer present after deletion.');
    }

    console.log('\n=== Directory CRUD Operations ===');

    // CREATE directory
    await fs.mkdir(dirPath, { recursive: true });
    console.log('Directory created: demo-dir');

    // CREATE a file inside the directory
    await fs.writeFile(dirFilePath, 'Inside demo-dir', 'utf8');

    // READ directory contents
    const entries = await fs.readdir(dirPath);
    console.log('Directory contents:', entries);

    // UPDATE (rename directory)
    const renamedDirPath = path.join(__dirname, 'demo-dir-renamed');
    await fs.rename(dirPath, renamedDirPath);
    console.log('Directory renamed to: demo-dir-renamed');

    // DELETE directory recursively
    await fs.rm(renamedDirPath, { recursive: true, force: true });
    console.log('Directory deleted: demo-dir-renamed');
  } catch (err) {
    console.error('File system error:', err.message);
  }
}

runFileAndDirCRUD();
