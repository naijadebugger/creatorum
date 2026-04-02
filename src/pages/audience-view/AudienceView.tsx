import React from 'react'
import { useState, useEffect } from 'react'
import DigitalTab from '../../features/audience-view/tabs/DigitalTab.js'
import LinksTab from '../../features/audience-view/tabs/LinksTab.js'
import FundItTab from '../../features/audience-view/tabs/FundItTab.js'
import ProductsTab from '../../features/audience-view/tabs/ProductsTab.js'
// import { useAudienceTab } from '../../context/audience-view-context/AudienceViewTabContext.js'
import Header from '../../components/ui/Header.js'
import ProfileSection from '../../components/ui/ProfileSection.js'
import TabLinks from '../../features/audience-view/layout/TabLinks.js'
import SearchBar from '../../components/ui/audience-view/SearchBar.js'
import ShareModal from '../../components/modals/ShareModal.js'
import UserProfileCard from '../../components/ui/UserProfileCard.js'
import { useTabStore } from '../../store/audience-view/useTabStore.js'
// import { gadgetsAndThingsProducts } from '../../data/audience-view/gadgets-and-things.js'

function AudienceView() {
    // const { activeTab,setActiveTab } = useAudienceTab();
    const activeAudienceTab = useTabStore((state) => state.activeAudienceTab);

    const renderTab = () => {
        switch (activeAudienceTab) {
            case "links": 
                return <LinksTab />

            case "fundIt":
                return <FundItTab />

            case "products":
                return <ProductsTab />

            case "digital":
                return <DigitalTab/>
            default: 

            return <h1>TabNotFound</h1>
        }
    }


    return (
        <div className=''>
            {/* <ProfileSection /> */}
            {/* <UserProfileCard /> */}
            {/* tab links */} <TabLinks />
            {/* search Digitals header */} <SearchBar />

      
            {renderTab()}
        </div>
        // </>
    )
}

export default AudienceView