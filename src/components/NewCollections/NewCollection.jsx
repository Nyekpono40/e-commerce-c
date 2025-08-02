import React from 'react'
import './Newcollection.css'
import { Item } from '../Item/Item'
import My_product from '../../assets/My_product'
import New_collection from '../../assets/New_collection'
export const NewCollection = () => {
  return (
    <div className='new-collections'>
        <h1>NEW COLLECTIONS</h1>
        <hr/>
        <div className="collections">
          {New_collection.map((item,index)=>{
 
 
            return <Item key={index} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />})} 

        </div>
    </div>
  )
}
 
