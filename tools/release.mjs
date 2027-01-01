// One-step release from the release computer: npm run release
// Drops the files the last build stamped, pulls main, rebuilds everything built from the guideline PDFs,
// runs the tests and the strict link check, and stops at the first failure. Only then does it ask before
// deploying to production with the Vercel CLI. Nothing is deployed without a typed "yes".
import { spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';

// Files every build rewrites. Local changes to them would stop `git pull`.
const GENERATED = ['js/version.js', 'sw.js', 'data/phc.js', 'data/paeds.js', 'data/excerpts.js', 'data/citations.js', 'excerpts/index.json'];
const python = process.platform === 'win32' ? 'python' : 'python3';

const STEPS = [
  ['Drop the files the last build stamped', 'git', ['checkout', '--', ...GENERATED]],
  ['Check nothing else is changed', 'git', ['diff', '--quiet', 'HEAD']],
  ['Pull main', 'git', ['pull', '--ff-only', 'origin', 'main']],
  ['Index the primary care book', python, ['-P', 'tools/index-phc.py']],
  ['Build primary care topics', python, ['-P', 'tools/build-phc.py']],
  ['Build paediatric topics', python, ['-P', 'tools/build-phc.py', 'paeds']],
  ['Fetch the newest guidelines', 'node', ['tools/fetch-guidelines.mjs']],
  ['Work out the excerpt pages', 'node', ['tools/build-excerpts.mjs']],
  ['Cut the excerpts', python, ['tools/build-excerpts.py']],
  ['Rebuild the offline list and version', 'node', ['tools/build-sw.mjs']],
  ['Run the tests', 'npm', ['test']],
  ['Run the strict link check', 'npm', ['run', 'check:links:strict']],
];

const run = (cmd, args) => spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });

for (const [i, [label, cmd, args]] of STEPS.entries()) {
  console.log(`\n[${i + 1}/${STEPS.length}] ${label}`);
  const r = run(cmd, args);
  if (r.status !== 0) {
    console.error(`\nStopped at step ${i + 1} (${label}). Nothing was deployed.`);
    if (label === 'Check nothing else is changed') console.error('Files other than the built ones are changed. Run "git status" to see them.');
    process.exit(1);
  }
}

const head = spawnSync('git', ['log', '-1', '--format=%h %s'], { encoding: 'utf8' }).stdout.trim();
console.log(`\nAll checks passed on ${head}.`);
const rl = createInterface({ input: process.stdin, output: process.stdout });
const answer = (await rl.question('Deploy this to production (stgkit.vercel.app)? Type yes to deploy: ')).trim().toLowerCase();
rl.close();
if (answer !== 'yes') { console.log('Not deployed.'); process.exit(0); }
process.exit(run('vercel', ['--prod']).status ?? 1);
