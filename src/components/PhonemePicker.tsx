import { PHONEME_GROUPS, PHONEMES, formatPhoneme, type PhonemeId } from '../data/phonemes'
import { cx } from '../lib/cx'

type Props = {
  title: string
  titleNote?: string
  description: string
  selected: PhonemeId[]
  onChange: (next: PhonemeId[]) => void
  disabled?: PhonemeId[]
  error?: boolean
  errorMessage?: string
}

export function PhonemePicker({
  title,
  titleNote,
  description,
  selected,
  onChange,
  disabled = [],
  error = false,
  errorMessage,
}: Props) {
  function toggle(id: PhonemeId) {
    if (disabled.includes(id)) return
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
      <span className="text-[1.12rem] font-semibold tracking-tight text-ink">
        {title}
        {titleNote ? (
          <span className="font-normal text-[0.9rem] leading-snug text-muted">
            {' '}
            {titleNote}
          </span>
        ) : null}
      </span>
      <p className="m-0 text-[0.9rem] leading-snug text-muted">{description}</p>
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
                const isDisabled = disabled.includes(phoneme.id)
                return (
                  <button
                    key={phoneme.id}
                    type="button"
                    disabled={isDisabled}
                    className={cx(
                      'min-h-[34px] min-w-[52px] rounded-md border border-line px-2.5 py-1 text-[0.95rem] appearance-none outline-none [-webkit-tap-highlight-color:transparent]',
                      isDisabled
                        ? 'cursor-not-allowed bg-line/40 text-muted'
                        : active
                          ? 'cursor-pointer bg-accent text-surface'
                          : 'cursor-pointer bg-surface text-ink',
                    )}
                    onClick={() => toggle(phoneme.id)}
                    aria-pressed={active}
                    aria-disabled={isDisabled}
                    title={
                      isDisabled
                        ? 'Já está entre os fonemas selecionados'
                        : undefined
                    }
                  >
                    {formatPhoneme(phoneme.id)}
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>
      {error && errorMessage ? (
        <p className="mt-1 m-0 text-left text-[0.82rem] text-error">{errorMessage}</p>
      ) : null}
    </div>
  )
}
