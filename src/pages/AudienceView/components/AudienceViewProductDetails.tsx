import React from 'react'
import { useParams } from "react-router-dom";
// import { data } from "gadgets-and-things.json"
import { useState, useEffect } from 'react'



function AudienceViewProductDetails() {
  interface GadgetsAndThingsAlias {
      id: number;
      slug: string;
      title: string;
      image: string;
      price: number;
    }
    
  const [gadgetsAndThings, setGadgetsAndThings] = useState<GadgetsAndThingsAlias[]>([]);

    // useEffect(() => {
    //     fetch("/gadgets-and-things.json")
    //         .then((res) => res.json())  
    //         .then((data) => setGadgetsAndThings(data));
    // }, []);

  let params = useParams()
  // let audienceViewProductDetails = data.find(item => item.slug === params.slug);
  let audienceViewProductDetails = gadgetsAndThings.find(item => item.slug === params.slug);

  console.log("audienceViewProductDetails", audienceViewProductDetails)
  

  return (
    <div>AudienceViewProductDetails</div>
  )
}

export default AudienceViewProductDetails