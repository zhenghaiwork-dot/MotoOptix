import { spawn } from 'node:child_process';

const fast = process.argv.includes('--fast');
const t0 = Date.now();
const isWin = process.platform === 'win32';
const bin = (name) => (isWin ? `.\\node_modules\\.bin\\${name}.cmd` : `./node_modules/.bin/${name}`);

function run(label, command, args) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const spawnCmd = isWin ? 'cmd.exe' : command;
    const spawnArgs = isWin ? ['/d', '/s', '/c', [command, ...args].join(' ')] : args;
    const child = spawn(spawnCmd, spawnArgs, {
      stdio: ['ignore', 'pipe', 'pipe'],
      shell: false,
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    });
    let out = '';
    child.stdout.on('data', (d) => { out += d.toString(); });
    child.stderr.on('data', (d) => { out += d.toString(); });
    child.on('close', (code) => {
      const ms = Date.now() - started;
      if (code === 0) resolve({ label, ms, out });
      else reject({ label, ms, code, out });
    });
  });
}

async function buildAndAudit() {
  const b = await run('astro build', bin('astro'), ['build']);
  const a = await run('audit-all', 'node', ['scripts/audit-all.mjs']);
  return [b, a];
}

const tasks = [
  run('eslint --cache', bin('eslint'), ['--cache', '.']),
  buildAndAudit(),
];
if (!fast) {
  tasks.unshift(run('astro check', bin('astro'), ['check']));
}

const settled = await Promise.allSettled(tasks);
const failed = [];
const timings = [];

for (const res of settled) {
  if (res.status === 'fulfilled') {
    const items = Array.isArray(res.value) ? res.value : [res.value];
    for (const it of items) {
      timings.push(`${it.label}: ${it.ms}ms`);
      if (it.label === 'audit-all' && it.out.trim()) console.log(it.out.trim());
    }
  } else {
    failed.push(res.reason);
  }
}

if (failed.length) {
  for (const f of failed) {
    console.error(`\n[FAILED] ${f.label} (${f.ms}ms, exit ${f.code}):\n${f.out}`);
  }
  process.exit(1);
}

console.log(`Verify (${fast ? 'fast' : 'full'}) passed in ${Date.now() - t0}ms [${timings.join(' | ')}]`);
