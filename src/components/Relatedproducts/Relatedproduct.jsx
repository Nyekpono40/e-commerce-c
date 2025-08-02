import React from 'react'
import './Relatedproduct.css'
import My_product from '../../assets/My_product'
import { Item } from '../Item/Item'
export const Relatedproduct = () => {
  return (
    <div className='relatedproducts'>
        <h1>Related Products</h1>
        <hr/>
        <div className="relatedproducts-item">
            {My_product.map((item, index)=>{
                return <Item key={index} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}
                
                />
                })}
        </div>
    </div>
  )
}
