import React from 'react'
import { useParams } from "react-router-dom";
import { gadgetsAndThingsDigital } from '../../../data/gadgets-and-things.js';
import { useState, useEffect, useCallback } from 'react';
import AudienceViewForm from '../../ui/Form.js';
// import { useCart } from '../context/CartContext'

function DigitalDetails() {
    let params = useParams();
    let productDetails = gadgetsAndThingsDigital.find(item => item.slug === params.slug);
// DigitalDetails
    console.log(productDetails)

    // const closeWaitList = (): void => setIsJoinWaitListActive(false);
  return (
    <div className='p-4'>
        {/* header */}
        <div className='flex w-full justify-between items-center px-6 py-4'>
           <button onClick={() => console.log("go back")}>
                    {/* back arrow icon  */}
                    <svg width="26" height="23" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.43934 9.98528C-0.146447 10.5711 -0.146447 11.5208 0.43934 12.1066L9.98528 21.6525C10.5711 22.2383 11.5208 22.2383 12.1066 21.6525C12.6924 21.0668 12.6924 20.117 12.1066 19.5312L3.62132 11.0459L12.1066 2.56066C12.6924 1.97487 12.6924 1.02513 12.1066 0.439339C11.5208 -0.146448 10.5711 -0.146448 9.98528 0.439339L0.43934 9.98528ZM24.5 12.5459H26V9.54594H24.5V11.0459V12.5459ZM1.5 11.0459V12.5459H24.5V11.0459V9.54594H1.5V11.0459Z" fill="#2C2C2C"/>
                    </svg>
            </button>

            <div className='flex gap-x-3'>
             <button>
                {/* share icon */}
                <svg width="21" height="23" viewBox="0 0 21 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.84 12.76L13.67 16.74M13.66 5.76L6.84 9.74M19.25 4.25C19.25 5.90685 17.9069 7.25 16.25 7.25C14.5931 7.25 13.25 5.90685 13.25 4.25C13.25 2.59315 14.5931 1.25 16.25 1.25C17.9069 1.25 19.25 2.59315 19.25 4.25ZM7.25 11.25C7.25 12.9069 5.90685 14.25 4.25 14.25C2.59315 14.25 1.25 12.9069 1.25 11.25C1.25 9.59315 2.59315 8.25 4.25 8.25C5.90685 8.25 7.25 9.59315 7.25 11.25ZM19.25 18.25C19.25 19.9069 17.9069 21.25 16.25 21.25C14.5931 21.25 13.25 19.9069 13.25 18.25C13.25 16.5931 14.5931 15.25 16.25 15.25C17.9069 15.25 19.25 16.5931 19.25 18.25Z" stroke="#1E1E1E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
             </button>

            <button>
                {/* cart icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_796_3023)">
                <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6M10 21C10 21.5523 9.55228 22 9 22C8.44772 22 8 21.5523 8 21C8 20.4477 8.44772 20 9 20C9.55228 20 10 20.4477 10 21ZM21 21C21 21.5523 20.5523 22 20 22C19.4477 22 19 21.5523 19 21C19 20.4477 19.4477 20 20 20C20.5523 20 21 20.4477 21 21Z" stroke="#1E1E1E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <defs>
                <clipPath id="clip0_796_3023">
                <rect width="24" height="24" fill="white"/>
                </clipPath>
                </defs>
                </svg>
            </button>
            </div>
        </div>

        <div>

            <img src={productDetails?.image} alt=""  className='size-full'/>
            {/* <p>{productDetails?.title}</p> */}
            <p>{productDetails?.details}</p>
            <p>{productDetails?.subtitle}</p>

            {/* this form looks farmiliar. probably import the component from somewhere */}
            {/* <form action="">

            </form> */}
            <AudienceViewForm />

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