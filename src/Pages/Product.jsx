import React, { useContext } from 'react'
import { useParams } from 'react-router-dom';
import { Breadcrums } from '../components/Breadcrums/Breadcrums';
import { ShopContext } from '../Context/ShopContext';
import { ProductDisplay } from '../components/ProductDisplay/ProductDisplay';
import { Descriptionbox } from '../components/Descriptionbox/Descriptionbox';
import { Relatedproduct } from '../components/Relatedproducts/Relatedproduct';

export const Product = () => {

const{My_product} = useContext(ShopContext);
const{ProductId} = useParams();
const Product = My_product.find((My_Product)=> My_Product.id=== Number(ProductId))


  return (
    <div>
 <Breadcrums Product={Product}/>
 <ProductDisplay Product={Product}/>
 <Descriptionbox/>
 <Relatedproduct/>
    </div>
  )
}
