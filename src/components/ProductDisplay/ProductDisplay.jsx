import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from '../../assets/star_icon.svg'
import star_icon_dull from '../../assets/star_icon_dull.svg'
import { ShopContext } from '../../Context/ShopContext'

export const ProductDisplay = ({Product}) => {
    
    const{addToCart} = useContext(ShopContext)
  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
        <div className="productdisplay-img-list">
  <img src={Product.image} alt=''/>
  <img src={Product.image} alt=''/>
  <img src={Product.image} alt=''/>
  <img src={Product.image} alt=''/>
        </div>
        <div className="productdisplay-img">
  <img  className='productdisplay-main-img'   src={Product.image}/>
        </div>
        </div>
        <div className="productdisplay-right">
   <h1>{Product.name}</h1>
   <div className="productdisplay-right-stars">
       <img src={star_icon} alt=''/>
       <img src={star_icon} alt=''/>
       <img src={star_icon} alt=''/>
       <img src={star_icon} alt=''/>
       <img src={star_icon_dull} alt=''/>
       <p>(122)</p>
   </div>
   <div className="productdisplay-right-prices">
    <div className="productdisplay-right-price-old">${Product.old_price}</div>
    <div className="productdisplay-right-price-new">${Product.new_price}</div>
   </div>
   <div className="product-display-right-discription">
    A lightweight,usually Knitted, Pullover shirt, close-fitting and with a round neckline 
    and short sleeves, worn as an undershirt or outer garment.
   </div>
  <div className="productdisplay-right-size">
    <h1>Select Size</h1>
    <div className="productdisplay-right-sizes">
<div>S</div>
<div>M</div>
<div>L</div>
<div>XL</div>
<div>XXL</div>
 </div>
  </div>
  <button onClick={()=>{addToCart(Product.id)}}>ADD TO CART</button>
  <p className="productdisplay-right-category"><span>Category :</span>women, T-shirt, crop-top</p>
  <p className="productdisplay-right-category"><span>Tags :</span>Modern, latest</p>
        </div>
    </div>
  )
}
