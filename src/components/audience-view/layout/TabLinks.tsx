import React from 'react'
import { useState, useEffect } from 'react'
import DigitalICon from '/images/audience-view-page/tab-links/digital-logo-iconify.png'
import ProductsIcon from '/images/audience-view-page/tab-links/products-logo.png'
import FundItIcon from '/images/audience-view-page/tab-links/fund-it-logo.png'
import LinksIcon from '/images/audience-view-page/tab-links/link-logo.png'
import { useTab } from '../../../context/audience-view-context/TabContext.js'
import { type TabType} from '../../../context/audience-view-context/TabContext.js'

function TabLinks() {
    const { activeTab, setActiveTab } = useTab();
    // const handleSwitchTabs = <TabType>(arg: TabType): void => {
//     JSX element 'TabType' has no corresponding closing tag.ts(17008)
// 'TabType' only refers to a type, but is being used as a value here.ts(2693)
// any
    // const handleSwitchTabs = <TabType,>(arg: TabType): void => {
    const handleSwitchTabs = <T extends TabType>(arg: T): void => {
        // type TabType = 'digital' | 'products' | 'fundIt' | 'links';
        setActiveTab(arg)
    }

    const tabLinks = [
        {id: "digital", title: "Digital", src: DigitalICon}, 
        {id: "products", title: "Products", src: ProductsIcon},
        {id: "fundIt", title: "Fund it", src: FundItIcon},
        {id: "links", title: "Links", src: LinksIcon},
    ]
    
    // ${tabLink.id === activeTab && ' border-b-8 border-b-[#1F7F5C]'}    
  return (
    <nav className='grid grid-cols-4 items-center py-4 px-2'>
        {tabLinks?.map(tabLink => 
            <div
                key={tabLink.title} 
                onClick={() => handleSwitchTabs(tabLink.id as TabType)}
                className={`flex items-center justify-center gap-2 cursor-pointer
                ${tabLink.id === activeTab 
                ? 'text-[#1F7F5C] relative after:content-[""] after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-full after:rounded-full after:bg-gradient-to-r after:from-[#1F7F5C] after:to-[#4ade80]' 
                : 'text-gray-600'}

                `}
            >
                <img src={tabLink.src} width='20' height='20' alt={tabLink.title} />
                <p className='text-sm font-medium'>{tabLink.title}</p>
            </div>
        )}
    </nav>
  )
}

export default TabLinks