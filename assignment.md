# Node.js Notes

## 1. What is I/O in Node.js and how it works (non-blocking operations)

I/O stands for **Input/Output**.

I/O refers to operations where your program interacts with external resources such as:

1. Reading files
2. Writing files
3. Calling a database
4. Making API requests
5. Network operations
6. Timers (setTimeout, setInterval)

These operations take time because Node.js has to wait for something outside the CPU.

### Importance of Non‑Blocking Operations

* Node.js uses a **single thread**, meaning it can run only one piece of JavaScript at a time.
* If I/O operations were blocking, Node.js would **freeze** until the operation finished.
* **Non‑blocking I/O** means Node.js starts an operation without waiting for it to finish.

---

## 2. How to Use the fs Module

### Reading Files

### **A. fs.readFile (Asynchronous – Non-blocking)**

**Characteristics**

* Asynchronous compared to `fs.readFileSync`.
* Does **not** block the program.
* Uses a callback.
* Recommended for most cases.

**Syntax:**

```
fs.readFile(path, encoding?, callback);
```

**Example:**

```
fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});
```

**How it works:** Node starts reading the file, the program continues running, and when the file is ready, the callback runs.

---

### **B. fs.readFileSync (Synchronous – Blocking)**

**Characteristics**

* Synchronous compared to `fs.readFile`.
* Blocks the program until the file is fully read.
* Easier to write but slows down the event loop.
* Use only for startup or small scripts.

**Syntax:**

```
const data = fs.readFileSync(path, encoding?);
```

**Example:**

```
const data = fs.readFileSync("example.txt", "utf8");
console.log(data);
```

**How it works:** Node stops everything, reads the file, then continues only after finishing.

---

### Writing Files

### **A. fs.writeFile (Asynchronous – Non-blocking)**

**Characteristics**

* Asynchronous compared to `fs.writeFileSync`.
* Writes data to a file.
* Creates the file if it doesn’t exist.
* Does **not** block the program.

**Syntax:**

```
fs.writeFile(path, data, encoding?, callback);
```

**Example:**

```
fs.writeFile("output.txt", "Hello World!", "utf8", (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log("File written successfully!");
});
```

---

### **B. fs.writeFileSync (Synchronous – Blocking)**

**Characteristics**

* Blocks the thread while writing.
* Simple but not good for servers.

**Syntax:**

```
fs.writeFileSync(path, data, encoding?);
```

**Example:**

```
fs.writeFileSync("output.txt", "Hello World!", "utf8");
console.log("File written successfully!");
```

---

## 3. How to Work With process.argv

`process.argv` is an array containing all command-line arguments passed when running a Node.js program.

**Example:**

```
node index.js hello world
```

`process.argv` becomes:

```
[
  "/path/to/node",      // 0 → Node executable
  "/path/to/index.js", // 1 → Your file
  "hello",             // 2 → Argument 1
  "world"              // 3 → Argument 2
]
```

Used for:

* CLI apps
* Tools/scripts
* Calculator apps
* Passing options (e.g., `--port 3000`)

**Extracting useful values:**

```
const args = process.argv.slice(2);
console.log(args);
```

---

## 4. How Node.js Interacts With the Terminal

### **1. Input (Reading from the Terminal)**

#### A. process.argv

Reads arguments passed when running the file.

Example:

```
node app.js hello 123
```

#### B. process.stdin

Reads user input while the program is running.

Example:

```
process.stdin.on("data", (data) => {
  console.log("You typed:", data.toString());
});
```

#### C. readline module

Used for interactive terminal programs.

Example:

```
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("What is your name? ", (name) => {
  console.log("Hello,", name);
  rl.close();
});
```

---

### **2. Output (Writing to the Terminal)**

#### A. console.log()

Prints text.

#### B. process.stdout.write()

Prints without adding a new line.

---

### **3. Using the Terminal Environment**

* Access environment variables: `process.env.PORT`
* Current working directory: `process.cwd()`
* Exit program: `process.exit()`

---

### **4. Running External Commands**

Node.js can execute terminal commands.

Example:

```
const { exec } = require("child_process");

exec("dir", (err, stdout, stderr) => {
  console.log(stdout);
});
```

This allows Node to interact with the OS like a CLI tool.
