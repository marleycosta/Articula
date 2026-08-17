import { useEffect, useRef, useState } from 'react'
import type { Figure } from '../data/figures'
import { formatPhonemeList, type PhonemeId } from '../data/phonemes'
import { renderBoard } from '../lib/export'

type Props = {
  figures: Figure[]
  phonemes: PhonemeId[]
  pulse: number
}

export function BoardPreview({ figures, phonemes, pulse }: Props) {
  const [error, setError] = useState('')
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (figures.length === 0) return
    let cancelled = false
    renderBoard(figures, phonemes)
      .then((board) => {
        if (cancelled || !canvasRef.current) return
        const preview = canvasRef.current
        const ctx = preview.getContext('2d')
        if (!ctx) return
        preview.width = board.width
        preview.height = board.height
        ctx.drawImage(board, 0, 0)
        setError('')
      })
      .catch(() => {
        if (!cancelled) setError('Não foi possível montar a prancha.')
      })
    return () => {
      cancelled = true
    }
  }, [figures, phonemes, pulse])

  if (figures.length === 0) return null

  return (
    <figure
      className="m-0 w-full animate-settle overflow-hidden rounded-lg border border-line bg-surface"
      key={pulse}
    >
      <canvas
        ref={canvasRef}
        className="block h-auto w-full"
        aria-label={`Prancha ${formatPhonemeList(phonemes)}`}
      />
      {error ? <figcaption className="m-0 p-2 text-[0.9rem] leading-snug text-muted">{error}</figcaption> : null}
    </figure>
  )
}
