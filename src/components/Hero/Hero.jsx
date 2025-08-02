import React from 'react'
import './Hero.css'
import arrow from '../../assets/arrow.svg'
import hand2 from '../../assets/hand2.svg'
import fashion from '../../assets/fashion.jpg'

export const Hero = () => {
  return (
    <div className='hero'>
<div className="hero-left">
  <h2>NEW ARRIVALS ONLY</h2>
  <div>
    <div className="hero-hand-icon">
      <p>new</p>
      <img src={hand2} alt=''/>
    </div>
    <p>collections</p>
    <p>for everyone</p>
  </div>
  <div className="hero-latest-btn">
    <div>latest collection</div>
    <img src={arrow} alt=''/>
    
    </div> 
</div>
<div className="hero-right">
<img src={fashion}/>
</div>
    </div>
  )
}
       