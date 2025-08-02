import React, { useState } from 'react'
import './CSS/LoginSignup.css'


export const LoginSignup = () => {
  const[currState, SetCurrState]= useState('Sign up')
  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{currState}</h1>
        <div className="loginsignup-fields">
           {currState==='login'?'':<input type='text' placeholder='Your Name' required/>}
           <input type='email' placeholder='Email Address'/>
           <input type='password' placeholder='Password'/>
        </div>
 <button>{currState}</button>
 {currState==='login'?
            <p >Create a new account? <span onClick={()=>SetCurrState('Sign Up')} >Click here</span></p>
            :<p>Already have an account?<span onClick={()=>SetCurrState('login')}>Login here</span></p>
}
 <div className="loginsignup-agree">
  <input type='checkbox' name='' id=''/>
  <p>By continuing, i agree to the terms of use & privacy policy.</p>
 </div>
      </div>     
    </div>
  )
}
