const fs = require('fs');
const crypto = require('crypto');
const { execSync } = require('child_process');
const pkg = require('./package.json');

const out = 'artifacts';
const tgz = `${pkg.name}-${pkg.version}.tgz`;

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
execSync(`tar --exclude=node_modules -czf ${out}/${tgz} -C dist .`);

const hash = crypto.createHash('sha256').update(fs.readFileSync(`${out}/${tgz}`)).digest('hex');
fs.writeFileSync(`${out}/SHA256SUMS.txt`, `${hash}  ${tgz}\n`);
console.log(`Created ${out}/${tgz}`);
console.log(`SHA-256: ${hash}`);
