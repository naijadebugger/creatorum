import { Link } from 'react-router-dom'
import { type GadgetsAndThingsFundItAlias } from '../../../../types/audience-view-types/fundIt.types.js'

const actionClassName =
  'inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-[#2d8a64] to-[#4ade80] px-6 py-1.5 text-xs font-semibold text-white shadow-lg shadow-emerald-200/50 transition-opacity hover:opacity-90'

function FundItCard({ slug, title, subtitle, image, btnText }: GadgetsAndThingsFundItAlias) {
  const destination = `/audience-view/gadgets-and-things/fund-it/${slug}`

  if (slug === 'cleanup-of-gulf-of-guinea') {
    return (
      <Link
        to={destination}
        aria-label={`${btnText}: ${title}`}
        className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F7F5C]"
      >
        <div className="flex items-center gap-x-4 overflow-hidden rounded-3xl border border-gray-100 bg-white p-3 shadow-sm transition-shadow group-hover:shadow-md">
          {image && (
            <img
              src={image}
              alt=""
              className="h-28 w-28 shrink-0 rounded-2xl object-cover"
              loading="lazy"
            />
          )}
          <div className="flex min-w-0 flex-1 flex-col items-start gap-y-2">
            <p className="text-sm font-bold leading-tight text-gray-900">{title}</p>
            {subtitle && <p className="line-clamp-2 text-[10px] text-gray-500">{subtitle}</p>}
            <span className={`${actionClassName} mt-1`}>{btnText}</span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={destination}
      aria-label={`${btnText}: ${title}`}
      className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F7F5C]"
    >
      <div className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-2 shadow-sm transition-shadow group-hover:shadow-md">
        <div className="mb-2 h-32 overflow-hidden rounded-xl bg-gray-50">
          <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="flex flex-1 flex-col justify-between gap-y-2 p-1">
          <div>
            <p className="line-clamp-2 text-[13px] font-bold leading-tight text-gray-900">{title}</p>
            {subtitle && <p className="mt-1 line-clamp-2 text-[10px] text-gray-500">{subtitle}</p>}
          </div>
          <span className={`${actionClassName} w-full py-2`}>{btnText}</span>
        </div>
      </div>
    </Link>
  )
}

export default FundItCard
