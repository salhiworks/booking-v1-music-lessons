/**
 * A lesson's length as a note value: 60 minutes is a whole note, 30 a half, 45 a dotted half.
 * Any other length takes the closest value, so the owner can set whatever minutes they like.
 */
export type NoteShape = 'quarter' | 'half' | 'whole' | 'double'

export interface NoteValue {
  minutes: number
  shape: NoteShape
  dotted: boolean
}

const VALUES: NoteValue[] = [
  { minutes: 15, shape: 'quarter', dotted: false },
  { minutes: 22.5, shape: 'quarter', dotted: true },
  { minutes: 30, shape: 'half', dotted: false },
  { minutes: 45, shape: 'half', dotted: true },
  { minutes: 60, shape: 'whole', dotted: false },
  { minutes: 90, shape: 'whole', dotted: true },
  { minutes: 120, shape: 'double', dotted: false },
]

export function noteValue(minutes: number): NoteValue {
  const m = Number.isFinite(minutes) && minutes > 0 ? minutes : 30
  const far = (v: NoteValue) => Math.abs(Math.log(v.minutes / m))
  return VALUES.reduce((best, v) => (far(v) < far(best) ? v : best))
}
