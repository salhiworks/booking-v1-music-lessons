import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { todayStatus } from '@/lib/openStatus'
import { mapsHref, telHref } from '@/lib/links'
import { scrollThenFocus } from '@/lib/scrollFocus'
import { images } from '@/data/images'
import { Duotone } from './Duotone'

/**
 * The front of the sleeve: the headline runs off the salmon block onto the white, the square photo sits
 * across the block's edge, and today's hours, address and phone are set beside it like sleeve credits.
 */
export function Hero() {
  const { hours, blocked, timeZone } = useBusiness()
  const { address, phone } = useBusinessIdentity()
  const status = todayStatus(hours, blocked, timeZone)
  const label = status?.match(/^\D*/)?.[0] ?? '' // the words before the first time, so a narrow column breaks there
  return (
    <section id="top" aria-labelledby="hero-title" className="sleeve scroll-mt-24">
      <div className="wrap">
        <div className="sleeve-grid">
          <div className="sleeve-block" aria-hidden="true" />
          <h1 id="hero-title" className="sleeve-title">
            {/* The type is sized to this headline: "Music lessons," fills the width. Keep new lines about as long. */}
            <span className="block">
              Music <br className="lg:hidden" />
              lessons,{' '}
            </span>
            <span className="block">one to one.</span>
          </h1>
          <div className="sleeve-lead">
            <p className="text-[19px] leading-[1.5] text-ink lg:text-[20px]">
              Start an instrument, or pick one up again. Choose a lesson, ask for a time and bring the music you like.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 lg:mt-8">
              <a
                href="#book"
                onClick={(e) => {
                  const book = document.getElementById('book')
                  if (!book) return
                  e.preventDefault()
                  scrollThenFocus(book, document.getElementById('book-title'))
                }}
                className="btn-primary h-[56px] px-8 text-[17px]"
              >
                Book a lesson
              </a>
              <a href="#services" className="link hidden min-h-[44px] items-center text-[17px] sm:inline-flex">
                Lessons and prices
              </a>
            </div>
          </div>
          <Duotone image={images.hero} eager className="sleeve-photo" />
          <ul className="sleeve-credits">
            {status && (
              <li className="tnum font-semibold">
                <span>
                  {label}
                  <span className="whitespace-nowrap">{status.slice(label.length)}</span>
                </span>
              </li>
            )}
            {address && (
              <li>
                <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="break-words underline-offset-4 hover:underline">
                  {address}
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            )}
            {phone && (
              <li>
                <a href={telHref(phone)} className="tnum underline-offset-4 hover:underline" aria-label={`Call ${phone}`}>
                  {phone}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}
