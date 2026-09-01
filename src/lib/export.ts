import type { Figure } from '../data/figures'
import { site } from '../data/site'
import { formatPhonemeList, type PhonemeId } from '../data/phonemes'
import { A5_HEIGHT, A5_WIDTH, cellPosition, computeLayout } from './layout'

const imageCache = new Map<string, HTMLImageElement>()

function emojiSrc(id: string): string {
  return `/emojis/${id}.png`
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const cached = imageCache.get(src)
  if (cached) return Promise.resolve(cached)

  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => {
      imageCache.set(src, image)
      resolve(image)
    }
    image.onerror = () => reject(new Error(`Falha ao carregar ${src}`))
    image.src = src
  })
}

export async function renderBoard(
  figures: Figure[],
  phonemes: PhonemeId[],
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas')
  canvas.width = A5_WIDTH
  canvas.height = A5_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas indisponível')

  await document.fonts.ready

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, A5_WIDTH, A5_HEIGHT)

  const layout = computeLayout(figures.length)

  ctx.fillStyle = '#1b1d21'
  ctx.font = '600 84px "IBM Plex Sans", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillText(formatPhonemeList(phonemes), A5_WIDTH / 2, layout.titleY)

  const images = await Promise.all(
    figures.map((figure) =>
      loadImage(emojiSrc(figure.id)).catch(() => null),
    ),
  )

  figures.forEach((_, index) => {
    const { x, y } = cellPosition(layout, index, figures.length)
    const pad = layout.size * 0.08
    const image = images[index]
    if (!image) return
    ctx.drawImage(image, x + pad, y + pad, layout.size - pad * 2, layout.size - pad * 2)
  })

  return canvas
}

function drawCredit(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const credit = site.fono.boardCredit
  const creditMargin = 72
  ctx.fillStyle = '#7a7168'
  ctx.font = '400 30px "IBM Plex Sans", sans-serif'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'bottom'
  ctx.fillText(credit, width - creditMargin, height - creditMargin)
}

export function downloadCanvas(canvas: HTMLCanvasElement, filename: string) {
  const exportCanvas = document.createElement('canvas')
  exportCanvas.width = canvas.width
  exportCanvas.height = canvas.height
  const exportCtx = exportCanvas.getContext('2d')
  if (!exportCtx) return

  exportCtx.drawImage(canvas, 0, 0)
  drawCredit(exportCtx, exportCanvas.width, exportCanvas.height)

  exportCanvas.toBlob(
    (blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      link.click()
      URL.revokeObjectURL(url)
    },
    'image/jpeg',
    0.92,
  )
}