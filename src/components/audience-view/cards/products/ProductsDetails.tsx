import React, { useState } from 'react'
import { useParams, Link } from "react-router-dom";
import { gadgetsAndThingsProducts } from '../../../../../data/audience-view/gadgets-and-things.js';
// import { KeySpecifications } from '../../../types/products.types.js';
  import {type GadgetsAndThingsProductsAlias } from '../../../../types/audience-view-types/index.js';

import { useCart } from '../../../../context/audience-view-context/CartContext.js';
import Header from '../../../ui/audience-view/Header.js';
import ShareModal from '../../../modals/ShareModal.js';

function ProductsDetails() {
  let params = useParams()  
  let productDetails = gadgetsAndThingsProducts.find(item => item.slug === params.slug);
  const discountAmount = 0;
  console.log(productDetails)

  const { cart, addToCart, removeFromCart } = useCart();

  const [productTotal, setProductTotal] = React.useState(1);
  const [outfitSize, setOutfitSize] = React.useState("M"); 
  const [outfitColor, setOutfitColor] = React.useState("Space Gray");
  const [isShareModalActive, setIsShareModalActive] = useState<boolean>(false);


  // check if item is in cart
  const isCurrProductAddedToCart = cart.some(item => item.productDetails?.slug === productDetails?.slug);

  const cardBtnStyling = 'px-8 bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

  const formatPrice = (price?: number) => {
    if (price === undefined) return "Price on Request";
    return `NGN ${price.toLocaleString()}.00`;
  }

  const handleAddToCart = () => {
    if (!productDetails) return;

    addToCart({
      newProductDetails: productDetails,
      newProductTotal: productTotal,
      newProductSize: outfitSize,
      newProductColor: outfitColor,
      newCurrProduct: productDetails,
      discountAmount: 0,
      productPrice: productDetails.price // Use the actual price from data
    });
  }

  // const { cart } = useCart();
  // const { isAddedToCart, setIsAddedToCart, cart, setCart, cartTotal, setCartTotal,addToCart } = useCart();
  // const { isAddedToCart, setIsAddedToCart, cart, setCart, cartTotal, setCartTotal, addToCart, removeFromCart} = useCart();

  

  // let isCurrProductAddedToCart = false;
  // for (let i = 0; i < cart.length; i++) {
  //   // if(cart[i].productDetails.slug === productDetails!.slug){
  //   if(productDetails !== undefined && cart[i]?.productDetails.slug === productDetails.slug){ // handles if productDetails is undefined
  //       // isCurrProductAddedToCart = cart[i]?.productAddedToCart ;
  //       // if(cart[i]?.productAddedToCart !== undefined){
  //       //   isCurrProductAddedToCart = cart[i]?.productAddedToCart ;
  //       // }

  //             // This will always be true or false. No undefined allowed.
  //     const isCurrProductAddedToCart: boolean = cart.some(
  //         (item) => item.productDetails?.slug === productDetails?.slug
  //     );
  //   }
  // }


  const handleIncreaseQtn = () => {
    if(isCurrProductAddedToCart) return;
    setProductTotal((prev) => prev + 1)
  };

  const handleDecreaseQtn = () => {
    if(productTotal > 1 && !isCurrProductAddedToCart){
      setProductTotal(prev => prev - 1);
    }
  };

//   interface productDetails {
//     id: number;
//     slug: string;
//     title: string;
//     images: string[];
//     price: number;
//     description: string;
//     keySpecifications: [
//         processor: string;
//         display?: never;
//         memory?: never;
//         storage?: never;
//         battery?: never;
//         camera?: never;
//         weight?: never;
//         colorOptions?: never;
//     } | {
//         display: string;
//         processor?: never;
//         memory?: never;
//         storage?: never;
//         battery?: never;
//         camera?: never;
//         weight?: never;
//         colorOptions?: never;
//     } | {
//         memory: string;
//         processor?: never;
//         display?: never;
//         storage?: never;
//         battery?: never;
//         camera?: never;
//         weight?: never;
//         colorOptions?: never;
//     } | {
//         storage: string;
//         processor?: never;
//         display?: never;
//         memory?: never;
//         battery?: never;
//         camera?: never;
//         weight?: never;
//         colorOptions?: never;
  
//     })[];
//     safetyTips: string;
//     dateReleased: string;
//     displayName: string;
// } | undefined

  // const handleAddToCart = <T>(arg as GadgetsAndThingsProductsAlias[]) => {
  //   // if (!productTotal?productDetails > 0) return;
  //   // productDetails
  //   // setCurrProduct(productDetails);
  //   // setCartTotal((prevCartTotal) => prevCartTotal + productTotal);
  //   addToCart(productDetails, productTotal, outfitSize, outfitColor, currProduct, discountAmount, newPrice)
  // };

  return (
    <div className='relative p-4 space-y-1'>
      {/* header */}
     <Header headerTitle=''/>

      <div className='space-x-3'>
        {/* <img
          src={productDetails?.images[0]} 
          alt={productDetails?.title} 
          className='size-full'
          /> */}

        <div className=' space-y-6'>
          <section className='flex y-3'>
            {productDetails?.images.map(image => 
          <div key={image} className='flex w-full'>
              <img 
                src={image}
                alt={productDetails?.title}
                // className='size-full'
                className='w-full h-60'
              />
            </div>
          )}
          </section>

          <p>{productDetails?.displayName}</p>
          {/* i have a get the dateReleased */}
          <p>4 months ago</p>

          <section className='flex gap-x-4 mt-3 items-center'>
            <button onClick={handleDecreaseQtn} className='bg-[#F2F2F2] w-10 p-2 rounded-full'>-</button>
            <p>{productTotal}</p>
            <button onClick={handleIncreaseQtn} className='bg-[#F2F2F2] w-10 p-2 rounded-full'>+</button>
          </section>

          <p className='font-bold text-3xl'>{formatPrice(productDetails?.price)}</p>

          <section className='space-y-0.5'>
            <p className='text-[#1F7F5C]'>Description</p>
            <p>{productDetails?.description}</p>
          </section>

        <section className='space-y-0.5'>
              <p className='text-[#1F7F5C]'>Key Specifications</p>
              {productDetails?.keySpecifications && (
                <div className='text-nowrap'>
                  <p>Processor: {productDetails.keySpecifications.processor}</p>
                  <p>Display: {productDetails.keySpecifications.display}</p>
                  <p>Memory: {productDetails.keySpecifications.memory}</p>
                  <p>Storage: {productDetails.keySpecifications.storage}</p>
                  <p>Battery: {productDetails.keySpecifications.battery}</p>
                  <p>Camera: {productDetails.keySpecifications.camera}</p>
                  <p>Weight: {productDetails.keySpecifications.weight}</p>
                  <p>Color Options: {productDetails.keySpecifications.colorOptions?.join(', ')}</p>
                </div>
              )}
          </section>
          
          <section className='space-y-0.5'>
            <p className='text-[#1F7F5C]'>Safety Tips</p>
            <p>{productDetails?.safetyTips}</p>
          </section>

          <section className='space-x-2'>
            {isCurrProductAddedToCart ? (
            <button 
              className="bg-gray-300 text-white py-2 rounded-full px-10 cursor-pointer" 
              disabled
            >
              Already in Cart
            </button>
          ) : (
          <button 
            className=" border-green-500 border px-10 py-2 rounded-full cursor-pointer" 
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        )}

        {/* <button className='bg-green-500  px-10 py-2 rounded-full cursor-pointer'>Buy Now</button> */}
        <button className={cardBtnStyling}>Buy Now</button>
          </section>
      
      <ShareModal
        // isOpen={isShareModalActive} 
        // onClose={() => setIsShareModalActive(false)} 
        productImage={productDetails?.images[0] || ''}
        productTitle={productDetails?.title || ''}
        // productSubtitle={`${productDetails?.}  ${productDetails?.price}`}
        // url={productDetails.url || ''}
        url={typeof window !== 'undefined' ? window.location.href : ''}
      />

          
        {/* <button className="bg-green-500 text-white p-3 rounded-lg" onClick={handleAddToCart}>Add to Cart</button> */}

      </div>
      </div>
    </div>
  )
}


// }
export default ProductsDetails

 