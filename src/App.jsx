import { useState } from 'react'

import './App.css'
import pic from '../111.png' 
import emailicon from '../mail.png'
import lock from '../lock.png'
function App() {


  return (
    <>
      <div className='half1'>
        <img src={pic} alt="" />
      </div>
      <div className='half2'>
        <div className='welcome'>
        <h1>Welcome Back</h1>
        <p>Sign in to your account</p></div>
        <form action="" className='form'>
        <label>Email:</label><br />
        <div>
           <span> <img src={emailicon} 
        style={{
        position: 'absolute',
      
        width:'40px',
        height:'40px'
      }}alt="" /></span>
        <span><input type="email" placeholder='domt@example.com' /></span>
       </div>
     <br /><br />
        <label>password:</label><br />
        <div><span>
        <img src={lock}  
        style={{
       position:'absolute',
        
        width:'40px',
        height:'40px',
        
      }}alt="" /></span><span>
        <input type="password" /></span>
        </div><br />
      
        </form> <input className='check' type="checkbox" /><label htmlFor="">Remember me  <span style={{
          float:'right',
          color:'#107250'
        }}>Forget Password</span></label>
      
        <button>sing in</button>
        <p style={{textAlign:'center'}}>or</p>
        <button style={{backgroundColor:'white', borderColor:'#107250', color:'#107250'}}>sign in with Google</button>
      </div>
    </>
  )
}

export default App
