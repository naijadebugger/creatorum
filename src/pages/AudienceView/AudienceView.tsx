import React from 'react'
import { useState, useEffect } from 'react'
import ProfilePic from '../../assets/audience-view-page/profile-pic.png'
import DigitalICon from '../../assets/audience-view-page/tab-links/digital-logo-iconify.png'
import ProductsIcon from '../../assets/audience-view-page/tab-links/products-logo.png'
import FundItIcon from '../../assets/audience-view-page/tab-links/fund-it-logo.png'
import LinksIcon from '../../assets/audience-view-page/tab-links/link-logo.png'
import AudienceViewCard from './components/AudienceViewCard.js'
import { gadgetsAndThingsDigital } from '../AudienceView/data/gadgets-and-things.js'

function AudienceView() {
    interface GadgetsAndThingsDigitalAlias {
        id: number;
        slug: string;
        title: string;
        subtitle?: string;
        image: string;
        price?: number;
    }

    const tabLinks = [
        {title: "Digital", src: DigitalICon}, 
        {title: "Products", src: ProductsIcon},
        {title: "Fund it", src: FundItIcon},
        {title: "Links", src: LinksIcon},
    ]

    // special cards
    const mentorshipSession = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).find(p => p.slug === 'mentorship-session');
    const myNewTemplate = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).find(p => p.slug === 'my-new-template');
    
    // regular cards
    const regularProducts = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).filter(p => 
        p.slug !== 'mentorship-session' && p.slug !== 'my-new-template'
    );

    return (
        <div className="max-w-md mx-auto bg-white min-h-screen">
            {/* Header with back button */}
            {/* <div className='flex items-center px-4 py-4 space-x-4 border-b'>
                <button onClick={() => console.log("go back where??")}>
                    <svg width="26" height="23" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.43934 9.98528C-0.146447 10.5711 -0.146447 11.5208 0.43934 12.1066L9.98528 21.6525C10.5711 22.2383 11.5208 22.2383 12.1066 21.6525C12.6924 21.0668 12.6924 20.117 12.1066 19.5312L3.62132 11.0459L12.1066 2.56066C12.6924 1.97487 12.6924 1.02513 12.1066 0.439339C11.5208 -0.146448 10.5711 -0.146448 9.98528 0.439339L0.43934 9.98528ZM24.5 12.5459H26V9.54594H24.5V11.0459V12.5459ZM1.5 11.0459V12.5459H24.5V11.0459V9.54594H1.5V11.0459Z" fill="#2C2C2C"/>
                    </svg>
                </button>
                <h1 className='font-semibold text-lg'>Gadgets and Things</h1>
            </div> */}

            {/* profile section with quote */}
            {/* <div className='relative flex items-center px-4 py-6 border-b'>
                <div className='flex items-center gap-3'>
                    <img className='w-12 h-12 rounded-full' src={ProfilePic} alt="Profile" />
                    <div>
                        <p className='text-sm text-gray-600'>“One for all”</p>
                        <p className='font-medium'>Welcome to Gadgets and Things!</p>
                    </div>
                </div>
            </div> */}
            
            {/* tab links */}
            {/* <div className='grid grid-cols-4 items-center py-4 px-2 border-b'>
                {tabLinks?.map(tabLink => 
                    <div key={tabLink.title} className='flex items-center justify-center gap-2'>
                        <img src={tabLink.src} width='20' height='20' alt={tabLink.title} />
                        <p className='text-sm font-medium'>{tabLink.title}</p>
                    </div>
                )}
            </div> */}

            {/* search products header */}
            {/* <div className='px-4 py-4'>
                <h2 className='text-lg font-semibold'>Search Products</h2>
            </div> */}

        <div className='flex justify-centr pl-4 py-4 space-x-2'>
            <button
                onClick={() => console.log("go back where??")}>
                <svg width="26" height="23" viewBox="0 0 26 23" fill="none" xmlns="http:www.w3.org/2000/svg">
                <path d="M0.43934 9.98528C-0.146447 10.5711 -0.146447 11.5208 0.43934 12.1066L9.98528 21.6525C10.5711 22.2383 11.5208 22.2383 12.1066 21.6525C12.6924 21.0668 12.6924 20.117 12.1066 19.5312L3.62132 11.0459L12.1066 2.56066C12.6924 1.97487 12.6924 1.02513 12.1066 0.439339C11.5208 -0.146448 10.5711 -0.146448 9.98528 0.439339L0.43934 9.98528ZM24.5 12.5459H26V9.54594H24.5V11.0459V12.5459ZM1.5 11.0459V12.5459H24.5V11.0459V9.54594H1.5V11.0459Z" fill="#2C2C2C"/>
                </svg>
            </button>
            <h1 className='text-center'>Gadgets and Things</h1>
         </div>

            <div className='relative grid place-items-center gap-y-3 gap-x-3'>
                {/* <div></div> */}
                {/* <p className='bg-red-200 p-10 w-full text-center'>“One for all”</p> */}
                <div className='relative bg-red-200 px-35 py-10 w-ful text-center'>
                    <p>“One for all”</p>
                    <img className='absolute left-0' src={ProfilePic} alt="" />
                </div>
                <p className='pl-5'>Welcome to Gadgets and Things!</p>
                
            </div>
        
            <div className='flex bg-blue-200 justify-center items-center gap-x-6 w-1/ m-3 p-3'>
                {tabLinks?.map(tabLink => 
                <div key={tabLink.title} className='flex space-x-1'>
                    <div>
                        <img src={tabLink.src} width='15' height='15' alt="" />
                    </div>
                    <p className='text-sm align-text-'>{tabLink.title}</p>
                </div>
            ) }
            </div>

            {/* products display with specific order */}
            <div className='px-4 pb-6 space-y-6'>
                {/* mentorship session at the top */}
                {mentorshipSession && (
                    <div className="w-full">
                        <AudienceViewCard 
                            key={mentorshipSession.id}
                            slug={mentorshipSession.slug}
                            title={mentorshipSession.title}
                            subtitle={mentorshipSession.subtitle || ""}
                            image={mentorshipSession.image}
                            price={mentorshipSession.price ?? 0}
                        />
                    </div>
                )}

                {/* regular cards in the middle, wrapped in a grid) */}
                {regularProducts.length > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                        {regularProducts.map(p => (
                            <AudienceViewCard 
                                key={p.id}
                                slug={p.slug}
                                title={p.title}
                                subtitle={p.subtitle || ""}
                                image={p.image}
                                price={p.price ?? 0}
                            />
                        ))}
                    </div>
                )}

                {/* my new template at the bottom */}
                {myNewTemplate && (
                    <div className="w-full">
                        <AudienceViewCard 
                            key={myNewTemplate.id}
                            slug={myNewTemplate.slug}
                            title={myNewTemplate.title}
                            subtitle={myNewTemplate.subtitle || ""}
                            image={myNewTemplate.image}
                            price={myNewTemplate.price ?? 0}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default AudienceView

// import React from 'react'
// import { useState, useEffect } from 'react'
// import ProfilePic from '../../assets/audience-view-page/profile-pic.png'
// // import DigitalICon from '../assets/audience-view-page/tab-links/digital-logo.png'
// import DigitalICon from '../../assets/audience-view-page/tab-links/digital-logo-iconify.png'
// import ProductsIcon from '../../assets/audience-view-page/tab-links/products-logo.png'
// import FundItIcon from '../../assets/audience-view-page/tab-links/fund-it-logo.png'
// import LinksIcon from '../../assets/audience-view-page/tab-links/link-logo.png'
// import { div, type title } from 'motion/react-client'
// import AudienceViewCard from './components/AudienceViewCard.js'

// import { gadgetsAndThingsDigital } from '../AudienceView/data/gadgets-and-things.js'

// // import 

// function AudienceView() {
//     interface GadgetsAndThingsDigitalAlias {
//         id: number;
//         slug: string;
//         title: string;
//         subtitle?: string;
//         image: string;
//         price?: number;
//     }

//     const tabLinks = [
//         {title: "Digital", src: DigitalICon}, 
//         {title: "Products", src: ProductsIcon},
//         {title: "Fund it", src: FundItIcon},
//         {title: "Links", src: LinksIcon},
//     ]

//     // Format price with commas
//     const formatPrice = (price: number) => {
//         return `NGN ${price.toLocaleString()}.00`;
//     }

//     // Define which cards are special (should be full width or outside the grid)
//     const specialCards = ['mentorship-session', 'my-new-template'];
    
//     // Filter products based on whether they're special or regular
//     const specialProducts = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).filter(p => 
//         specialCards.includes(p.slug)
//     );

//     console.log("specialProducts", specialProducts[0])
    
//     const regularProducts = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).filter(p => 
//         !specialCards.includes(p.slug)
//     );

//     return (
//         <div className="max-w-md mx-auto bg-white min-h-screen">
//             {/* Header with back button */}
//             <div className='flex items-center px-4 py-4 space-x-4 border-b'>
//                 <button onClick={() => console.log("go back where??")}>
//                     <svg width="26" height="23" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg">
//                         <path d="M0.43934 9.98528C-0.146447 10.5711 -0.146447 11.5208 0.43934 12.1066L9.98528 21.6525C10.5711 22.2383 11.5208 22.2383 12.1066 21.6525C12.6924 21.0668 12.6924 20.117 12.1066 19.5312L3.62132 11.0459L12.1066 2.56066C12.6924 1.97487 12.6924 1.02513 12.1066 0.439339C11.5208 -0.146448 10.5711 -0.146448 9.98528 0.439339L0.43934 9.98528ZM24.5 12.5459H26V9.54594H24.5V11.0459V12.5459ZM1.5 11.0459V12.5459H24.5V11.0459V9.54594H1.5V11.0459Z" fill="#2C2C2C"/>
//                     </svg>
//                 </button>
//                 <h1 className='font-semibold text-lg'>Gadgets and Things</h1>
//             </div>

//             {/* Profile section with quote */}
//             <div className='relative flex items-center px-4 py-6 border-b'>
//                 <div className='flex items-center gap-3'>
//                     <img className='w-12 h-12 rounded-full' src={ProfilePic} alt="Profile" />
//                     <div>
//                         <p className='text-sm text-gray-600'>“One for all”</p>
//                         <p className='font-medium'>Welcome to Gadgets and Things!</p>
//                     </div>
//                 </div>
//             </div>
            
//             {/* Tab links */}
//             <div className='grid grid-cols-4 items-center py-4 px-2 border-b'>
//                 {tabLinks?.map(tabLink => 
//                     <div key={tabLink.title} className='flex items-center justify-center gap-2'>
//                         <img src={tabLink.src} width='20' height='20' alt={tabLink.title} />
//                         <p className='text-sm font-medium'>{tabLink.title}</p>
//                     </div>
//                 )}
//             </div>

//             {/* Search Products header */}
//             <div className='px-4 py-4'>
//                 <h2 className='text-lg font-semibold'>Search Products</h2>
//             </div>

//             {/* Products display with proper layout */}
//             <div className='px-4 pb-6'>
//                 {/* Special cards - rendered outside the grid (full width) */}
//                 {specialProducts.length > 0 && (
//                     <div className="space-y-4 mb-6 ">
//                         {Array.from(specialProducts[0]).map(p => (
//                             <AudienceViewCard 
//                                 key={p.id}
//                                 slug={p.slug}
//                                 title={p.title}
//                                 subtitle={p.subtitle || ""}
//                                 image={p.image}
//                                 // price={p.price}
//                                 price={p.price ?? 0}
//                                 // No grid classes here - these take full width
//                             />
//                         ))}
//                     </div>
//                 )}

//                 {/* Regular cards - ALL wrapped in a SINGLE grid div */}
//                 {regularProducts.length > 0 && (
//                     <div className="grid grid-cols-3 gap-3 bg-blue-300">
//                         {regularProducts.map(p => (
//                             <AudienceViewCard 
//                                 key={p.id}
//                                 slug={p.slug}
//                                 title={p.title}
//                                 subtitle={p.subtitle || ""}
//                                 image={p.image}
//                                 // price={p.price}
//                                 price={p.price ?? 0}
//                             />
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </div>
//     )
// }

// export default AudienceView


// import React from 'react'
// import { useState, useEffect } from 'react'
// import ProfilePic from '../../assets/audience-view-page/profile-pic.png'
// // import DigitalICon from '../assets/audience-view-page/tab-links/digital-logo.png'
// import DigitalICon from '../../assets/audience-view-page/tab-links/digital-logo-iconify.png'
// import ProductsIcon from '../../assets/audience-view-page/tab-links/products-logo.png'
// import FundItIcon from '../../assets/audience-view-page/tab-links/fund-it-logo.png'
// import LinksIcon from '../../assets/audience-view-page/tab-links/link-logo.png'
// import { div, type title } from 'motion/react-client'
// import AudienceViewCard from './components/AudienceViewCard.js'

// import { gadgetsAndThingsDigital } from '../AudienceView/data/gadgets-and-things.js'

// // import 


// function AudienceView() {
//     interface GadgetsAndThingsDigitalAlias {
//         id: number;
//         slug: string;
//         title: string;
//         subtitle?: string;
//         image: string;
//         price?: number;
//     }

//     // const [gadgetsAndThings, setGadgetsAndThings] = useState<GadgetsAndThingsDigitalAlias[]>([]);

//     // useEffect(() => {
//     //     // fetch("/gadgets-and-things.json")
//     //     fetch("/gadgets-and-things.js")
//     //         .then((res) => res.json())  
//     //         .then((data) => setGadgetsAndThings(data));
//     // }, []);

//     // console.log(gadgetsAndThings)

//     const tabLinks = [
//         {title: "Digital", src: DigitalICon}, 
//         {title: "Products", src: ProductsIcon},
//         {title: "Fund it", src: FundItIcon},
//         {title: "Links", src: LinksIcon},
//     ]

//     // format price with commas
//     const formatPrice = (price: number) => {
//         return `NGN ${price.toLocaleString()}.00`;
//     }

//   return (
//     <div>
//         <div className='flex justify-centr pl-4 py-4 space-x-2'>
//         <button
//         onClick={() => console.log("go back where??")}>
//             <svg width="26" height="23" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg">
//             <path d="M0.43934 9.98528C-0.146447 10.5711 -0.146447 11.5208 0.43934 12.1066L9.98528 21.6525C10.5711 22.2383 11.5208 22.2383 12.1066 21.6525C12.6924 21.0668 12.6924 20.117 12.1066 19.5312L3.62132 11.0459L12.1066 2.56066C12.6924 1.97487 12.6924 1.02513 12.1066 0.439339C11.5208 -0.146448 10.5711 -0.146448 9.98528 0.439339L0.43934 9.98528ZM24.5 12.5459H26V9.54594H24.5V11.0459V12.5459ZM1.5 11.0459V12.5459H24.5V11.0459V9.54594H1.5V11.0459Z" fill="#2C2C2C"/>
//             </svg>
//         </button>
//         <h1 className='text-center'>Gadgets and Things</h1>
//         </div>

//         <div className='relative grid place-items-center gap-y-3 gap-x-3'>
//             {/* <div></div> */}
//             {/* <p className='bg-red-200 p-10 w-full text-center'>“One for all”</p> */}
//             <div className='relative bg-red-200 px-35 py-10 w-ful text-center'>
//                 <p>“One for all”</p>
//                 <img className='absolute left-0' src={ProfilePic} alt="" />
//             </div>
//             <p className='pl-5'>Welcome to Gadgets and Things!</p>
            
//         </div>
        
//         <div className='flex bg-blue-200 justify-center items-center gap-x-6 w-1/ m-3 p-3'>
//             {tabLinks?.map(tabLink => 
//             <div key={tabLink.title} className='flex space-x-1'>
//                 <div>
//                     <img src={tabLink.src} width='15' height='15' alt="" />
//                 </div>
//                 <p className='text-sm align-text-'>{tabLink.title}</p>
//             </div>
//         ) }
//         </div>

//         {/* displayed products */}
//         {/* {gadgetsAndThings?.map(d =>  */}
//         {/* {(gadgetsAndThingsDigital: GadgetsAndThingsDigitalAlias)?.map(p =>  */}
//         {(gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[])?.map(p => 

//             // <div key={d.id}>
//                 <AudienceViewCard 
//                     key={p.id}
//                     slug={p.slug}
//                     title={p.title}
//                     // {p.subtitle !== undefined && subtitle={ p.subtitle} }
//                     // subtitle={p.subtitle !== undefined && p.subtitle}
//                     // subtitle={p.subtitle}
//                     subtitle={p.subtitle || ""}
//                     image={p.image}
//                     price={p.price || ""}
                    
//                     // styling='bg-blue-300'
//                 />
//             // </div>
//         )}
        
//         <div>
//             {/* <AudienceViewCard
            
//             /> */}
//         </div>
   


//     </div>
//   )
// }

// export default AudienceView