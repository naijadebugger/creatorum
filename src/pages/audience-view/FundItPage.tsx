import { Link, useParams } from 'react-router-dom'
import { gadgetsAndThingsFundIt } from '../../../data/audience-view/gadgets-and-things.js'
import FundItDetails from '../../features/audience-view/cards/fund-it/FundItDetails.js'

export default function FundItPage() {
  const { slug } = useParams()
  const campaignExists = gadgetsAndThingsFundIt.some((campaign) => campaign.slug === slug)

  if (!campaignExists) {
    return (
      <section className="mx-auto max-w-xl space-y-3 px-4 py-16 text-center">
        <h1 className="text-xl font-semibold text-gray-900">Campaign not found</h1>
        <p className="text-sm text-gray-600">This Fund It campaign may have been moved or is no longer available.</p>
        <Link to="/audience-view" className="inline-flex rounded-full bg-[#1F7F5C] px-5 py-2 text-sm font-semibold text-white">
          Back to storefront
        </Link>
      </section>
    )
  }

  return <FundItDetails />
}
