const fs = require('fs');
const path = require('path');

const targetExtensions = ['.js', '.jsx', '.css', '.html'];
const skipDirs = ['node_modules', '.git', 'dist', 'build'];

function removeComments(code) {
  // 1. Remove Multi-line comments /* ... */
  // 2. Remove Single-line comments // ... 
  // BUT avoid matching strings (quotes) and URLs (http://)
  
  // Regex that matches strings OR comments
  // Group 1: strings, Group 2: comments
  const regex = /("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`)|(\/\*[\s\S]*?\*\/|\/\/(?:(?!\w+:).)*$)/gm;
  
  return code.replace(regex, (match, group1, group2) => {
    if (group2) return ""; // If it was a comment, remove it
    return group1; // If it was a string, keep it
  });
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      if (!skipDirs.includes(file)) {
        processDirectory(fullPath);
      }
    } else if (targetExtensions.includes(path.extname(file).toLowerCase())) {
      console.log(`Processing: ${fullPath}`);
      const content = fs.readFileSync(fullPath, 'utf8');
      const cleaned = removeComments(content);
      if (content !== cleaned) {
        fs.writeFileSync(fullPath, cleaned, 'utf8');
      }
    }
  });
}

const startDir = process.argv[2] || '.';
console.log(`Starting cleanup in: ${path.resolve(startDir)}`);
processDirectory(startDir);
console.log('Cleanup finished.');
