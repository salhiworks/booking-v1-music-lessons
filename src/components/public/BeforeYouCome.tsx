import { images } from '@/data/images'
import { Duotone } from './Duotone'

/** The first lesson in four bars. Plain, honest and easy for the owner to edit here. */
const BARS = [
  { title: 'Say hello', body: 'Talk about the music you like and what made you want to play or sing.' },
  { title: 'Try it out', body: 'Try the instrument for the first time, or play something you already know.' },
  { title: 'Learn one small thing', body: 'A chord, a rhythm or a few notes, then play it together.' },
  { title: 'Take it home', body: 'Agree on what to practice before next time. A little, often, is plenty.' },
]

const NOTES = [
  {
    title: 'What to bring',
    body: 'Your instrument, if it can travel. Any music you already play from. A pencil. If you don’t have an instrument yet, say so in the notes when you book.',
  },
  {
    title: 'Booking for a child',
    body: 'A parent or guardian makes the request with their own contact details. In the notes, give only the child’s first name and level.',
  },
]

export function BeforeYouCome() {
  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-[72px] bg-band">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="pt-2 md:col-span-6 md:pt-20 lg:pt-28">
            <h2 id="before-title" className="title">
              Your first lesson
            </h2>
            <p className="mt-5 max-w-[34ch] text-[19px] leading-[1.5] text-ink">
              Nobody expects you to be good yet. This is how the time is usually spent.
            </p>
          </div>
          {/* Two sleeves, one pulled up over the edge of the band. */}
          <div className="order-first grid grid-cols-2 gap-4 md:order-none md:col-span-6 md:gap-6 lg:gap-8">
            <Duotone image={images.firstLesson} className="-mt-8 self-start md:-mt-12 lg:-mt-16" />
            <Duotone image={images.guitar} className="mt-6 self-start md:mt-14 lg:mt-20" />
          </div>
        </div>

        <ol className="bars mt-12 md:mt-16 lg:mt-20">
          {BARS.map((b, i) => (
            <li key={b.title} className="bar">
              <span className="bar-no tnum" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="text-[23px] font-bold leading-[1.15] lg:text-[26px]">{b.title}</h3>
              <p className="mt-3 max-w-[34ch] text-[17px] leading-[1.5] text-ink">{b.body}</p>
            </li>
          ))}
        </ol>

        <dl className="grid grid-cols-1 gap-x-8 gap-y-8 pb-20 pt-12 md:grid-cols-2 lg:pb-28 lg:pt-14">
          {NOTES.map((n) => (
            <div key={n.title}>
              <dt className="text-[17px] font-bold text-ink">{n.title}</dt>
              <dd className="mt-1 max-w-[52ch] text-[17px] text-ink">{n.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
