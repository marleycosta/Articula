type Props = {
  onClick: () => void
  label?: string
}

export function BrandTitle({ onClick, label = 'Início' }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="m-0 cursor-pointer border-0 bg-transparent p-0 text-left text-[clamp(44px,10vw,56px)] font-semibold leading-[0.92] tracking-tighter text-ink appearance-none outline-none [-webkit-tap-highlight-color:transparent]"
    >
      Articula
    </button>
  )
}
