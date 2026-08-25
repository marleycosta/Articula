import { useEffect, useState } from 'react'
import { BoardPreview } from '../components/BoardPreview'
import { BrandTitle } from '../components/BrandTitle'
import { Footer } from '../components/Footer'
import { PhonemePicker } from '../components/PhonemePicker'
import type { Figure } from '../data/figures'
import type { PhonemeId } from '../data/phonemes'
import { cx } from '../lib/cx'
import { downloadCanvas, renderBoard } from '../lib/export'
import { pickFigures, shuffleInPlace } from '../lib/select'

const controlField =
  'grid w-full gap-1.5 justify-items-center border-0 p-0 m-0'
const fieldTitle = 'text-ink text-[1.12rem] font-semibold tracking-tight text-center'
const chipBase =
  'inline-flex h-[44px] w-full min-w-0 items-center justify-center rounded-md border border-line px-2.5 text-[0.95rem] font-normal leading-none appearance-none outline-none cursor-pointer [-webkit-tap-highlight-color:transparent]'
const actionBtn =
  'w-full cursor-pointer rounded-md border border-line bg-surface px-3 py-2.5 text-[0.95rem] font-semibold text-ink appearance-none outline-none desk:min-w-0 desk:flex-1'
const MAX_QUANTITY = 60

type Props = {
  onAcervo: () => void
}

export function Home({ onAcervo }: Props) {
  const [phonemes, setPhonemes] = useState<PhonemeId[]>([])
  const [omit, setOmit] = useState<PhonemeId[]>([])
  const [quantity, setQuantity] = useState('')
  const [allowRepeat, setAllowRepeat] = useState(false)
  const [figures, setFigures] = useState<Figure[]>([])
  const [pulse, setPulse] = useState(0)
  const [notice, setNotice] = useState('')
  const [toast, setToast] = useState('')
  const [errors, setErrors] = useState({ phonemes: false, quantity: false })

  useEffect(() => {
    document.title = 'Articula'
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  function generate() {
    const rawQty = Number(quantity)
    const noPhoneme = phonemes.length === 0
    const noQty = quantity.trim() === '' || !Number.isFinite(rawQty) || rawQty < 1

    if (noPhoneme || noQty) {
      setErrors({ phonemes: noPhoneme, quantity: noQty })
      if (noPhoneme && noQty) {
        setToast('Selecione ao menos 1 fonema e informe a quantidade.')
      } else if (noPhoneme) {
        setToast('Selecione ao menos 1 fonema.')
      } else {
        setToast('Informe a quantidade de figuras.')
      }
      return
    }

    setErrors({ phonemes: false, quantity: false })

    const qty = Math.min(MAX_QUANTITY, Math.floor(rawQty))
    const next = pickFigures(phonemes, qty, allowRepeat, omit)
    setFigures(next)
    setPulse((value) => value + 1)
    if (next.length === 0) {
      setNotice(
        omit.length > 0
          ? 'Não há figuras com esses fonemas sem os omitidos.'
          : 'Não há figuras para esses fonemas.',
      )
      return
    }
    if (!allowRepeat && next.length < qty) {
      setNotice(`Há ${next.length} figuras compatíveis. A prancha saiu com todas elas.`)
      return
    }
    setNotice('')
  }

  function clearBoard() {
    setFigures([])
    setNotice('')
  }

  function resetHome() {
    setPhonemes([])
    setOmit([])
    setQuantity('')
    setAllowRepeat(false)
    setToast('')
    setErrors({ phonemes: false, quantity: false })
    clearBoard()
  }

  function shuffleBoard() {
    if (figures.length < 2) return
    setFigures(shuffleInPlace([...figures]))
    setPulse((value) => value + 1)
  }

  async function exportBoard(type: 'png' | 'jpg') {
    if (figures.length === 0) return
    const canvas = await renderBoard(figures, phonemes)
    const stamp = phonemes.join('-').toLowerCase()
    downloadCanvas(canvas, `articula-${stamp}.${type}`, type)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <div className="mx-auto w-[calc(100%-20px)] max-w-[920px] flex-1 py-5 pb-10">
      <header className="mb-5">
        <BrandTitle onClick={resetHome} label="Início: limpar filtros e prancha" />
        <p className="mt-1.5 text-base leading-snug text-muted">
          Escolha os fonemas e quantas figuras quer para gerar a prancha.{' '}
          <button
            type="button"
            onClick={onAcervo}
            className="cursor-pointer border-0 bg-transparent p-0 font-medium text-ink appearance-none outline-none hover:text-accent"
          >
            Ver acervo
          </button>
        </p>
      </header>

      <div className="grid gap-5">
        <PhonemePicker
          title="Fonemas"
          description="Toque nos fonemas. Pode escolher mais de um."
          selected={phonemes}
          onChange={(next) => {
            setPhonemes(next)
            setOmit((current) => current.filter((id) => !next.includes(id)))
            clearBoard()
            if (next.length > 0) setErrors((current) => ({ ...current, phonemes: false }))
          }}
          error={errors.phonemes}
          errorMessage="Selecione ao menos 1 fonema."
        />

        <PhonemePicker
          title="Omitir fonemas"
          titleNote="- opcional"
          description="Figuras com esses sons não entram na prancha."
          selected={omit}
          disabled={phonemes}
          onChange={(next) => {
            setOmit(next)
            clearBoard()
          }}
        />

        <aside
          className="grid w-full grid-cols-1 items-end gap-4 desk:grid-cols-3 desk:gap-x-4 desk:gap-y-3"
          aria-label="Opções"
        >
          <div className={controlField} role="group" aria-labelledby="repeat-label">
            <span id="repeat-label" className={fieldTitle}>
              Permitir repetição
            </span>
            <div className="grid w-full grid-cols-2 gap-1.5">
              <button
                type="button"
                className={cx(chipBase, allowRepeat ? 'bg-surface text-ink' : 'bg-accent text-surface')}
                onClick={() => setAllowRepeat(false)}
              >
                Não
              </button>
              <button
                type="button"
                className={cx(chipBase, allowRepeat ? 'bg-accent text-surface' : 'bg-surface text-ink')}
                onClick={() => setAllowRepeat(true)}
              >
                Sim
              </button>
            </div>
          </div>

          <label className={controlField}>
            <span className={fieldTitle}>Quantidade</span>
            <span className="relative block w-full">
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={MAX_QUANTITY}
                maxLength={2}
                placeholder={`1–${MAX_QUANTITY}`}
                value={quantity}
                onChange={(event) => {
                  const digits = event.target.value.replace(/\D/g, '').slice(0, 2)
                  clearBoard()
                  if (digits === '') {
                    setQuantity('')
                    return
                  }
                  const num = Number(digits)
                  if (num > MAX_QUANTITY) {
                    setQuantity(String(MAX_QUANTITY))
                    setToast(`A quantidade máxima por prancha é ${MAX_QUANTITY}.`)
                  } else {
                    setQuantity(digits)
                  }
                  setErrors((current) => ({ ...current, quantity: false }))
                }}
                className={cx(
                  'h-[44px] w-full appearance-none rounded-md border border-line bg-surface px-2.5 text-center text-[0.95rem] leading-none text-ink outline-none placeholder:text-placeholder',
                  errors.quantity
                    ? 'border-error focus:border-error focus:shadow-[0_0_0_1px_var(--color-error)]'
                    : 'focus:border-accent focus:shadow-[0_0_0_1px_var(--color-accent)]',
                )}
              />
              {errors.quantity ? (
                <span className="mt-1 mb-2 block text-center text-[0.78rem] leading-tight text-error desk:absolute desk:top-[calc(100%+4px)] desk:right-0 desk:left-0 desk:mt-0 desk:mb-0">
                  Informe a quantidade.
                </span>
              ) : (
                <span className="mt-1 block text-center text-[0.72rem] leading-tight text-muted desk:absolute desk:top-[calc(100%+4px)] desk:right-0 desk:left-0 desk:mt-0">
                  Máximo {MAX_QUANTITY}
                </span>
              )}
            </span>
          </label>

          <button
            type="button"
            className="inline-flex h-[44px] w-full cursor-pointer items-center justify-center rounded-md border border-line bg-accent px-3.5 text-base font-semibold leading-none text-surface appearance-none outline-none [-webkit-tap-highlight-color:transparent] hover:bg-accent-deep"
            onClick={generate}
          >
            Gerar prancha
          </button>
        </aside>
      </div>

      {figures.length > 0 ? (
        <section className="mt-7 grid justify-items-center gap-3">
          <BoardPreview figures={figures} phonemes={phonemes} pulse={pulse} />
          {notice ? <p className="m-0 text-[0.9rem] leading-snug text-muted">{notice}</p> : null}
          <div className="flex w-full flex-col gap-1.5 desk:flex-row desk:flex-wrap">
            <button type="button" onClick={generate} className={actionBtn}>
              Gerar novamente
            </button>
            <button type="button" onClick={shuffleBoard} className={actionBtn}>
              Embaralhar
            </button>
            <button type="button" onClick={() => void exportBoard('png')} className={actionBtn}>
              Baixar PNG
            </button>
            <button type="button" onClick={() => void exportBoard('jpg')} className={actionBtn}>
              Baixar JPG
            </button>
          </div>
        </section>
      ) : null}

      {toast ? (
        <div
          className="fixed bottom-6 left-1/2 z-40 w-[min(420px,calc(100%-24px))] -translate-x-1/2 animate-toast-in rounded-lg bg-ink px-4 py-3 text-center text-[0.95rem] font-semibold text-surface shadow-[0_10px_28px_rgba(42,36,32,0.22)]"
          role="status"
          aria-live="polite"
        >
          {toast}
        </div>
      ) : null}
      </div>

      <Footer />
    </div>
  )
}
