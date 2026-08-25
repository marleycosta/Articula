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

  const picked: Figure[] = []
  for (let i = 0; i < quantity; i += 1) {
    picked.push(pool[Math.floor(Math.random() * pool.length)])
  }
  return picked
}
