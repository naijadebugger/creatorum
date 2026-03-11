import React from 'react'
import { useState, useEffect } from 'react'
import DigitalTab from '../components/audience-view/tabs/DigitalTab.js'
import LinksTab from '../components/audience-view/tabs/LinksTab.js'
import FundItTab from '../components/audience-view/tabs/FundItTab.js'
import ProductsTab from '../components/audience-view/tabs/ProductsTab.js'
import { useTab } from '../context/audience-view-context/TabContext.js'
import Header from '../components/ui/audience-view/Header.js'
import ProfileSection from '../components/audience-view/layout/ProfileSection.js'
import TabLinks from '../components/audience-view/layout/TabLinks.js'
import SearchBar from '../components/ui/audience-view/SearchBar.js'
import ShareModal from '../components/modals/ShareModal.js'
// import { gadgetsAndThingsProducts } from '../../data/audience-view/gadgets-and-things.js'

function AudienceView() {
    const { activeTab,setActiveTab } = useTab();
    // const [isShareModalActive, setIsShareModalActive] = useState<boolean>(false);
    // const [selectedProduct, selectedProduct] = useState<string| null>(null)

    // useEffect(() => {
    //     gadgetsAndThingsProducts?.find(item =>  {
    //         const match = item.slug = 
    //     }
            
    //     )

    // },[selectedProduct])
    
    // interface ActiveTab {
    //     tab :
    // }
    // const [ aciveTab, setActiveTab ] = useState<string>("digital")
    // const [ activeTab, setActiveTab ] = useState<"digital" | "products" | "fundIt" | "links" >("digital");
    // const [ activeTab, setActiveTab ] = useState<"digital" | "products" | "fundIt" | "links" >("products");

    const renderTab = () => {
        switch (activeTab) {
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
        // <>
        // <div className='relative'>
        <div className=''>
            {/* header with back button */} <Header headerTitle=''  />
            {/* profile section with quote */} <ProfileSection />
            {/* tab links */} <TabLinks />
            {/* search Digitals header */} <SearchBar />

      
            {renderTab()}
        </div>
        // </>
    )
}

export default AudienceView