import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/netflix-logo.png'
import {login,signUp} from '../../firebase'
import netflix_spinner from '../../assets/netflix-spinner.webp'

function Login() {
  const [signState, setSignState] = useState('Sign In')
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [loading,setLoading]=useState(false);
  const user_auth=async(event)=>{
    event.preventDefault();
    setLoading(true)
    if(signState==='Sign In'){
      await login(email,password)
    }else{
      await signUp(name,email,password)
    }
    setLoading(false)
  }
  return (
    loading?<div className="login-spinner">
    <img src={netflix_spinner} alt="" />
    </div>:
    <div className='login'>
      <img src={logo} className="login-logo" alt="" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form>
          {signState === 'Sign Up' ? <input value={name} onChange={(e)=>{setName(e.target.value)}} type="text" placeholder='Your Name' /> : <></>}
          <input type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}}  placeholder='Your Email' />
          <input type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}}  placeholder='Your Password' />
          <button onClick={user_auth} type='submit'>{signState}</button>  
          <div className="form-help">
            <div className='remember'>
              <input type="checkbox" />
              <label htmlFor=''>Remember me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-swith">
          {signState === 'Sign In' ? 
          <p>New to Netflix? <span onClick={()=>{setSignState('Sign Up')}}>Sign up now</span></p> : 
          <p>Already have an account? <span onClick={()=>{setSignState('Sign In')}}>Sign in</span></p>          }
          
        </div>
      </div>
    </div>
  )
}

export default Login