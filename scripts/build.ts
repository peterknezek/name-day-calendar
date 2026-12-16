import { $ } from 'bun';
import { rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });

// ESM only, with the name-day data inlined
const result = await Bun.build({
  entrypoints: ['src/index.ts'],
  outdir: 'dist',
  format: 'esm',
  target: 'browser',
  sourcemap: 'external',
  minify: true,
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

// bun build does not emit declarations; tsc does
await $`tsc -p tsconfig.build.json`;
