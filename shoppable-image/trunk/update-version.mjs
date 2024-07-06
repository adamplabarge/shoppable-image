import fs from 'fs';
import path from 'path';
import { replaceInFile } from 'replace-in-file';
import { fileURLToPath } from 'url';

// Calculate __dirname and __filename
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get the new version from the package.json file
const packageJsonPath = path.resolve(__dirname, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
const newVersion = packageJson.version;

// Log the new version for debugging
console.log(`Updating to version: ${newVersion}`);

// Define the file paths and patterns to replace
const options = [
  {
    files: path.resolve(__dirname, 'shoppable-image.php'), // Update the path as needed
    from: /Version:\s*\d+\.\d+\.\d+/,
    to: `Version:           ${newVersion}`,
    // Add logging for debugging
    dry: false
  },
  {
    files: path.resolve(__dirname, 'readme.txt'), // Update the path as needed
    from: /Stable tag:\s*\d+\.\d+\.\d+/,
    to: `Stable tag:        ${newVersion}`,
    // Add logging for debugging
    dry: false
  }
];

// Function to update version in specified files
async function updateVersion() {
  try {
    const results = await Promise.all(options.map(option => replaceInFile(option)));
    console.log('Replacement results:', results);
    results.forEach((result, index) => {
      console.log(`File: ${options[index].files}`);
      result.forEach(res => {
        console.log(`- Has Changed: ${res.hasChanged}`);
      });
    });
  } catch (error) {
    console.error('Error occurred:', error);
  }
}

// Function to update version in package.json
function updatePackageJsonVersion() {
  packageJson.version = newVersion;
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  console.log('package.json updated successfully.');
}

// Run the updates
updateVersion();
updatePackageJsonVersion();
