import React from 'react'
import Header from '../components/ui/Header.js'
import Button from '../components/ui/Button.js'
import Form from '../components/ui/Form.js'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../../context/CartContext.js'

function Checkout() {

  const { cart } = useCart() ;

  const handleConfirmOrder = () => {

  }

  return (
    <div>
      <Header headerTitle='Checkout' />
      <Form />

      {/* buttonTitle may also be replaced with "pay Now" */}
      <Button buttonTitle='Confirm Order' buttonFn={handleConfirmOrder}/> 
      
    </div>
    // Pay Now
  )
}

export default Checkout