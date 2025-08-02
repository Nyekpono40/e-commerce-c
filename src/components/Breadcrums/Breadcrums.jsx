import React from 'react'
import './Breadcrum.css'
import arrow1 from '../../assets/arrow1.svg'

export const Breadcrums = ({Product}) => {
  
  return (
    <div className='breadcrum'>
        HOME<img src={arrow1} alt=''/> SHOP <img src={arrow1} alt=''/>{Product.category}<img src={arrow1} alt=''/> {Product.name}
    </div>
  )
}
