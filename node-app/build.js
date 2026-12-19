const fs = require('fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
fs.cpSync('src', 'dist/src', { recursive: true });
fs.copyFileSync('package.json', 'dist/package.json');
fs.copyFileSync('package-lock.json', 'dist/package-lock.json');
console.log('Build complete: dist/ created');
