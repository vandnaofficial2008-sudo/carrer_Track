import axios from 'axios'
import { useState , useNavigate } from 'react'
import {Link} from 'react-router-dom'

const Login = ({setUser}) => {
    const navigate = useNavigate
    const[formData , setFormData] = useState({
        email : "",
        password : ""
    })

    const[respMsg , setRespMsg] = useState(" ")
    const[isLoading , setIsLoading] = useState(false)

    function handleChange(e){
        const{name, value} = e.target
        setRespMsg(" ")
        setFormData((prev)=>({...prev , [name] : value}))
    }

    async function handleSubmit(e)
    {
        e.preventDefault()
        setIsLoading(true)
        try{
            const resp = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login` , formData , {withCredentials : true})
            setRespMsg(resp.data.message)
            setUser(resp.data.user)
        }
        catch(err)
        {
            if(err.response)
            {
                setRespMsg(err.response.data.message)
            }
            else
            {
                setRespMsg("Server error! Please try again...")
            }
        }
        finally
        {
            setIsLoading(false)
        }
    }
  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
            <h2>Welcome Back!</h2>
            <p>Continue your career journey with CareerTrack.</p>
        </div>
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email"/>
        <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Your password"/>
        <button type="submit" disabled={isLoading}>{isLoading ? "Logging in..." : "Login"}</button>
        <p className="login-message">{respMsg}</p>
        <p className="register-here">Not registered?<Link to='/register'>Register here</Link></p>
      </form>
    </div>
  )
}

export default Login