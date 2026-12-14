const test = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const script = path.join(
  __dirname,
  '..',
  'semana-01',
  'dia-01-variables-y-tipos',
  'medio-odometro-del-ciclista',
  'index.js'
);

// Run the script; if inputs are given, run a temp copy with ONLY the input consts replaced.
function run(input) {
  if (!input) return spawnSync(process.execPath, [script], { encoding: 'utf8' });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'odometro-'));
  try {
    const source = fs
      .readFileSync(script, 'utf8')
      .replace(/const km\s*=\s*[^;]+;/, `const km = ${input.km};`)
      .replace(/const minutos\s*=\s*[^;]+;/, `const minutos = ${input.minutos};`);
    const copy = path.join(dir, 'index.js');
    fs.writeFileSync(copy, source);
    return spawnSync(process.execPath, [copy], { encoding: 'utf8' });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const cases = [
  ['default input', null, 'Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h\n'],
  ['10 km in 60 min', { km: 10, minutos: 60 }, 'Recorrido: 10 km (6.21 mi) | Duración: 1 h 0 min | Velocidad: 10 km/h\n'],
  ['0 km in 45 min', { km: 0, minutos: 45 }, 'Recorrido: 0 km (0 mi) | Duración: 0 h 45 min | Velocidad: 0 km/h\n'],
];

for (const [name, input, expected] of cases) {
  test(name, () => {
    const result = run(input);
    assert.strictEqual(result.status, 0);
    assert.strictEqual(result.stdout, expected);
    assert.strictEqual(result.stderr, '');
  });
}
