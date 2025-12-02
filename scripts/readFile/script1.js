// 1. Write a script that a text file and prints its content to the console. 

// note
// Import FS module: const fs = require('fs');
// Specify file path: const filePath = 'example.txt';
// Read file
// Handle errors to avoid crashes.
// Print content: console.log(data);


const fs = require('fs');
const filePath = 'example.txt';

fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
        console.error(`Error reading the file: ${err.message}`);
        return;
    }
    console.log(data);
});
