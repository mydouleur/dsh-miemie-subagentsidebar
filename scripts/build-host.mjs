import { build } from 'esbuild'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

await build({
  entryPoints: ['src/host/index.ts'],
  outfile: 'index.js',
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  sourcemap: false,
  legalComments: 'none',
  banner: {
    js: `/* ${pkg.name} v${pkg.version} — MIT License. Bundled host plugin (self-contained). */`,
  },
})
console.log('[build-host] wrote index.js')
