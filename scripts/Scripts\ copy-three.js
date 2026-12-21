// Copies Three.js into www/ so the game works offline inside the app.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'node_modules', 'three', 'build', 'three.min.js');
const dst = path.join(__dirname, '..', 'www', 'three.min.js');
if (!fs.existsSync(src)) { console.error('Run "npm install" first.'); process.exit(1); }
fs.copyFileSync(src, dst);
console.log('Copied three.min.js to www/ (' + fs.statSync(dst).size + ' bytes)');
