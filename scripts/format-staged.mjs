// Formats the staged .ts/.tsx/.css files with Prettier and stages them again.
// Usage: yarn format:staged
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'

const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { encoding: 'utf8', ...opts })

const files = run('git', [
  'diff',
  '--cached',
  '--name-only',
  '--diff-filter=ACM',
  '--',
  '*.ts',
  '*.tsx',
  '*.css',
])
  .split('\n')
  .map((f) => f.trim())
  .filter(Boolean)

if (files.length === 0) {
  console.log('No staged .ts/.tsx/.css files to format.')
  process.exit(0)
}

// Call Prettier through node directly (works the same on Windows, macOS and Linux)
const prettierBin = createRequire(import.meta.url).resolve(
  'prettier/bin/prettier.cjs',
)
run(process.execPath, [prettierBin, '--write', ...files], { stdio: 'inherit' })
run('git', ['add', '--', ...files])

console.log(`Formatted and re-staged ${files.length} file(s).`)
