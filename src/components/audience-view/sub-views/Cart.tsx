import React from 'react'
// import { useCart } from '../../../context/CartContext.js';
import { useCart } from '../../../context/audience-view-context/CartContext.js'
import Header from '../../ui/audience-view/Header.js';
import { Link } from 'react-router-dom';

const cardBtnStyling = 'px-30 place-self-center  bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

const handleCheckout = () => {

}

function Cart() {
    const { cart, addToCart, removeFromCart } = useCart();
    console.log("cart", cart);
  return (
    <div className='p-4 gap-y-10 grid -items-center min-h-screen'>
      <div className=''>
        <Header headerTitle='Cart' />

        {!cart.length && (
            <div className='bg-gray-100 p-20 rounded-3xl '>
                <p>Your Cart is Empty</p>
            </div>
        )}
      </div>

        {cart?.map(item => 
            <div className='flex gap-x-3  py-3 m-3'>
                <img 
                    src={item.currProduct.images[0]} 
                    alt={item.currProduct.title} 
                    className='w-40 h-30'
                />
                <div>
                    <p>{item.productDetails.displayName === "" ? "Data not provided" : item.productDetails.displayName}</p>
                    <p>Qtn: {item.productTotal}</p>
                    <p className='font-bold'>NGN {item.productDetails.price}</p>
                </div>
            </div>
        )}


    
        {cart.length && (
            <div className='grid'>
                {/* <button onClick={handleCheckout} className={cardBtnStyling}>Checkout</button> */}
                {/* <Button buttonTitle='Checkout' buttonFn={handleCheckout}/> */}
                <Link to={'/audience-view/gadgets-and-things/products/check-out'} className={cardBtnStyling}>Checkout</Link>
            </div>
        )}

   

        {/* <button className={cardBtnStyling}>Checkout</button> */}

    </div>
  )
}

export default Cart