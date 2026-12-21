import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs/.vitepress/dist')

if (!fs.existsSync(DIST)) {
  console.error('Build output directory not found:', DIST)
  process.exit(1)
}

const pfBin = path.join(
  ROOT,
  'node_modules/.bin',
  process.platform === 'win32' ? 'pagefind.cmd' : 'pagefind'
)

execFileSync(
  pfBin,
  [
    '--site', DIST,
    '--output-subdir', 'pagefind',
    '--exclude-selectors', 'header,footer,aside,.jcp-breadcrumb,.jcp-meta-strip,.jcp-aff-note,.jcp-next-links',
    '--glob', '**/*.html',
  ],
  { stdio: 'inherit' }
)

// Remove 404 from search output notice check
const pfDir = path.join(DIST, 'pagefind')
if (fs.existsSync(path.join(pfDir, 'pagefind.js'))) {
  console.log('Pagefind index generated successfully at docs/.vitepress/dist/pagefind/')
} else {
  console.error('Pagefind index missing pagefind.js!')
  process.exit(1)
}
