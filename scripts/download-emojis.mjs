import { existsSync } from 'node:fs'
import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve('public/emojis')
const SOURCE = path.resolve('src/data/figures.ts')
const NOTO_REF = 'v2.047'
const BASES = [
  `https://raw.githubusercontent.com/googlefonts/noto-emoji/${NOTO_REF}/png`,
  `https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@${NOTO_REF}/png`,
]

const force = process.argv.includes('--force')

function hexes(emoji) {
  return [...emoji].map((ch) => ch.codePointAt(0).toString(16))
}

function variants(emoji) {
  const raw = hexes(emoji)
  const noVs = raw.filter((h) => h !== 'fe0f')
  const pad = (parts) => parts.map((h) => (h.length < 4 ? h.padStart(4, '0') : h))
  const names = []
  for (const parts of [noVs, pad(noVs), raw, pad(raw)]) {
    const name = `emoji_u${parts.join('_')}`
    if (!names.includes(name)) names.push(name)
  }
  return names
}

async function fetchBuffer(url) {
  const res = await fetch(url)
  if (!res.ok) return null
  const buf = Buffer.from(await res.arrayBuffer())
  return buf.length > 80 ? buf : null
}

async function downloadOne(id, emoji) {
  const dest = path.join(ROOT, `${id}.png`)
  if (existsSync(dest) && !force) return 'existe'
  if (existsSync(dest) && force) await unlink(dest)

  for (const size of ['512', '128']) {
    for (const name of variants(emoji)) {
      for (const base of BASES) {
        const buf = await fetchBuffer(`${base}/${size}/${name}.png`)
        if (buf) {
          await writeFile(dest, buf)
          return `${size}/${name}`
        }
      }
    }
  }
  return null
}

async function pool(items, limit, worker) {
  let index = 0
  async function run() {
    while (index < items.length) {
      const current = index
      index += 1
      await worker(items[current], current)
    }
  }
  await Promise.all(Array.from({ length: limit }, run))
}

const source = await readFile(SOURCE, 'utf8')
const figures = [...source.matchAll(/id: '([^']+)', emoji: '([^']+)'/g)].map(
  ([, id, emoji]) => ({ id, emoji }),
)

await mkdir(ROOT, { recursive: true })

console.log(`Noto Emoji fixo: ${NOTO_REF}${force ? ' (force)' : ''}`)

const missing = []
let ok = 0
let downloaded = 0
await pool(figures, 8, async (figure) => {
  const result = await downloadOne(figure.id, figure.emoji)
  if (!result) {
    missing.push(`${figure.id} ${figure.emoji}`)
    console.warn('falhou', figure.id, figure.emoji)
    return
  }
  ok += 1
  if (result === 'existe') {
    console.log(`ok ${figure.id}`)
    return
  }
  downloaded += 1
  console.log(`baixou ${figure.id} (${result})`)
})

console.log('\nFiguras:', figures.length)
console.log('Imagens ok:', ok)
console.log('Baixadas agora:', downloaded)
if (missing.length) {
  console.log('\nFaltando:', missing.join(', '))
  process.exitCode = 1
}
