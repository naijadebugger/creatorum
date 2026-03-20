import React from 'react'
import { type GadgetsAndThingsFundItAlias } from '../../../types/audience-view-types/fundIt.types.js'
import { gadgetsAndThingsFundIt } from '../../../../data/audience-view/gadgets-and-things.js'
import FundItCard from '../cards/fund-it/FundItCard.js';


function FundItTab() {  

  // note to self: the way i'm structuring the layout may break it in the future because the expected item from the API can change
  // and since i'm conditionally rendering based on the slug, it would break the layout
  // TRY RENDERING BASED  ON THE POSITION IN THE ARRAY SINCE WE KNOW THE EXPECTED ARRAY LENGTH??

  // special cards
  // const contribute = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).find(p => p.slug === 'contribute');
  // const funding = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).find(p => p.slug === "funding");

  // cards at the bottom grid
  // const gridSlugs = ['contribute', 'funding'];
  // const gridCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => gridSlugs.includes(p.slug));

  // const regularCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => !gridSlugs.includes(p.slug));

  // const cleanupOfGulfOofGuinea = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).find(p => p.slug === "cleanup-of-gulf-of-guinea");


  // regular cards
  // const regularCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p =>p.slug !== 'contribute' && 'funding' );
  // const regularCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p =>p.slug === 'help-save-sheep' &&  'cleanup-of-gulf-of-guinea');
  // const regularCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => {
  //   console.log("p", p.slug === 'help-save-sheep' || 'cleanup-of-gulf-of-guinea', p.slug )
  //   p.slug === 'help-save-sheep' &&  'cleanup-of-gulf-of-guinea' 
  // return p.slug === 'help-save-sheep' && 'cleanup-of-gulf-of-guinea' &&'funding'
  //   });
  // const regularCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).find(p =>p.slug === 'help-save-sheep' ||  'cleanup-of-gulf-of-guinea');

  // Inside FundItTab.js
const gridSlugs = ['contribute', 'funding'];
const gridCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => gridSlugs.includes(p.slug));

// This will contain 'cleanup' AND 'help-save-sheep'
const regularCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => !gridSlugs.includes(p.slug));
  
  console.log("regularCards", regularCards)

  // return (
  //   <div className='min-h-screen p-4'>
  //     {/* <div>
  //       {cleanupOfGulfOofGuinea && (
  //         <div>
  //           <FundItCard 
  //             key={cleanupOfGulfOofGuinea.id}
  //             id={cleanupOfGulfOofGuinea.id}
  //             slug={cleanupOfGulfOofGuinea.slug}
  //             title={cleanupOfGulfOofGuinea.title}
  //             subtitle={cleanupOfGulfOofGuinea.subtitle || ""}
  //             image={cleanupOfGulfOofGuinea.image}
  //             btnText={cleanupOfGulfOofGuinea.btnText}
  //             action={cleanupOfGulfOofGuinea.action}
  //           />
  //         </div>
  //       )}
  //     </div> */}

  //     <div>
  //       {regularCards.length > 0 && (
  //        <div className="">
  //         {regularCards.map(regularCard => (
  //           <FundItCard 
  //             key={regularCard.id}
  //             id={regularCard.id}
  //             slug={regularCard.slug}
  //             title={regularCard.title}
  //             subtitle={regularCard.subtitle || ""}
  //             image={regularCard.image}
  //             btnText={regularCard.btnText}
  //             action={regularCard.action}
  //           />
  //         ))}
  //        </div>
  //       )}
  //     </div>

  //     <div className=" bg-white grid grid-cols-2 gap-3">
  //       {/* {contribute && (
  //         <div>
  //           <FundItCard 
  //             key={contribute.id}
  //             id={contribute.id}
  //             slug={contribute.slug}
  //             title={contribute.title}
  //             subtitle={contribute.subtitle || ""}
  //             image={contribute.image}
  //             btnText={contribute.btnText}
  //             action={contribute.action}
  //           />
  //         </div>
  //       )}

  //       {funding && (
  //         <div>
  //           <FundItCard 
  //             key={funding.id}
  //             id={funding.id}
  //             slug={funding.slug}
  //             title={funding.title}
  //             subtitle={funding.subtitle || ""}
  //             image={funding.image}
  //             btnText={funding.btnText}
  //             action={funding.action}
  //           />
  //         </div>
  //       )} */}

  //       {gridCards.length > 0 && (
  //         <>{gridCards.map(gridCard => 
  //           <FundItCard 
  //             key={gridCard.id}
  //             id={gridCard.id}
  //             slug={gridCard.slug}
  //             title={gridCard.title}
  //             subtitle={gridCard.subtitle || ""}
  //             image={gridCard.image}
  //             btnText={gridCard.btnText}
  //             action={gridCard.action}
  //           />
  //         )}</>
  //       )}
  //     </div>

  //   </div>
  // )

  return (
  <div className='min-h-screen p-4 space-y-6 bg-[#F9FBFA]'>
    {/* Top Section: Flex column for the large/horizontal cards */}
    <div className="space-y-4">
      {regularCards.map(card => (
        <FundItCard key={card.id} {...card} subtitle={card.subtitle || ""} />
      ))}
    </div>

    {/* Bottom Section: 2-column grid for the small square cards */}
    <div className="grid grid-cols-2 gap-4">
      {gridCards.map(card => (
        <FundItCard key={card.id} {...card} subtitle={card.subtitle || ""} />
      ))}
    </div>
  </div>
);
}

export default FundItTab