import React from 'react'
import { useState, useEffect } from 'react'

import AudienceViewCard from './components/cards/digital/DigitalCard.js'
import { gadgetsAndThingsDigital } from './data/gadgets-and-things.js'
import ProfileSection from './components/layout/ProfileSection.js'
import TabLinks from './components/layout/TabLinks.js'
import DigitalTab from './components/tabs/DigitalTab.js'
import LinksTab from './components/tabs/LinksTab.js'
import FundItTab from './components/tabs/FundItTab.js'
import ProductsTab from './components/tabs/ProductsTab.js'

function AudienceView() {
    // interface ActiveTab {
    //     tab :
    // }
    // const [ aciveTab, setActiveTab ] = useState<string>("digital")
    // const [ activeTab, setActiveTab ] = useState<"digital" | "products" | "fundIt" | "links" >("digital");
    const [ activeTab, setActiveTab ] = useState<"digital" | "products" | "fundIt" | "links" >("products");

    const renderTab = () => {
        switch (activeTab) {
            case "links": 
                return <LinksTab />

            case "fundIt":
                return <FundItTab />

            case "products":
                return <ProductsTab />

            default :
                return <DigitalTab />
        }
    }


    return (
        <>
            {renderTab()}
        </>
    )
}

export default AudienceView