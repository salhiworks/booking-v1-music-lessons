/** An address on two lines: the street, then everything after the first comma. The text itself is unchanged. */
export function Address({ value }: { value: string }) {
  const comma = value.indexOf(',')
  if (comma < 0) return <>{value}</>
  return (
    <>
      <span className="block">{value.slice(0, comma + 1)} </span>
      <span className="block">{value.slice(comma + 1).trim()}</span>
    </>
  )
}
