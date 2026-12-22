import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'
import { Address } from './Address'
import { Email } from './Email'

/** The back of the sleeve: the name large on salmon, the practical details below, and a final barline. */
export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  return (
    <footer className="coda">
      <div className="wrap coda-bar pt-16 lg:pb-6 lg:pt-24">
        <div className="coda-in">
          <p className="coda-name">{name || SITE.fallbackName}</p>
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 text-[17px] sm:grid-cols-2 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)]">
            {address && (
              <div>
                <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="inline-block min-h-[44px] break-words underline-offset-4 hover:underline">
                  <Address value={address} />
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </div>
            )}
            {(phone || email) && (
              <div className="-mt-2.5">
                {phone && (
                  <a href={telHref(phone)} className="tnum flex min-h-[44px] items-center underline-offset-4 hover:underline">
                    {phone}
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="flex min-h-[44px] items-center underline-offset-4 hover:underline">
                    <Email value={email} />
                  </a>
                )}
              </div>
            )}
            {groups.length > 0 && (
              <ul className="space-y-1.5 sm:max-lg:col-start-2 sm:max-lg:row-span-2 sm:max-lg:row-start-1">
                {groups.map((g) => (
                  <li key={g.label} className="flex flex-wrap justify-between gap-x-4">
                    <span>{g.label}</span>
                    <span className="tnum">{g.hours}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 border-t border-ink pt-3 text-[15px] lg:mt-16">
            <p>
              © {new Date().getFullYear()} {name || SITE.fallbackName}
            </p>
            <Link to="/admin" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">
              Owner sign-in
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
