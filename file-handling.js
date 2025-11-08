
const fs = require('fs');

// Create welcome.txt
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) throw err;
  console.log('File "welcome.txt" has been created!');
});

// Read and display content from hello.txt
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.log('Error reading hello.txt:', err.message);
    return;
  }
  console.log('Content from hello.txt:', data);
});