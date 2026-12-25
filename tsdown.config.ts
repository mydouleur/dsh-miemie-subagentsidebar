import { readFile } from 'node:fs/promises'
import { dirname, resolve as resolvePath } from 'node:path'
import { defineConfig } from 'tsdown'
import { transform } from 'lightningcss'

const externals = ['react', 'react/jsx-runtime', '@deepseek-ai/dsh-client-ui-primitives/client']
const cssPrefix = '\0miemie-css:'
const cssSuffix = '.mjs'

export default defineConfig({
  entry: { client: 'src/client/index.tsx' },
  outDir: '.',
  format: 'cjs',
  platform: 'neutral',
  target: 'es2022',
  dts: false,
  sourcemap: false,
  clean: false,
  deps: {
    neverBundle: externals,
    alwaysBundle: (source: string) => externals.includes(source) ? undefined : true,
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'import.meta.env.MODE': JSON.stringify('production'),
    'import.meta.env': JSON.stringify({ MODE: 'production' }),
  },
  plugins: [{
    name: 'miemie-css-modules',
    resolveId(source: string, importer: string | undefined) {
      if (!source.endsWith('.module.css')) return null
      const absolute = importer === undefined ? source : resolvePath(dirname(importer), source)
      return `${cssPrefix}${absolute}${cssSuffix}`
    },
    async load(this: { addWatchFile(file: string): void }, id: string) {
      if (!id.startsWith(cssPrefix)) return null
      const file = id.slice(cssPrefix.length, -cssSuffix.length)
      this.addWatchFile(file)
      const { code, exports: cssExports } = transform({
        filename: file,
        code: await readFile(file),
        cssModules: { pattern: 'mmst_[local]_[hash]' },
        minify: true,
      })
      const classes: Record<string, string> = {}
      for (const [local, exported] of Object.entries(cssExports ?? {})) classes[local] = exported.name
      // Pure data export — DOM <style> injection happens inside apply() with ctx.effect cleanup.
      return [
        `export const rawCss = ${JSON.stringify(code.toString())};`,
        `export default ${JSON.stringify(classes)};`,
      ].join('\n')
    },
  }],
  outputOptions: {
    entryFileNames: 'client.js',
    banner: `window.__ModuleLoader__.load({ id: 'dsh-miemie-subagentsidebar', factory: (require) => {`,
    footer: 'return module.exports; } });',
    intro: 'var module = { exports: {} }; var exports = module.exports;',
  },
})
