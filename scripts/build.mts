import { $ } from 'bun';
import { rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });

// Same two bundles as before: ESM (minified) and CommonJS, each with the name-day data inlined
for (const format of ['esm', 'cjs'] as const) {
  const result = await Bun.build({
    entrypoints: ['src/index.ts'],
    outdir: 'dist',
    naming: format === 'esm' ? 'index.mjs' : 'index.cjs',
    format,
    target: 'browser',
    sourcemap: 'external',
    minify: format === 'esm',
  });
  if (!result.success) {
    for (const log of result.logs) console.error(log);
    process.exit(1);
  }
}

// bun build does not emit declarations; tsc does
await $`tsc -p tsconfig.build.json`;
