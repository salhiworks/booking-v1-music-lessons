/** An email address that may only break after the "@" (or inside a very long domain, as a last resort). */
export function Email({ value }: { value: string }) {
  const at = value.indexOf('@')
  if (at < 0) return <>{value}</>
  return (
    <span className="min-w-0 [overflow-wrap:anywhere]">
      {value.slice(0, at + 1)}
      <wbr />
      {value.slice(at + 1)}
    </span>
  )
}
