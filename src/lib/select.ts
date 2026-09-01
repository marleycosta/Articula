import { FIGURES, type Figure } from '../data/figures'
import type { PhonemeId } from '../data/phonemes'

export function shuffleInPlace<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

export function pickFigures(
  phonemes: PhonemeId[],
  quantity: number,
  allowRepeat: boolean,
  omit: PhonemeId[] = [],
  maxRepeat: number = 2,
): Figure[] {
  const pool = FIGURES.filter(
    (figure) =>
      phonemes.some((phoneme) => figure.fonemas.includes(phoneme)) &&
      !omit.some((phoneme) => figure.fonemas.includes(phoneme)),
  )

  if (pool.length === 0 || quantity < 1) return []

  if (!allowRepeat) {
    const copy = shuffleInPlace([...pool])
    return copy.slice(0, Math.min(quantity, copy.length))
  }

  const expandedPool: Figure[] = []
  for (const figure of pool) {
    for (let i = 0; i < maxRepeat; i++) {
      expandedPool.push(figure)
    }
  }

  const shuffled = shuffleInPlace(expandedPool)
  return shuffled.slice(0, Math.min(quantity, shuffled.length))
}