const fs = require("fs");

// FUNCTION: Read file
function readFile(file) {
  if (!file) {
    console.error("❌ Error: No filename provided.");
    return;
  }

  fs.readFile(file, "utf8", (err, data) => {
    if (err) {
      console.error("❌ Error reading file:", err.message);
      return;
    }

    console.log(`\n📄 Content of "${file}":\n`);
    console.log(data);
  });
}

// FUNCTION: Write file
function writeFile(file, text) {
  if (!file) {
    console.error("❌ Error: No filename provided.");
    return;
  }

  if (!text) {
    console.error("❌ Error: No text provided to write.");
    return;
  }

  fs.writeFile(file, text, (err) => {
    if (err) {
      console.error("❌ Error writing file:", err.message);
      return;
    }

    console.log(`✅ Successfully wrote to ${file}`);
  });
}

// PARSE COMMAND-LINE ARGS
const args = process.argv.slice(2);

let mode = "read";    // default
let filename = null;
let content = null;

// Loop through arguments
for (let i = 0; i < args.length; i++) {
  const arg = args[i];

  // Flags
  if (arg === "-r" || arg === "--read") {
    mode = "read";
  }

  else if (arg === "-w" || arg === "--write") {
    mode = "write";

    // The next value might be text or a filename
    const next = args[i + 1];
    const nextNext = args[i + 2];

    // Case 1 → user wrote: -w "hello" file.txt
    if (next && nextNext && !next.startsWith("-")) {
      content = next;
      filename = nextNext;
      i += 2;
    }

    // Case 2 → user wrote: -w file.txt "hello"
    else if (next && !next.startsWith("-")) {
      filename = next;

      if (nextNext && !nextNext.startsWith("-")) {
        content = nextNext;
        i += 2;
      }
    }
  }

  // Any other argument is probably filename (for read mode)
  else if (!arg.startsWith("-")) {
    filename = arg;
  }
}


// EXECUTE ACTION

if (mode === "read") {
  readFile(filename);
} else {
  writeFile(filename, content);
}
