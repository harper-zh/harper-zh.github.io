import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { parse } from 'node:path'
import cwebp from 'cwebp-bin'

// Run from the repository root after replacing source artwork.
const folder = 'public/images/previews'
mkdirSync(folder, { recursive: true })
function encode(file, widths) {
  for (const width of widths) {
    execFileSync(cwebp, ['-quiet', '-q', '86', '-resize', String(width), '0',
      'public/images/' + file, '-o', folder + '/' + parse(file).name + '-' + width + '.webp'])
  }
}
for (const file of ['school.png', 'city1.jpg', 'house.png', 'pav.png']) encode(file, [480, 960, 1920])
for (const file of ['re10.JPG', 're_hero.jpg', 'avatar.jpg']) encode(file, [480])
encode('dingshu.png', [960])
