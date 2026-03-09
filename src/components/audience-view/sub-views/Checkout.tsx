import React, { useState } from 'react'
import Header from '../../ui/audience-view/Header.js'
import Button from '../../ui/audience-view/Button.js'
import Form from '../../ui/audience-view/Form.js'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../../context/audience-view-context/CartContext.js'
import OrderSuccessView from '../../ui/audience-view/OrderSuccessView.js'
import OrderPending from '../../ui/audience-view/OrderPending.js'
import { useCheckout } from '../../../hooks/useCheckout.js'

function Checkout() {

  const { cart, cartTotal } = useCart() ;
  // const [isOrderSuccessful, setIsOrderSuccessful] = useState(false)
  const { mutate, isPending, isSuccess } = useCheckout();

  const handleConfirmOrder = () => {
    mutate(cart)

    // will update this when the backend is ready to confirm this
    // probably attach a useEffect to the response from them
    // setIsOrderSuccessful(true);
  }

  // const openOrderSuccessfulView = (): void => setIsJoinWaitListActive(true);


  const formatPrice = (price?: number) => {
    if (!price) return "Price on Request";
    return `NGN ${price.toLocaleString()}.00`;
  }

  return (
    <>
      <div className='grid place-items-center gap-y-5 min-h-scren h-full'>
      <Header headerTitle='Checkout' />
      <Form isEmailVisible={false} isPickupDestinationVisible={true} submitBtnTitle='Confirm Order'/>

      <div className='w-full px-8'>
        <p className='p-4 bg-[#ffff] text-right'>Total: {formatPrice(cartTotal)}</p>
        <p className='p-4 bg-[#ffff] text-right'>Estimated Time of Delivery...</p>
      </div>
    </div>

    <div className='grid place-items-center py-5'>
      <Button btnTitle='Confirm Order' buttonFn={handleConfirmOrder}/> 
    </div>

    {/* {isOrderSuccessful && <OrderSuccessView  /> } */}
    {isSuccess && <OrderSuccessView  /> }
    {isPending && <OrderPending /> }


    </>
  )
}

export default Checkout