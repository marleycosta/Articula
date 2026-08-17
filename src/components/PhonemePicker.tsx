import { PHONEME_GROUPS, PHONEMES, formatPhoneme, type PhonemeId } from '../data/phonemes'
import { cx } from '../lib/cx'

type Props = {
  selected: PhonemeId[]
  onChange: (next: PhonemeId[]) => void
  error?: boolean
}

export function PhonemePicker({ selected, onChange, error = false }: Props) {
  function toggle(id: PhonemeId) {
    if (selected.includes(id)) {
      onChange(selected.filter((item) => item !== id))
      return
    }
    onChange([...selected, id])
  }

  return (
    <div
      className={cx(
        'grid w-full justify-items-start gap-0.5 rounded-lg border bg-surface px-4 py-3.5',
        error ? 'border-error' : 'border-line',
      )}
    >
      <span className="text-[1.12rem] font-semibold tracking-tight text-ink">Fonemas</span>
      <p className="m-0 text-[0.9rem] leading-snug text-muted">
        Toque nos fonemas. Pode escolher mais de um.
      </p>
      <div className="mt-3.5 grid w-full gap-3">
        {PHONEME_GROUPS.map((group) => (
          <section
            key={group}
            className="flex flex-col flex-wrap items-start gap-x-2.5 gap-y-2 desk:flex-row desk:items-center"
          >
            <h3 className="m-0 min-w-[6.5rem] shrink-0 text-xs font-semibold tracking-[0.06em] text-ink uppercase">
              {group}
            </h3>
            <div className="flex flex-wrap justify-start gap-1.5">
              {PHONEMES.filter((phoneme) => phoneme.group === group).map((phoneme) => {
                const active = selected.includes(phoneme.id)
                return (
                  <button
                    key={phoneme.id}
                    type="button"
                    className={cx(
                      'min-h-[34px] min-w-[52px] cursor-pointer rounded-md border border-line px-2.5 py-1 text-[0.95rem] appearance-none outline-none [-webkit-tap-highlight-color:transparent]',
                      active ? 'bg-accent text-surface' : 'bg-surface text-ink',
                    )}
                    onClick={() => toggle(phoneme.id)}
                    aria-pressed={active}
                  >
                    {formatPhoneme(phoneme.id)}
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>
      {error ? (
        <p className="mt-1 m-0 text-left text-[0.82rem] text-error">Selecione ao menos 1 fonema.</p>
      ) : null}
    </div>
  )
}
