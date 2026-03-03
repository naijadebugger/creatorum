import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { type GadgetsAndThingsProductsAlias } from '../../src/pages/AudienceView/types/index.js'

export interface CartItem {
    // productDetails: any; 
    productDetails: GadgetsAndThingsProductsAlias;
    productTotal: number;
    productAddedToCart: boolean;
    productSize: number | string;
    productColor: string;
    currProduct: any;
    // productDiscountAmount?: number;
    productDiscountAmount?: number | undefined;
    updatedProductPrice: number;
}

// export interface CartContextType {
// interface CartContextType {
//     cart: any[]; 
//     cartTotal: number;
//     addToCart: (item: any) => void;
//     removeFromCart: (item: any) => void;
// }

interface CartContextType {
    cart: CartItem[];
    cartTotal: number;
    isAddedToCart: boolean; // if the cart is empty
    setIsAddedToCart: (val: boolean) => void; // empties or populates the cart
    // checks if type signature matches what's used in the function it is called
    addToCart: (params: AddToCartParams) => void; 
    removeFromCart: (product: any) => void;
    clearCart: () => void;
}

// arguments for the addToCart btn
//  this info will be presented on the cart page
interface AddToCartParams {
    newProductDetails: any;
    newProductTotal: number;
    newProductSize: number | string;
    newProductColor: string;
    newCurrProduct: any;
    discountAmount?: number;
    productPrice: number;
}

// export const CartContext = createContext(null);
export const CartContext = createContext<CartContextType | null>(null);

// export function CartProvider({ children }: ReactNode ){
export function CartProvider({ children }: { children: ReactNode } ){
    // ({ children }: { children: ReactNode })

    const [isAddedToCart, setIsAddedToCart] = useState(false);

    const [cartTotal, setCartTotal] = useState(() => {
        const saved = localStorage.getItem("cartTotal");
        return saved  ? JSON.parse(saved) : 0; 
    });

    // const [cart, setCart] = useState([]);
    // const [cartArr, setCartArr] = useState([]);
    const [cart, setCart] = useState(() => {
        // const saved = localStorage.getItem("cart");
        try{
            const saved = localStorage.getItem("cart");
            // console.log("saved:", saved)
            const parsed = saved ? JSON.parse(saved) : [];
            // console.log("parsed: ", parsed)
            return Array.isArray(parsed) ? parsed : [];
            
        }catch(error){
            return [];
        }
        // const saved = localStorage.getItem("cartTotal");
        // return saved ? JSON.parse(saved) : [];
    });
    console.log("cart", cart)

    
    const addToCart = ({
    newProductDetails, 
    newProductTotal, 
    newProductSize, 
    newProductColor, 
    newCurrProduct, 
    discountAmount, 
    productPrice
}: AddToCartParams) => {

    const cartItem: CartItem = {
        productDetails: newProductDetails,
        productTotal: newProductTotal,
        productAddedToCart: true,
        productSize: newProductSize,
        productColor: newProductColor,
        currProduct: newCurrProduct,
        productDiscountAmount: discountAmount,
        updatedProductPrice: productPrice
    };
    
    setCart((prevCart) => [...prevCart, cartItem]);
    
    setCartTotal((prev: number) => prev + productPrice); // updates the total price whenever an item is added
};

    const clearCart = () => {
        if(!cart.length) return console.log("cart is already empty");
        setCart([]);
        setCartTotal(0);
    };

    const removeFromCart = (product: CartItem) => {
        console.log("product", product)
        setCart((prevCart) => {
            const filtered = prevCart.filter((c) =>
                product.productDetails.slug !== c.productDetails.slug
            )
            //console.log("filtered: ", filtered);
            return filtered;
        })

        setCartTotal((prevCartTotal: number) => {
            const newCartTotal = prevCartTotal - product.productTotal;
            return newCartTotal;
        })
    };
    // setCartTotal((prevCartTotal) => prevCartTotal + productTotal);
        
    useEffect(() => {
        if(Array.isArray(cart)){
            localStorage.setItem("cart", JSON.stringify(cart));
        }//else  //console.log("cart is not an array");        

    }, [cart]);
    // }, [cart,cartTotal]);

    useEffect(() => {
        localStorage.setItem("cartTotal", JSON.stringify(cartTotal));
    },[cartTotal]);
    
    interface ValueAlias {
        isAddedToCart: boolean;
        setIsAddedToCart:() => void;
        cart: number[];
        setCart: () => void;
        cartTotal: number;
        setCartTotal: () => void;
        addToCart: () => void;
        clearCart: () => void;
        removeFromCart: () => void;
    }

    const value = 
    { isAddedToCart, setIsAddedToCart, cart, setCart, cartTotal, setCartTotal, addToCart, clearCart, removeFromCart}//: ValueAlias;

    return (
        // we wrap it so that any component inside the app can access the cart

        //... the .Provider is a container that holds your values and makes them available to all components inside it
        // only components inside the Provider can read the context
        //... {cart} is not destructuring the array. is it object literal
        // value={{cart}} is the same as value={{cart: cart}}
        // putting  the variable cart inside an object
        //... we have need to wrap it inside an object, {} because React Context can only pass one single value
        // we would want to pass multiple values: cart, addToCart, removeFromCart, totalItems, clearCart
        // value={{
        //  cart,
            // addedToCart,
            // removeFromCart
        // }}
        //... array can be allowed as value for the Context  but its bad practice to use
        // it will become messy, hard to read the contents of the array or add to it  
        
        // <CartContext.Provider value={{cart, addToCart}}>
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

// export function useCart(){
// return useContext(CartContext);

// verifies the context is not null before returning it
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context; // TS now knows 'context' is CartContextType (not null)
};