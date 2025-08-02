import React,{ createContext } from "react";
import My_product from '../assets/My_product'
import { useState } from "react";
import { Cartitems } from "../components/Cartitems/Cartitems";




 export const ShopContext = createContext(null);
 const getDefaultcart = ()=>{
    let cart = {};
    for (let index = 0; index < My_product.length+1; index++){
        cart[index] = 0;
    }
    return cart;
}

const ShopContextProvider=(props)=>{

const[cartItems, setCartItems] = useState(getDefaultcart() );

const addToCart = (itemId)=>{
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
     console.log(cartItems)
}

const removeFromCart = (itemId)=>{
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
}

const getTotalCartAmount = () =>{
    let totalAmount = 0;
    for(const item in cartItems)
    {
        if(cartItems[item]>0)
        {
            let itemInfo = My_product.find((my_Product)=>my_Product.id===Number(item));
            totalAmount += itemInfo.new_price*cartItems[item];
        }
    } 
    return totalAmount;   
}
const getTotalCartItems= ()=>{
    let totalItem = 0;
    for(const item in cartItems)
    {
        if(cartItems[item]>0)
        {
            totalItem += cartItems[item];
        }
    
}
return totalItem;
}


const contextValue = { getTotalCartItems, getTotalCartAmount, My_product,cartItems, addToCart, removeFromCart};
return(
<ShopContext.Provider value={contextValue}>
    {props.children}
</ShopContext.Provider>
)
}

export default ShopContextProvider;