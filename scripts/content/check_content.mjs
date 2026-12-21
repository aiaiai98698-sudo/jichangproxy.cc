import fs from 'node:fs'
import path from 'node:path'

const DOCS = path.join(process.cwd(), 'docs')

function walkMd(dir) {
  const out = []
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.vitepress' || ent.name === 'public') continue
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) out.push(...walkMd(full))
    else if (ent.name.endsWith('.md')) out.push(full)
  }
  return out
}

const files = walkMd(DOCS)
const issues = []
const localPathRe = /\/Users\/[A-Za-z0-9_.-]+/

for (const f of files) {
  const rel = path.relative(process.cwd(), f)
  const raw = fs.readFileSync(f, 'utf8')
  if (localPathRe.test(raw)) issues.push(`[abs-path] ${rel}: contains machine-local absolute path`)
  // Bare URL immediately adjacent to CJK closing punctuation (not inside code backticks or markdown link)
  const body = raw.replace(/^---[\s\S]*?---/, '').replace(/```[\s\S]*?```/g, '').replace(/`[^`]+`/g, '')
  const lines = body.split('\n')
  lines.forEach((line, i) => {
    const bare = line.match(/(?<!\]\()(?<!["'])(https?:\/\/[^\s<>"'`]+)([。，；：！？、）])/g)
    if (bare) {
      issues.push(`[bare-cjk-url] ${rel}:${i + 1}: ${bare[0]}`)
    }
  })
}

console.log(`Content hygiene check: ${files.length} markdown files scanned, ${issues.length} issues.`)
if (issues.length) {
  console.warn(issues.slice(0, 30).join('\n'))
  process.exit(1)
}
