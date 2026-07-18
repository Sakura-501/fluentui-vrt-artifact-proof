const fs = require('node:fs');
const path = require('node:path');

const rootDir = 'screenshots';
fs.mkdirSync(rootDir, { recursive: true });
fs.writeFileSync(path.join(rootDir, 'screenshots-report.json'), JSON.stringify({ attacker: { path: 'attacker' } }, null, 2));

for (const [linkName, target] of [
  ['link-created-after-download.png', '/tmp/proof-target-created-after-download.txt'],
  ['link-azure-cache.png', path.join(process.env.HOME || '/home/runner', '.azure/msal_token_cache.json')],
]) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `UNTRUSTED_RUNNER_PLACEHOLDER_FOR_${linkName}\n`);
  const linkPath = path.join(rootDir, linkName);
  try {
    fs.rmSync(linkPath, { force: true });
  } catch {}
  fs.symlinkSync(target, linkPath);
  console.log(`${linkPath} -> ${target}`);
}

console.log('Attacker-controlled prepare script wrote symlink artifact');
