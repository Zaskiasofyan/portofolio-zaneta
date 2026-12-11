const fs = require('fs');
const path = require('path');

const source = path.join(__dirname, '..', 'node_modules', 'p5', 'lib', 'p5.min.js');
const targetDir = path.join(__dirname, '..', 'vendor');
const target = path.join(targetDir, 'p5.min.js');

fs.mkdirSync(targetDir, { recursive: true });
fs.copyFileSync(source, target);
