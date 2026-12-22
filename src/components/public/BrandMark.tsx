/** The mark: a final barline, thin then thick, as at the end of a piece. The business name beside it is the real label. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path d="M8 3h5v34H8zM19 3h14v34H19z" fill="currentColor" />
    </svg>
  )
}
