import { useEffect, useMemo, useState } from 'react'
import { BrandTitle } from '../components/BrandTitle'
import { Footer } from '../components/Footer'
import { FIGURES } from '../data/figures'
import { PHONEMES, formatPhoneme, type PhonemeId } from '../data/phonemes'
import { cx } from '../lib/cx'

type Filter = 'todos' | PhonemeId

type Props = {
  onHome: () => void
}

export function Acervo({ onHome }: Props) {
  const [filter, setFilter] = useState<Filter>('todos')

  const visible = useMemo(() => {
    if (filter === 'todos') return FIGURES
    return FIGURES.filter((figure) => figure.fonemas.includes(filter))
  }, [filter])

  useEffect(() => {
    document.title = `Acervo Articula — ${FIGURES.length} figuras`
  }, [])

  return (
    <div className="flex min-h-dvh flex-col">
      <div className="mx-auto w-[calc(100%-20px)] max-w-[1200px] flex-1 py-5 pb-10">
        <header className="mb-5">
          <BrandTitle onClick={onHome} />
          <h1 className="mt-3 m-0 text-[1.35rem] font-semibold tracking-tight text-ink">Acervo</h1>
          <p className="mt-1.5 m-0 text-base leading-snug text-muted">
            {visible.length} de {FIGURES.length} figuras
          </p>
          <div
            className="mt-3.5 flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filtrar por fonema"
          >
            <FilterChip
              label="Todos"
              active={filter === 'todos'}
              onClick={() => setFilter('todos')}
            />
            {PHONEMES.map((phoneme) => (
              <FilterChip
                key={phoneme.id}
                label={formatPhoneme(phoneme.id)}
                active={filter === phoneme.id}
                onClick={() => setFilter(phoneme.id)}
              />
            ))}
          </div>
        </header>

        {visible.length === 0 ? (
          <p className="m-0 text-[0.95rem] text-muted">Nenhuma figura para esse fonema.</p>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-3">
            {visible.map((figure) => (
              <figure
                key={figure.id}
                className="m-0 grid justify-items-center gap-2 rounded-lg border border-line bg-surface px-2 py-3 text-center"
              >
                <img
                  src={`/emojis/${figure.id}.png`}
                  alt={figure.nome}
                  width={72}
                  height={72}
                  loading="lazy"
                  className="size-[72px] object-contain"
                />
                <figcaption className="grid gap-0.5">
                  <strong className="text-[0.9rem] font-semibold text-ink">{figure.nome}</strong>
                  <span className="text-[0.75rem] text-muted">/{figure.transcricao}/</span>
                  <span className="text-[0.75rem] text-muted">
                    {figure.fonemas.map(formatPhoneme).join(' ')}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'min-h-[34px] min-w-[52px] cursor-pointer rounded-md border border-line px-2.5 py-1 text-[0.9rem] appearance-none outline-none [-webkit-tap-highlight-color:transparent]',
        active ? 'bg-accent text-surface' : 'bg-surface text-ink',
      )}
    >
      {label}
    </button>
  )
}
