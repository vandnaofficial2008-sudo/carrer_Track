import axios from 'axios'
import { useState } from 'react';
import {Link} from 'react-router-dom'

const RegisterPage = ({setUser}) => {
  const[formData , setFormData] = useState({
    name : "",
    email : "",
    password : ""
  })

  const[isLoading , setIsLoading] = useState(false)

  const[respMsg , setRespMsg] = useState(" ")

  function handleChange(e){
    const{name , value} = e.target;
    setRespMsg(" ")
    setFormData((prev)=>({...prev , [name]:value}))
  }

  async function handleSubmit(e){
    e.preventDefault();
    setIsLoading(true)
    try
    {
      const resp = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register` , formData , {withCredentials : true})
      setRespMsg(resp.data.message)
      setUser(resp.data.user_data)
    }
    catch(err)
    {
      if(err.response)
      {
        setRespMsg(err.response.data.message)
      }
      else
      {
        setRespMsg("server error")
      }
    }
    finally{
      setIsLoading(false)
    }
  }
  return (
    <div className="register-page">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create your account</h2>
        <p className="register-subtitle">Start organizing your career journey.</p>
        <input name='name' value={formData.name} type='text' autoComplete="name" placeholder="your name" required onChange={handleChange}/>
        <input name='email' value={formData.email} type='email' autoComplete="email" placeholder="you@example.com" required onChange={handleChange}/>
        <input name='password' value={formData.password} type='password' minLength={6} placeholder="password" required onChange={handleChange}/>
        <button type='submit' disabled={isLoading}>{isLoading ? "Registering" : "Create Account"}</button>
        <p className="register-message">{respMsg}</p>
        <p className="register-subtitle">Already have an account? <Link to='/login'> Log in</Link></p>
      </form>
    </div>
  )
}

export default RegisterPage;