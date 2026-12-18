import React from 'react'
import { Link } from 'react-router-dom'

interface ProductCardProps {
  slug: string;
  title: string;
  subtitle?: string;
  image: string;
  price?: number;
}

function ProductCard({ slug, title, subtitle, image, price }: ProductCardProps) {
  
  const formatPrice = (price?: number) => {
    if (price === undefined) return "Price on Request";
    return `NGN ${price.toLocaleString()}.00`;
  }

  const renderCardContent = () => {
    switch (slug) {
      case "mentorship-session":
        return (
          <div className="bg-red-300 p-4"> {/* Each card has its own internal styling */}
            <p className='font-bold'>{title}</p>
            {subtitle && <p className='text-sm'>{subtitle}</p>}
            <p className='text-sm'>{formatPrice(price)}</p>
            {image && <img src={image} alt={title} className='w-full h-32 object-cover mt-2' />}
          </div>
        );

      case "my-new-template":
        return (
          <div className="bg-yellow-300 p-4 rounded-lg border-2 border-blue-500"> {/* Each card has its own internal styling */}
            <p className='font-bold text-lg'>{title}</p>
            {subtitle && <p className='text-sm'>{subtitle}</p>}
            <p className='font-semibold'>{formatPrice(price)}</p>
            {image && <img src={image} alt={title} className='w-full h-40 object-cover mt-2 rounded' />}
          </div>
        );

      default: // Standard product card
        return (
          <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-sm"> {/* Each card has its own internal styling */}
            <div className='bg-gray-100 h-24 rounded-md mb-2 flex items-center justify-center'>
              {image ? <img src={image} alt={title} className='w-full h-full object-cover' /> : <span>📷</span>}
            </div>
            <p className='font-medium text-sm truncate'>{title}</p>
            {subtitle && <p className='text-xs text-gray-500 truncate'>{subtitle}</p>}
            <p className='text-xs text-gray-600 mt-1'>{formatPrice(price)}</p>
          </div>
        );
    }
  };

  return (
    <Link to={`/gadgets-and-things/${slug}`} className="block h-full">
      {renderCardContent()}
    </Link>
  );
}

export default ProductCard;

// import React from 'react'
// import { Link } from 'react-router-dom'

// interface ProductCardProps {
//   slug: string;
//   title: string;
//   subtitle?: string;
//   image: string;
//   price?: number;
// }

// function ProductCard({ slug, title, subtitle, image, price }: ProductCardProps) {
  
//   // const formatPrice = (price: number) => {
    
//   //   return `NGN ${price.toLocaleString()}.00`;
//   // }
// const formatPrice = (price?: number) => {
//   if (price === undefined) return "Price on Request";
//   return `NGN ${price.toLocaleString()}.00`;
// }

//   // Cards that should not be wrapped in a div
//   const unwrappedCards = ['mentorship-session', 'my-new-template'];
//   // const unwrappedCards = ['my-new-template', 'mentorship-session'];
//   const shouldWrap = !unwrappedCards.includes(slug);

//   const renderCardContent = () => {
//     switch (slug) {
//       case "mentorship-session":
//         return (
//           <>
//             <p className=''>{title}</p>
//             {subtitle && <p className=''>{subtitle}</p>}
//             {/* <p className=''>{formatPrice(price!)}</p> */}
//             <p className=''>{formatPrice(price)}</p>

//             {image && <img src={image} alt={title} className='' />}
//           </>
//         );

//       case "my-new-template":
//         return (
//           <>
//             <p className=''>{title}</p>
//             {subtitle && <p className=''>{subtitle}</p>}
//             <p className=''>{formatPrice(price)}</p>
//             {image && <img src={image} alt={title} className='' />}
//           </>
//         );

//       // case "workspace-setup":
//       //   return (
//       //     <div className='bg'>
//       //       {image && <img src={image} alt={title} className='' />}
//       //       <p className=''>{title}</p>
//       //       {subtitle && <p className=''>{subtitle}</p>}
//       //       <p className=''>{formatPrice(price!)}</p>
//       //     </div>
//       //   );

//       // case "rolex-1":
//       //   return (
//       //     <div className=''>
//       //       <div className=''>
//       //         {image ? <img src={image} alt={title} className='' /> : <span>⌚</span>}
//       //       </div>
//       //       <p className=''>{title}</p>
//       //       {subtitle && <p className=''>{subtitle}</p>}
//       //       <p className=''>{formatPrice(price)}</p>
//       //     </div>
//       //   );

//       default: // Standard product card
//         return (
//           <div className=''>
//             <div className=''>
//               {image ? <img src={image} alt={title} className='' /> : <span></span>}
//             </div>
//             <p className=''>{title}</p>
//             {subtitle && <p className=''>{subtitle}</p>}
//             <p className=''>{formatPrice(price)}</p>
//           </div>
//         );
//     }
//   };

//   // For unwrapped cards, render directly without a wrapper div
//   if (!shouldWrap) {
//     return (
//       <Link to={`/gadgets-and-things/${slug}`} className="">
//         <div className='bg-red-300'>
//           {renderCardContent()}
//         </div>
//       </Link>
//     );
//   }

//   // For all other cards, wrap in a div
//   return (
//     <Link to={`/gadgets-and-things/${slug}`} className="">
//       {/* <div className="card-wrapper"> */}
//       <div className="bg-blue-300 my-16 grid grid-cols-2">
//         {renderCardContent()}
//       </div>
//     </Link>
//   );
// }

// export default ProductCard;

// import { div } from 'motion/react-client';
// import React from 'react'
// import { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'

// interface ProductCardProps {
//   slug: string;
//   title: string;
//   subtitle?: string;
//   // subtitle: string;
//   image: string;
//   price: number;
//   // styling: string;
// }

// // const productCardStyling = 'bg-red-400'

// // function ProductCard({title, image, price} : ProductCardProps) {
// function ProductCard({slug, title, subtitle, image, price } : ProductCardProps) {

//   // interface GadgetsAndThingsAlias {

//   //   id: number;
//   //   title: string;
//   //   image: string;
//   //   price: number;
//   // }

//   //   const [gadgetsAndThings, setGadgetsAndThings] = useState<GadgetsAndThingsAlias[]>([]);

//   //   useEffect(() => {
//   //       // fetch("/gadgets-and-things.json")
//   //       fetch("/gadgets-and-things.js")
//   //           .then((res) => res.json())  
//   //           .then((data) => setGadgetsAndThings(data));
//   //   }, []);

//   // console.log(gadgetsAndThings)

//   // <div>ProductCard
//     // <div className='p-4'>
//     // <div className={styling}>
//       // <p>{title}</p>
//           {/* {gadgetsAndThings?.map(d => 
//           <div key={d.id}>
//             <p>{d.title}</p>

//           </div>
//           )} */}
//       // </div>
//   // </div>
//   // productLayoutConfig.ts
// // export interface ProductLayout {
// //   span: string;
// //   imageHeight: string;
// //   titleSize: string;
// //   priceSize: string;
// //   bgColor: string;
// // }

// // export const getProductLayout = (product: {
// //   id: number;
// //   title: string;
// //   price: number;
// //   slug: string;
// // }): ProductLayout => {
  
// //   switch (product.id) {
// //     case 0: // iPhone 7
// //       return {
// //         span: "col-span-1 row-span-1",
// //         imageHeight: "h-28",
// //         titleSize: "text-sm",
// //         priceSize: "text-xs",
// //         bgColor: "bg-gray-50"
// //       };
      
// //     case 1: // First Rolex (featured)
// //       return {
// //         span: "col-span-1 row-span-2",
// //         imageHeight: "h-40",
// //         titleSize: "text-sm",
// //         priceSize: "text-xs",
// //         bgColor: "bg-amber-50"
// //       };
      
// //     case 2: // Second Rolex
// //       return {
// //         span: "col-span-1 row-span-1",
// //         imageHeight: "h-24",
// //         titleSize: "text-sm",
// //         priceSize: "text-xs",
// //         bgColor: "bg-gray-50"
// //       };
      
// //     case 3: // MacBook
// //       return {
// //         span: "col-span-2 row-span-1",
// //         imageHeight: "h-32",
// //         titleSize: "text-base",
// //         priceSize: "text-sm",
// //         bgColor: "bg-blue-50"
// //       };
      
// //     case 4: // Sony Camera
// //       return {
// //         span: "col-span-2 row-span-1",
// //         imageHeight: "h-32",
// //         titleSize: "text-base",
// //         priceSize: "text-sm",
// //         bgColor: "bg-purple-50"
// //       };
      
// //     case 5: // Workspace Setup
// //       return {
// //         span: "col-span-2 row-span-2",
// //         imageHeight: "h-48",
// //         titleSize: "text-lg",
// //         priceSize: "text-base",
// //         bgColor: "bg-green-50"
// //       };
      
// //     default:
// //       return {
// //         span: "col-span-1 row-span-1",
// //         imageHeight: "h-24",
// //         titleSize: "text-sm",
// //         priceSize: "text-xs",
// //         bgColor: "bg-gray-50"
// //       };
// //   }
// // };

//   // const gridLayout = () => {

//   //       switch (slug) {
//   //           case "morning":
//   //               return <h1>Good Morning!</h1>;
//   //           case "afternoon":
//   //               return <h1>Good Afternoon!</h1>;
//   //           case "evening":
//   //               return <h1>Good Evening!</h1>;
//   //           default:
//   //               return <h1>Hello!</h1>;
//   //       }
//   // }

//   return (

//     <>
//       {/* <Link to={`/products/${slug}`}> */}
     
//           <div className='grid grid-cols-3 bg-red-400'>

//           <p>{title}</p>
//           {/* <p>{subtitle}</p> */}
          
//           <img src={image} alt={title} />
//         </div>
//     </>
//   )
// }

// export default ProductCard