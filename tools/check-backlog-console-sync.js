// Consistency checker: diffs BACKLOG.md's real per-story Status column
// against what backlog-status.js is currently showing on the console.
// Run this any time before/after a batch of status updates, or whenever
// something on the Backlog tab looks like it might be stale.
//
// Usage: node tools/check-backlog-console-sync.js   (run from project root)
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const backlogMd = fs.readFileSync(path.join(root, 'BACKLOG.md'), 'utf8').split(/\r?\n/);
const trueStatus = {};
for (const line of backlogMd) {
  const m = line.match(/^\| (S\d+) \|/);
  if (!m) continue;
  const cols = line.split('|').map(c => c.trim());
  trueStatus[m[1]] = cols[cols.length - 3]; // second-to-last column = Status
}

const consoleSrc = fs.readFileSync(path.join(root, 'backlog-status.js'), 'utf8');
const stories = [];
const re = /"id":\s*"(S\d+)",\s*"title":\s*"[^"]*",\s*"status":\s*"([^"]*)"/g;
let mm;
while ((mm = re.exec(consoleSrc))) stories.push({ id: mm[1], status: mm[2] });

console.log('--- Checking', stories.length, 'stories on the console against BACKLOG.md ---\n');
let mismatches = 0;
for (const s of stories) {
  const real = trueStatus[s.id];
  if (!real) { console.log(s.id + ': not found as its own row in BACKLOG.md (pre-console-history entries are expected to hit this)'); continue; }
  const consoleLeadWord = s.status.split(/[\s—]/)[0].trim().toLowerCase();
  const realNorm = real.toLowerCase();
  const ok = realNorm === consoleLeadWord || realNorm.includes(consoleLeadWord) || consoleLeadWord.includes(realNorm);
  if (!ok) {
    console.log('MISMATCH ' + s.id + ': BACKLOG.md says "' + real + '" but console says "' + s.status + '"');
    mismatches++;
  }
}
console.log('\nTotal checked: ' + stories.length + ' | Mismatches: ' + mismatches);
if (mismatches === 0) console.log('Console is in sync with BACKLOG.md.');
