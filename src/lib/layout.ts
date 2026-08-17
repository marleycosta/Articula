export const A5_WIDTH = 2480
export const A5_HEIGHT = 1748

type BoardLayout = {
  cols: number
  rows: number
  size: number
  gapX: number
  gapY: number
  originX: number
  originY: number
  titleY: number
}

const MARGIN = 96
const TITLE_SPACE = 168

export function computeLayout(count: number): BoardLayout {
  const innerW = A5_WIDTH - MARGIN * 2
  const innerH = A5_HEIGHT - MARGIN * 2 - TITLE_SPACE
  const titleY = MARGIN + 28

  if (count <= 0) {
    return {
      cols: 1,
      rows: 1,
      size: 200,
      gapX: 0,
      gapY: 0,
      originX: MARGIN,
      originY: MARGIN + TITLE_SPACE,
      titleY,
    }
  }

  let best: BoardLayout | null = null

  for (let cols = 1; cols <= count; cols += 1) {
    const rows = Math.ceil(count / cols)
    const gapX = cols === 1 ? 0 : Math.min(72, 420 / cols)
    const gapY = rows === 1 ? 0 : Math.min(72, 320 / rows)
    const size = Math.min(
      (innerW - gapX * (cols - 1)) / cols,
      (innerH - gapY * (rows - 1)) / rows,
    )

    if (!best || size > best.size) {
      const gridW = cols * size + gapX * (cols - 1)
      const gridH = rows * size + gapY * (rows - 1)
      best = {
        cols,
        rows,
        size,
        gapX,
        gapY,
        originX: (A5_WIDTH - gridW) / 2,
        originY: MARGIN + TITLE_SPACE + (innerH - gridH) / 2,
        titleY,
      }
    }
  }

  if (!best) {
    throw new Error('Não foi possível calcular o layout')
  }

  return best
}

export function cellPosition(layout: BoardLayout, index: number, total: number) {
  const col = index % layout.cols
  const row = Math.floor(index / layout.cols)
  const inRow = Math.min(layout.cols, total - row * layout.cols)
  const rowWidth = inRow * layout.size + layout.gapX * Math.max(0, inRow - 1)
  const gridW = layout.cols * layout.size + layout.gapX * Math.max(0, layout.cols - 1)
  const offset = (gridW - rowWidth) / 2
  return {
    x: layout.originX + offset + col * (layout.size + layout.gapX),
    y: layout.originY + row * (layout.size + layout.gapY),
  }
}
