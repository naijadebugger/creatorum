import DigitalTab from '../../features/audience-view/tabs/DigitalTab.js'
import LinksTab from '../../features/audience-view/tabs/LinksTab.js'
import FundItTab from '../../features/audience-view/tabs/FundItTab.js'
import ProductsTab from '../../features/audience-view/tabs/ProductsTab.js'
import TabLinks from '../../features/audience-view/layout/TabLinks.js'
import SearchBar from '../../components/ui/audience-view/SearchBar.js'
import { useTabStore } from '../../store/audience-view/useTabStore.js'

function AudienceView() {
  const activeAudienceTab = useTabStore((state) => state.activeAudienceTab)

  const renderTab = () => {
    switch (activeAudienceTab) {
      case 'links':
        return <LinksTab />
      case 'fundIt':
        return <FundItTab />
      case 'products':
        return <ProductsTab />
      case 'digital':
        return <DigitalTab />
      default:
        return <DigitalTab />
    }
  }

  return (
    <div>
      <TabLinks />
      <SearchBar />
      {renderTab()}
    </div>
  )
}

export default AudienceView
