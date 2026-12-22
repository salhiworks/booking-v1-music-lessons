import type { CSSProperties } from 'react'
import { Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { ServiceName } from '@/components/ServiceName'
import { HangingNote, MarginNote, NoteGlyph } from './Note'

/** Where each note sits, in half spaces from the top line: a small tune that repeats after eight lessons. */
const TUNE = [4, 2, 3, 1, 2, 3, 0, 2]

/** Lessons on one line of music, so no line is left with a single note when it can be helped. Long words get wider columns. */
function perLine(n: number, names: string[] = []) {
  const longWord = names.some((name) => name.split(/\s+/).some((word) => word.length > 12))
  const wide = n <= 4 || (n <= 6 && !longWord) ? n : n <= 6 || n === 9 ? 3 : 4
  const medium = n <= 3 ? n : n === 4 ? 2 : 3
  return { '--per-line': wide, '--per-line-md': medium } as CSSProperties
}

/**
 * The lessons, written on a staff. Each one is a note whose value is its length, hung over its name, minutes,
 * price and "Book". Phones turn the page on its side: the staff becomes the left margin.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()
  const lengths = [...new Set(services.map((s) => s.duration_minutes))].sort((a, b) => a - b).slice(0, 5)

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-[72px] overflow-x-clip">
      <div className="wrap pb-20 pt-20 md:pb-16 md:pt-28 lg:pb-20 lg:pt-32">
        <div className="flex flex-col gap-x-12 gap-y-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="services-title" className="title lg:max-w-[8.4em] lg:shrink-0">
            Lessons and prices
          </h2>
          {lengths.length > 1 && (
            <div className="min-w-0 lg:pb-1.5">
              <p className="text-balance text-[17px] text-ink">The longer the note, the longer the lesson.</p>
              <ul className="mt-1 flex flex-wrap gap-x-6 gap-y-1" aria-hidden="true">
                {lengths.map((m) => (
                  <li key={m} className="tnum flex items-center gap-1 text-[15px] text-ink-muted">
                    <NoteGlyph minutes={m} className="h-8 w-8" />
                    {m} min
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {setup === 'loading' ? (
          <div className="staff-list mt-10 md:mt-14" style={perLine(6)} aria-busy="true">
            <span className="sr-only" role="status">
              Loading the lessons…
            </span>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="staff-item">
                <div className="staff-space" />
                <div className="skeleton h-6 w-3/4" />
                <div className="skeleton mt-3 h-5 w-1/2" />
                <div className="skeleton mt-3 h-20" />
                <div className="skeleton mt-5 h-11 w-24" />
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="mt-10">
            <p>{setup !== 'ready' ? 'The list of lessons will appear here soon.' : 'No lessons are open for online booking right now.'}</p>
            {phone && (
              <a href={telHref(phone)} className="btn-secondary mt-4">
                <Phone size={16} aria-hidden="true" /> Call {phone} to book
              </a>
            )}
          </div>
        ) : (
          <ul className="staff-list mt-10 md:mt-14" style={perLine(services.length, services.map((s) => s.name))}>
            {services.map((s, i) => {
              const step = TUNE[i % TUNE.length]
              const start = i === 0 && services.length > 1 && /\btrial\b/i.test(s.name)
              return (
                <li key={s.id} className={`staff-item ${start ? 'is-start' : ''}`}>
                  <div className="staff-space">
                    {start && <p className="staff-start">Start here</p>}
                    <HangingNote minutes={s.duration_minutes} step={step} className="staff-note max-md:hidden" />
                    <MarginNote minutes={s.duration_minutes} step={8 - step} className="staff-note md:hidden" />
                  </div>
                  <h3 className="staff-name" lang="en">
                    <ServiceName name={s.name} />
                  </h3>
                  <p className="tnum mt-1.5 text-[18px] font-bold text-ink">
                    <span className="whitespace-nowrap">{s.duration_minutes} min</span>
                    <span aria-hidden="true" className="px-2 font-normal">
                      /
                    </span>
                    <span className="sr-only">, </span>
                    <wbr />
                    <span className="whitespace-nowrap">{formatFee(s.price) ?? 'Price on request'}</span>
                  </p>
                  <p className="mt-2 max-w-[38ch] break-words text-[16px] leading-[1.5] text-ink-muted">{s.description}</p>
                  <div className="staff-book">
                    <button type="button" onClick={() => requestBooking({ serviceId: s.id })} className="btn-outline" aria-label={`Book ${s.name}`}>
                      Book
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
