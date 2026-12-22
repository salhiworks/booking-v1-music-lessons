import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'
import { images } from '@/data/images'
import { Duotone } from './Duotone'

/** Hours, closures and contact details, printed as a small folded concert program. All of it comes from the dashboard. */
export function Location() {
  const { loading, known, days, closures } = useWeek()
  const { address, phone, email } = useBusinessIdentity()
  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-[72px]">
      <div className="wrap py-20 lg:py-28">
        <h2 id="location-title" className="title">
          Hours and location
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12">
          <Duotone image={images.room} className="duo-room lg:col-span-4" />
          <div className="program lg:col-span-8">
            <div className="program-page">
              <h3 className="program-title">Hours</h3>
              {loading ? (
                <div className="mt-6 space-y-3" aria-hidden="true">
                  {Array.from({ length: 7 }, (_, i) => (
                    <div key={i} className="skeleton h-6" />
                  ))}
                </div>
              ) : !known ? (
                <p className="mt-6 text-center text-ink-muted">Opening hours will be published soon.</p>
              ) : (
                <table className="program-table">
                  <caption className="sr-only">Opening hours, Monday to Sunday, in the business’s local time</caption>
                  <tbody>
                    {days.map((d) => (
                      <tr key={d.dow} className={d.isToday ? 'is-today' : ''}>
                        <th scope="row">
                          <span>
                            {d.name}
                            {d.isToday && <span className="sr-only"> (today)</span>}
                          </span>
                        </th>
                        <td className="tnum">
                          <span>{d.open ? `${d.opens} – ${d.closes}` : 'Closed'}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {!loading && closures.length > 0 && (
                <div className="mt-7 text-center">
                  <h4 className="font-sans text-[16px] font-bold tracking-normal">Also closed</h4>
                  <ul className="mt-1 text-[16px]">
                    {closures.map((b) => (
                      <li key={b.id}>
                        <span className="tnum">{formatDateKey(b.blocked_date, 'short')}</span>
                        {b.reason && <span className="text-ink-muted">, {b.reason}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="program-page">
              <h3 className="program-title">Where</h3>
              {!loading && (
                <div className="mt-6 flex flex-1 flex-col items-center gap-6 text-center">
                  {address && (
                    <div>
                      <p className="max-w-[24ch] break-words text-[20px] leading-[1.4]">{address}</p>
                      <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="link mt-1 inline-flex min-h-[44px] items-center">
                        Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                      </a>
                    </div>
                  )}
                  <ul className="mt-auto">
                    {phone && (
                      <li>
                        <a href={telHref(phone)} className="tnum inline-flex min-h-[44px] items-center text-[18px] font-semibold underline-offset-4 hover:underline" aria-label={`Call ${phone}`}>
                          {phone}
                        </a>
                      </li>
                    )}
                    {email && (
                      <li>
                        <a href={`mailto:${email}`} className="inline-flex min-h-[44px] items-center break-all text-[17px] underline-offset-4 hover:underline">
                          {email}
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
