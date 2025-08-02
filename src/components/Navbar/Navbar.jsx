import React, { useContext, useState } from 'react'
import './Navbar.css'
import shopping_cart3 from '../../assets/shopping_cart3.svg'
import shopping_pic from '../../assets/shopping_pic.jpg'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'

export const Navbar = () => {
  

    const colorChange = {
       textDecoration:'none',
       color:'rgb(119, 110, 110)'
    }

        const [hr, setHr] = useState('Kids ');
        const{getTotalCartItems} = useContext(ShopContext);
        
        
        
          return (
            <div className='navbar'>
            <div className="nav-logo">
                <img src={shopping_pic} alt=''/>
                <p>shopper</p>
            </div>
            <ul className="nav-menu">  
            <li onClick={()=>{setHr('Shop')}}><Link style={colorChange} to='/' >Shop</Link>{hr === 'Shop'? <hr/> : <></>}</li>
            <li onClick={()=>{setHr('Men')}}><Link to='/mens'style={colorChange}>Men</Link>{hr === 'Men'? <hr/> : <></>}</li> 
            <li onClick={()=>{setHr('Women')}}><Link to='/womens'  style={colorChange}>Women </Link>{hr === 'Women'? <hr/> : <></>}</li> 
            <li onClick={()=>{setHr('Kids')}}><Link to='/kids'  style={colorChange}>Kids</Link>{hr === 'Kids'? <hr/> : <></>}</li>   
            </ul>
            <div className='nav-login-cart'>
              <Link to='/login'><button>Login</button></Link>
              <Link to='/cart'><img src={shopping_cart3} alt=''/></Link>
              <div className="nav-cart-count">{getTotalCartItems()}</div>
            </div>
            
        </div>
          )
        }
        











  
