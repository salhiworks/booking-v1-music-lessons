import { noteValue, type NoteShape } from '@/lib/noteValue'

/**
 * The notes, drawn in code. One staff space is 20 units, so a head is one space tall. Heads are placed by
 * their center; colors come from the .note-ink and .note-hole classes in index.css.
 */
function Head({ shape, cx, cy }: { shape: NoteShape; cx: number; cy: number }) {
  if (shape === 'whole' || shape === 'double') {
    return (
      <>
        <ellipse className="note-ink" cx={cx} cy={cy} rx="17" ry="10" />
        <ellipse className="note-hole" cx={cx} cy={cy} rx="8.4" ry="6.2" transform={`rotate(52 ${cx} ${cy})`} />
        {shape === 'double' && (
          <path className="note-ink" d={`M${cx - 23} ${cy - 13}h3v26h-3zM${cx + 20} ${cy - 13}h3v26h-3z`} />
        )}
      </>
    )
  }
  return (
    <>
      <ellipse className="note-ink" cx={cx} cy={cy} rx="13.4" ry="9.6" transform={`rotate(-24 ${cx} ${cy})`} />
      {shape === 'half' && <ellipse className="note-hole" cx={cx} cy={cy} rx="11" ry="5" transform={`rotate(-34 ${cx} ${cy})`} />}
    </>
  )
}

const stemmed = (shape: NoteShape) => shape === 'half' || shape === 'quarter'

/** Wide screens: a note on a level staff, its stem running down to the lesson's name. `step` counts from the top line. */
export function HangingNote({ minutes, step, className = '' }: { minutes: number; step: number; className?: string }) {
  const { shape, dotted } = noteValue(minutes)
  const cy = step * 10
  const cx = stemmed(shape) ? 13.5 : shape === 'double' ? 23 : 17
  return (
    <svg viewBox="0 -20 64 134" className={className} aria-hidden="true" focusable="false">
      {stemmed(shape) && <path className="note-ink" d={`M0 ${cy + 2}h2.600V114H0z`} />}
      <Head shape={shape} cx={cx} cy={cy} />
      {dotted && <circle className="note-ink" cx={cx + (stemmed(shape) ? 22 : 27)} cy={step % 2 ? cy : cy - 10} r="3.600" />}
    </svg>
  )
}

/** Phones: the same page turned on its side. The staff is the left margin and the stem points at the lesson's name. */
export function MarginNote({ minutes, step, className = '' }: { minutes: number; step: number; className?: string }) {
  const { shape, dotted } = noteValue(minutes)
  const cy = step * 10
  // The stem (or the middle of a stemless note) sits at 30 units from the top, level with the name.
  const cx = stemmed(shape) ? 18.300 : 30
  return (
    <svg viewBox="0 0 114 64" className={className} aria-hidden="true" focusable="false">
      <g transform="translate(80 0) rotate(90)">
        {stemmed(shape) && <path className="note-ink" d={`M28.700 ${cy - 2}h2.600V-34h-2.600z`} />}
        <Head shape={shape} cx={cx} cy={cy} />
        {dotted && <circle className="note-ink" cx={cx + (stemmed(shape) ? 23 : 27)} cy={step % 2 ? cy : cy - 10} r="3.600" />}
      </g>
    </svg>
  )
}

/** A small upright note for the key and the booking form. */
export function NoteGlyph({ minutes, className = 'h-8 w-8' }: { minutes: number; className?: string }) {
  const { shape, dotted } = noteValue(minutes)
  const stem = stemmed(shape)
  const cx = stem ? 20 : 26
  const cy = stem ? 48 : 32
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {stem && <path className="note-ink" d={`M${cx + 10} 4h3v${cy - 6}h-3z`} />}
      <Head shape={shape} cx={cx} cy={cy} />
      {dotted && <circle className="note-ink" cx={cx + (stem ? 23 : 27)} cy={cy - 4} r="4" />}
    </svg>
  )
}
