
// 3. Experiment with error handling: missing file, permission error, etc.
const fs = require('fs');
const filename = 'example.txt';

fs.readFile(filename, 'utf8', (err, data) => {
  if (err) {
    if (err.code === 'ENOENT') {
      console.error(`Error: The file '${filename}' does not exist.`);
    } else if (err.code === 'EACCES') {
      console.error(`Error: Permission denied to read '${filename}'.`);
    } else {
      console.error(`An unexpected error occurred: ${err.message}`);
    }
  } else {
    console.log('File content:');
    console.log(data);
  }
});
// ENOENT → File not found

// EACCES → Permission denied

// err.message → Any other unexpected error
