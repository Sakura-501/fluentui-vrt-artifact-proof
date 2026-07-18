const fs = require('node:fs');
const path = require('node:path');

const rootDir = 'screenshots';
fs.mkdirSync(rootDir, { recursive: true });
fs.writeFileSync(path.join(rootDir, 'benign.png'), 'benign default artifact\n');
fs.writeFileSync(path.join(rootDir, 'screenshots-report.json'), JSON.stringify({ default: { path: 'default' } }, null, 2));

console.log('Default benign prepare script wrote screenshots/');
