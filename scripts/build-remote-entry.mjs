import { transformAsync } from '@babel/core';
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const outDir = resolve('dist/angular-remote/browser');
mkdirSync(outDir, { recursive: true });

const angularLinker = {
  name: 'angular-linker',
  setup(build) {
    build.onLoad({ filter: /\.[cm]?js$/ }, async ({ path }) => {
      const source = await readFile(path, 'utf8');
      if (!source.includes('\u0275\u0275ngDeclare')) {
        return null;
      }

      const result = await transformAsync(source, {
        filename: path,
        babelrc: false,
        configFile: false,
        plugins: ['@angular/compiler-cli/linker/babel'],
      });

      if (!result?.code) {
        throw new Error(`Angular linker produced no output for ${path}`);
      }
      return { contents: result.code, loader: 'js' };
    });
  },
};

// 1. Bundle federation mount bridge as a self-contained ESM chunk
await build({
  entryPoints: ['dist/angular-remote/federation/federation-mount.js'],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  splitting: false,
  minify: true,
  outfile: resolve(outDir, 'projects-mount.mjs'),
  // Keep styles inlined cleanly via Angular component metadata
  loader: { '.css': 'text', '.scss': 'text' },
  plugins: [angularLinker],
});

// 2. Emit a Module Federation v2/Vite-compatible remoteEntry.js
const remoteEntryCode = `
const moduleMap = {
  './projectsMount': async () => {
    const mod = await import('./projects-mount.mjs');
    return () => mod;
  },
};

export function init(_shareScope) {
  // Angular remote is intentionally self-contained (no shared React singletons)
  return Promise.resolve();
}

export async function get(moduleName) {
  const loader = moduleMap[moduleName];
  if (!loader) {
    throw new Error(\`[angular_remote] Module "\${moduleName}" is not exposed.\`);
  }
  return loader();
}
`;

writeFileSync(resolve(outDir, 'remoteEntry.js'), remoteEntryCode.trim() + '\n', 'utf8');
console.log('✅ Built dist/angular-remote/remoteEntry.js and projects-mount.mjs');