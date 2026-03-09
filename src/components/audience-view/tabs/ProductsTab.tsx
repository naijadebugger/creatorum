  import React from 'react'
  import { gadgetsAndThingsProducts } from '../../../../data/audience-view/gadgets-and-things.js'
  import {type GadgetsAndThingsProductsAlias } from '../../../types/audience-view-types/index.js'
  import ProductsCard from '../cards/products/ProductsCard.js'
  import Header from '../layout/Header.js'
  import ProfileSection from '../layout/ProfileSection.js'
  import TabLinks from '../layout/TabLinks.js'
  import SearchBar from '../../ui/audience-view/SearchBar.js'
  // import { type GadgetsAndThingsProductsAlias } from '../../types/products.types.js'

  // console.log("gadgetsAndThingsProducts", gadgetsAndThingsProducts);

  interface ProductsTabProps {
    activeTab: string;
}

  function ProductsTab() {

      // interface KeySpecifications {
      //   // key is a string (processor, display, memory...) 
      //   // value can be a string or an array of strings. this makes sure colorOptions isn't left
      //   [key: string]: string | string[];
      // }

      // interface GadgetsAndThingsProductsAlias {
      //   id: number;
      //   slug: string;
      //   title: string;
      //   image: string;
      //   price?: number;
      //   description: string;
      //   // keySpecifications: { [key: string]: string}[];
      //   keySpecifications: KeySpecifications[];
      //   safetyTips: string;
      //   dateReleased: string; //might change this to Date type i think
      //   displayName: string;
      // }

    return (
      <div>
        {/* header with back button */} <Header />
        {/* profile section with quote */} <ProfileSection />
        {/* tab links */} <TabLinks />
        {/* search Digitals header */} <SearchBar />

        {/* products display */}
      <div className="grid grid-cols-2 gap-3 px-4">
        {(gadgetsAndThingsProducts as GadgetsAndThingsProductsAlias[]).map(p => (
            <ProductsCard 
                key={p.id}
                id={p.id}
                slug={p.slug}
                title={p.title}
                // subtitle={p.subtitle || ""}
                images={p.images}
                price={p.price ?? 0}
                description={p.description}
                keySpecifications={p.keySpecifications}
                safetyTips={p.safetyTips}
                dateReleased={p.dateReleased}
                displayName={p.displayName}

                
                // passing the alias as a prop
                // GadgetsAndThingsProductsAlias={GadgetsAndThingsProductsAlias}
                // btnText={p.btnText}
                // action={p.action}
            />
        ))}
      </div>
      </div>
    )
  }

  export default ProductsTab