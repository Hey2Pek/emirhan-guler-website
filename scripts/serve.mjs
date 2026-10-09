import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const mode = process.argv[2];
if (mode !== 'dev' && mode !== 'preview') throw new Error('Expected dev or preview.');
const root = fileURLToPath(new URL('../', import.meta.url));
const cli = fileURLToPath(new URL('../node_modules/astro/astro.js', import.meta.url));
const port = 4321;

// Keep the existing address: do not silently open another project on a new port.
const probe = createServer();
try {
  await new Promise((resolve, reject) => {
    probe.once('error', reject);
    probe.listen(port, 'localhost', resolve);
  });
  await new Promise((resolve, reject) => probe.close(error => error ? reject(error) : resolve()));
} catch (error) {
  console.error(`localhost:${port} kullanılamıyor. Açık önizlemeyi kapatıp tekrar deneyin. (${error.code ?? error.message})`);
  process.exit(1);
}

console.log(`Proje: ${root}\nAdres: http://localhost:${port}/\nMod: ${mode}`);
const child = spawn(process.execPath, [cli, mode, '--host', 'localhost', '--port', String(port)], {
  cwd: root,
  stdio: 'inherit',
});
child.on('error', error => { console.error(error); process.exitCode = 1; });
child.on('exit', code => { process.exitCode = code ?? 1; });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
