import { type GadgetsAndThingsFundItAlias } from '../../../types/audience-view-types/fundIt.types.js'
import { gadgetsAndThingsFundIt } from '../../../../data/audience-view/gadgets-and-things.js'
import FundItCard from '../cards/fund-it/FundItCard.js'

function FundItTab() {
  const gridSlugs = ['contribute', 'funding']
  const campaigns = gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]
  const gridCards = campaigns.filter((campaign) => gridSlugs.includes(campaign.slug))
  const regularCards = campaigns.filter((campaign) => !gridSlugs.includes(campaign.slug))

  return (
    <section aria-label="Fund It campaigns" className="min-h-screen space-y-6 bg-[#F9FBFA] p-4">
      <div className="space-y-4">
        {regularCards.map((card) => (
          <FundItCard key={card.id} {...card} subtitle={card.subtitle || ''} />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {gridCards.map((card) => (
          <FundItCard key={card.id} {...card} subtitle={card.subtitle || ''} />
        ))}
      </div>
    </section>
  )
}

export default FundItTab
