import React from 'react'
import { useParams } from "react-router-dom";
import { gadgetsAndThingsDigital } from '../../../../../data/audience-view/gadgets-and-things.js';
import { type GadgetsAndThingsDigitalAlias } from '../../../../types/audience-view-types/digital.types.js';
import { useState, useEffect, useCallback } from 'react';
import Form from '../../../ui/audience-view/Form.js';
import Header from '../../../ui/audience-view/Header.js';
// import { useCart } from '../context/CartContext'

function DigitalDetails() {
    let params = useParams();
    let productDetails = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).find(item => item.slug === params.slug);
    console.log("DigitalDetails", productDetails)

    // const closeWaitList = (): void => setIsJoinWaitListActive(false);
  return (
    <div className='p-4'>
        {/* header */}
        <Header  headerTitle=' '/>
        <div>

            <img src={productDetails?.image} alt=""  className='size-full'/>
            {/* <p>{productDetails?.title}</p> */}
            {/* <p>{productDetails?.details}</p> */}
            <p>{productDetails?.subtitle}</p>

            {/* <Form isEmailVisible={true} isPickupDestinationVisible={false} submitBtnTitle={'Sign Up Here!'} /> */}
            {/* // Inside DigitalDetails.tsx */}
            {/* <Form 
                // isEmailVisible={true} 
                // isPickupDestinationVisible={false} 

                activeProduct={productDetails} // This passes "Download", "Buy Now", etc.
            /> */}
            <Form  activeProduct={productDetails} isEmailVisible={true} isPickupDestinationVisible={false} />

            <p className='font-bold'>More From This Creator</p>
            {/* {gadgetsAndThingsDigital.filter(item => item.slug !== params.slug).slice(Math.floor(Math.random() * 3) + 1, 3).map(d =>  */}
            {gadgetsAndThingsDigital.filter(item => item.slug !== params.slug).slice(0,3).map(d =>
                <div key={d.slug} className='my-3'>
                    <img src={d.image} alt={d.title} />
                    <p>{d.title}</p>
                </div>
            )}
        </div>
    </div>
    
  )
}

export default DigitalDetails