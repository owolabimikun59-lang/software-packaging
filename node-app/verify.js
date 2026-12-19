const fs = require('fs');
const crypto = require('crypto');

const lines = fs.readFileSync('artifacts/SHA256SUMS.txt', 'utf8').trim().split('\n');
let ok = true;
for (const line of lines) {
  const [expected, file] = line.split(/\s+/);
  const actual = crypto.createHash('sha256').update(fs.readFileSync(`artifacts/${file}`)).digest('hex');
  const match = actual === expected;
  console.log(`${file}: ${match ? 'OK' : 'FAILED'}`);
  if (!match) ok = false;
}
process.exit(ok ? 0 : 1);
