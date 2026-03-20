import React from 'react'
import { type GadgetsAndThingsFundItAlias } from '../../../../types/audience-view-types/fundIt.types.js'
import { Link } from 'react-router-dom';

function FundItCard({slug, title, subtitle, image, btnText, action}: GadgetsAndThingsFundItAlias) {

    const cardBtnStyling = 'bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

    const renderContent = () => {
        // switch(slug) {
        //     case "contributeeeeee":
        //         return (
        //             <div className="flex items-center gap-x-4 shadow-sm rounded-3xl p-3 overflow-hidden"> 
        //             {/* use w-1/3 or a smaller fixed width like w-32 so it doesn't hog the screen */}
        //             {image && (
        //                 <img 
        //                 src={image} 
        //                 alt={title} 
        //                 className='w-32 h-32 object-cover rounded-2xl flex-shrink-0' 
        //                 />
        //             )}
                    
        //             {/* flex-1 to let the text fill the remaining space comfortably */}
        //             <div className='flex-1 flex flex-col gap-y-1'>
        //                 <p className='font-medium leading-tight'>{title}</p>
        //                 {subtitle && <p className='text-xs opacity-90'>{subtitle}</p>}
                        
        //                 <button className={`${cardBtnStyling}`}>
        //                 {btnText}
        //                 </button>
        //             </div> 
        //             </div>
        //         );

        //         case "fundingggggg": 
        //             return (
        //                 <div className="flex items-center gap-x-4 shadow-sm rounded-3xl p-3 overflow-hidden"> 
        //             {/* use w-1/3 or a smaller fixed width like w-32 so it doesn't hog the screen */}
        //             {image && (
        //                 <img 
        //                 src={image} 
        //                 alt={title} 
        //                 className='w-32 h-32 object-cover rounded-2xl flex-shrink-0' 
        //                 />
        //             )}
                    
        //             {/* flex-1 to let the text fill the remaining space comfortably */}
        //             <div className='flex-1 flex flex-col gap-y-1'>
        //                 <p className='font-medium leading-tight'>{title}</p>
        //                 {subtitle && <p className='text-xs opacity-90'>{subtitle}</p>}
                        
        //                 <button className={`${cardBtnStyling}`}>
        //                 {btnText}
        //                 </button>
        //             </div> 
        //             </div>
        //             );

        //             // default product card styling
        //             default:
        //                 return (
        //                 <div className="bg-white flex flex-col justify-center p-2 rounded-lg border  border-gray-200 shadow-sm">
        //                     <div className='bg-gray-100 h-24 rounded-md mb-2 flex items-center justify-center'>
        //                     <img src={image} alt={title} className='w-full h-full object-cover' /> 
        //                     </div>
        //                     <p className='font-medium text-sm truncate'>{title}</p>
        //                     {subtitle && <p className='text-xs text-gray-500 truncate'>{subtitle}</p>}

        //                     {slug === "get-tickets" && <p className='text-red-300'>Offer ends in 3 days.</p>}
        //                     <button className={cardBtnStyling}>{btnText}</button>
        //                 </div>
                        // );

        // switch(slug) {
        //     case "cleanup-of-gulf-of-guinea":
        //         return (
        //                 <div className="flex items-center gap-x-4 shadow-sm rounded-3xl p-3 overflow-hidden"> 
        //             {/* use w-1/3 or a smaller fixed width like w-32 so it doesn't hog the screen */}
        //             {image && (
        //                 <img 
        //                 src={image} 
        //                 alt={title} 
        //                 className='w-32 h-32 object-cover rounded-2xl shrink-0' 
        //                 />
        //             )}
                    
        //             {/* flex-1 to let the text fill the remaining space comfortably */}
        //             <div className='flex-1 flex flex-col gap-y-1'>
        //                 <p className='font-medium leading-tight'>{title}</p>
        //                 {subtitle && <p className='text-xs opacity-90'>{subtitle}</p>}
                        
        //                 <button className={`${cardBtnStyling}`}>
        //                 {btnText}
        //                 </button>
        //             </div> 
        //             </div>
        //             );
        //             default :
        //                 return (
        //                     <div className="bg-white flex flex-col justify-center p2 py-5 my-5 rounded-lg border  border-gray-200 shadow-sm">
        //                     <div className='bg-gray-100 h-24 rounded-md mb-2 flex items-center justify-center'>
        //                     <img 
        //                         src={image} 
        //                         alt={title} 
        //                         // className='w-full h-full objectcover'
        //                         className='w-100 h-32 objectcover'
                                
        //                     /> 
        //                     </div>
        //                     <p className='font-medium text-sm truncate'>{title}</p>
        //                     {subtitle && <p className='text-xs text-gray-500 truncate'>{subtitle}</p>}

        //                     <button className={cardBtnStyling}>{btnText}</button>
        //                 </div>
        //                 );

        // }

        // Use a conditional or switch to check for the 'horizontal' layout cards
  if (slug === "cleanup-of-gulf-of-guinea") {
    return (
      <div className="flex items-center gap-x-4 shadow-sm rounded-3xl p-3 bg-white border border-gray-100 overflow-hidden">
        {image && (
          <img 
            src={image} 
            alt={title} 
            className='w-28 h-28 object-cover rounded-2xl shrink-0' 
          />
        )}
        <div className='flex-1 flex flex-col gap-y-2'>
          <p className='font-bold text-sm leading-tight'>{title}</p>
          {subtitle && <p className='text-[10px] text-gray-500 line-clamp-2'>{subtitle}</p>}
          <button className={`${cardBtnStyling} w-fit px-6 text-xs mt-1`}>
            {btnText}
          </button>
        </div>
      </div>
    );
  }

  // Default: Vertical Card (for sheep, contribute, and funding)
  return (
    <div className="bg-white flex flex-col p-2 rounded-2xl border border-gray-100 shadow-sm h-full">
      <div className='bg-gray-50 h-32 rounded-xl mb-2 overflow-hidden'>
        <img src={image} alt={title} className='w-full h-full object-cover' />
      </div>
      <div className="flex flex-col flex-1 justify-between gap-y-2 p-1">
        <div>
          <p className='font-bold text-[13px] leading-tight line-clamp-2'>{title}</p>
          {subtitle && <p className='text-[10px] text-gray-400 line-clamp-2 mt-1'>{subtitle}</p>}
        </div>
        <button className={`${cardBtnStyling} w-full text-xs py-2`}>
          {btnText}
        </button>
      </div>
    </div>
  );
        }
    // }



  return (
    // <Link to={`/audience-view/gadgets-and-things/fund-it/${slug}`}>{renderContent()}</Link>
    <Link to={`/audience-view/gadgets-and-things/fund-it/${slug}`}>
        {renderContent()}
    </Link>
  )
}

export default FundItCard