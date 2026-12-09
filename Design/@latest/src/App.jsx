import { useEffect, useState } from 'react'
import {BrowserRouter as Router , Route , Routes} from 'react-router-dom'
import RegisterPage from './pages/RegisterPage'
import Login from './pages/Login'
import Default from './pages/Default'
import axios from 'axios'
import UserPage from './pages/userPage'
import CreateNote from './pages/CreateNote'
import ShowNote from './pages/ShowNote'

const App = () => {
  const[user, setUser] = useState(null)
  const[loading , setLoading] = useState(false)
  useEffect(()=>{
    async function check(){
      setLoading(true)
      try{
        const resp = await axios.get("http://localhost:3000/api/auth/getUser", {withCredentials : true})
        setUser(resp.data.data)
      }
      catch(err)
      {
        if(err.response)
        {
          console.log(err.response.data.message)
        }
        else
        {
          console.log("Error connecting to server...")
        }
      }
      finally
      {
        setLoading(false)
      }
    }
    check()
  }, [])
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={loading ? "Page loading" : user ? <CreateNote user={user} setUser={setUser}/> : <Default/>}/>
          <Route path='/register' element={<RegisterPage setUser={setUser}/>}/>
          <Route path='/login' element={loading ? "Page Loading" : user ? <CreateNote user={user} setUser={setUser}/> : <Login setUser={setUser}/>}/>
          <Route path='/createNote' element={loading ? "Page Loading" : user ? <CreateNote user={user} setUser={setUser}/> : <Default/>}/>
          <Route path='/see-notes' element={loading ? "Page Loading" : user ? <ShowNote user={user} setUser={setUser}/> : <Default/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
