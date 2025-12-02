
// 2. Write a script that a string to a file (overwrite or create new).

// fs.writeFile(filePath, content, 'utf8', callback) writes the string to the file.

// If the file exists, it is overwritten.

// If the file doesn’t exist, it is created.

// err handles any errors (like permission issues).

// console.log confirms success.


// Import the built-in 'fs' module
const fs = require('fs');

// Replace 'output.txt' with your desired file name
const filePath = 'output.txt';

// The string you want to write to the file
const content = 'Hello, this is a sample text!';

// Write the string to the file (overwrite if it exists)
fs.writeFile(filePath, content, 'utf8', (err) => {
    if (err) {
        console.error(`Error writing to the file: ${err.message}`);
        return;
    }
    console.log(`File '${filePath}' has been saved successfully!`);
});
