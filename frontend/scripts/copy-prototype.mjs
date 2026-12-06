// Copies the clickable prototype (sample data only) into the build, served at /prototype/.
// The real app never imports these files; this only places them next to it.
import { cpSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const dist = join(root, 'frontend', 'dist')
const copy = (from, to) => {
  mkdirSync(dirname(join(dist, to)), { recursive: true })
  cpSync(join(root, from), join(dist, to), { recursive: true })
}
for (const f of ['index.html', 'app.js', 'data.js', 'sub-niches.js', 'prototype.css']) copy(`prototype/${f}`, `prototype/${f}`)
for (const f of ['tokens.css', 'components.css']) copy(`design-system/${f}`, `design-system/${f}`)
for (const f of ['IBMPlexSansArabic-Regular.ttf', 'IBMPlexSansArabic-SemiBold.ttf', 'IBMPlexSansArabic-Bold.ttf', 'IBMPlexSansArabic-OFL.txt'])
  copy(`design-system/fonts/${f}`, `design-system/fonts/${f}`)
console.log('prototype copied to dist/prototype')
