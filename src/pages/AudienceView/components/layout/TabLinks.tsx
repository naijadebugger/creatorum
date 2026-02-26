import React from 'react'
import { useState, useEffect } from 'react'
import DigitalICon from '/images/audience-view-page/tab-links/digital-logo-iconify.png'
import ProductsIcon from '/images/audience-view-page/tab-links/products-logo.png'
import FundItIcon from '/images/audience-view-page/tab-links/fund-it-logo.png'
import LinksIcon from '/images/audience-view-page/tab-links/link-logo.png'

function TabLinks() {
    // const []

    const tabLinks = [
        {id: "digital", title: "Digital", src: DigitalICon}, 
        {id: "products", title: "Products", src: ProductsIcon},
        {id: "fundIt", title: "Fund it", src: FundItIcon},
        {id: "links", title: "Links", src: LinksIcon},
    ]

  return (
    <div className='grid grid-cols-4 items-center py-4 px-2'>
                {tabLinks?.map(tabLink => 
                    <div key={tabLink.title} className='flex items-center justify-center gap-2'>
                        <img src={tabLink.src} width='20' height='20' alt={tabLink.title} />
                        <p className='text-sm font-medium'>{tabLink.title}</p>
                    </div>
                )}
    </div>
  )
}

export default TabLinks