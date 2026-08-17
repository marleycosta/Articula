import { readFile, writeFile } from 'node:fs/promises'

const figuresSource = await readFile('src/data/figures.ts', 'utf8')
const phonemesSource = await readFile('src/data/phonemes.ts', 'utf8')

const phonemes = [
  ...phonemesSource.matchAll(/id: '([A-Z]+)', ipa: '([^']+)', group: '([^']+)'/g),
].map((match) => ({
  id: match[1],
  ipa: match[2],
  group: match[3],
}))

const figures = [
  ...figuresSource.matchAll(
    /id: '([^']+)', emoji: '([^']+)', nome: '([^']+)', transcricao: '([^']+)', fonemas: \[([^\]]+)\]/g,
  ),
].map((match) => ({
  id: match[1],
  emoji: match[2],
  nome: match[3],
  transcricao: match[4],
  fonemas: [...match[5].matchAll(/'([A-Z]+)'/g)].map((item) => item[1]),
}))

const filterButtons = [
  `<button type="button" class="filter-btn is-active" data-phoneme="todos">Todos</button>`,
  ...phonemes.map(
    (phoneme) =>
      `<button type="button" class="filter-btn" data-phoneme="${phoneme.id}">/${phoneme.ipa}/</button>`,
  ),
].join('\n      ')

const cards = figures
  .map(
    (figure) => `
  <figure data-fonemas="${figure.fonemas.join(' ')}">
    <img src="./emojis/${figure.id}.png" alt="${figure.nome}" loading="lazy" />
    <figcaption>
      <strong>${figure.nome}</strong>
      <span>/${figure.transcricao}/</span>
      <em>${figure.fonemas.map((id) => {
        const item = phonemes.find((phoneme) => phoneme.id === id)
        return item ? `/${item.ipa}/` : `/${id}/`
      }).join(' ')}</em>
    </figcaption>
  </figure>`,
  )
  .join('\n')

const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Acervo Articula — ${figures.length} figuras</title>
  <style>
    body {
      margin: 0;
      font-family: "IBM Plex Sans", system-ui, sans-serif;
      background: #f5f3f0;
      color: #2a2420;
    }
    header {
      padding: 24px 20px 12px;
      max-width: 1200px;
      margin: 0 auto;
    }
    h1 {
      margin: 0;
      font-size: 2rem;
      letter-spacing: -0.04em;
    }
    .count {
      margin: 8px 0 0;
      color: #7a7168;
    }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 14px;
    }
    .filter-btn {
      appearance: none;
      cursor: pointer;
      min-height: 34px;
      padding: 4px 10px;
      border: 1px solid #e6e1db;
      border-radius: 6px;
      background: #fff;
      color: #2a2420;
      font: inherit;
      font-size: 0.9rem;
    }
    .filter-btn.is-active {
      background: #6b5344;
      border-color: #e6e1db;
      color: #fff;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 12px;
      padding: 16px 20px 48px;
      max-width: 1200px;
      margin: 0 auto;
    }
    figure {
      margin: 0;
      background: #fff;
      border: 1px solid #e6e1db;
      border-radius: 8px;
      padding: 12px 8px;
      display: grid;
      gap: 8px;
      justify-items: center;
      text-align: center;
    }
    figure.is-hidden {
      display: none;
    }
    img {
      width: 72px;
      height: 72px;
      object-fit: contain;
    }
    figcaption {
      display: grid;
      gap: 2px;
    }
    strong { font-size: 0.9rem; }
    span, em, code {
      color: #7a7168;
      font-size: 0.75rem;
      font-style: normal;
    }
  </style>
</head>
<body>
  <header>
    <h1>Acervo Articula</h1>
    <p class="count"><span id="visible-count">${figures.length}</span> de ${figures.length} figuras</p>
    <div class="filters" role="group" aria-label="Filtrar por fonema">
      ${filterButtons}
    </div>
  </header>
  <div class="grid" id="grid">${cards}</div>
  <script>
    const buttons = document.querySelectorAll('.filter-btn')
    const figures = document.querySelectorAll('#grid figure')
    const visibleCount = document.getElementById('visible-count')

    function applyFilter(phoneme) {
      let shown = 0
      figures.forEach((figure) => {
        const list = (figure.dataset.fonemas || '').split(' ')
        const match = phoneme === 'todos' || list.includes(phoneme)
        figure.classList.toggle('is-hidden', !match)
        if (match) shown += 1
      })
      visibleCount.textContent = String(shown)
      buttons.forEach((button) => {
        button.classList.toggle('is-active', button.dataset.phoneme === phoneme)
      })
    }

    buttons.forEach((button) => {
      button.addEventListener('click', () => applyFilter(button.dataset.phoneme))
    })
  </script>
</body>
</html>
`

await writeFile('public/acervo.html', html)
console.log(`Gerado public/acervo.html com ${figures.length} figuras e filtro por fonema`)
