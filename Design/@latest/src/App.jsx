import { useEffect, useState } from 'react'
import {BrowserRouter as Router , Route , Routes} from 'react-router-dom'
import RegisterPage from './pages/RegisterPage'
import Login from './pages/Login'
import Default from './pages/Default'
import axios from 'axios'
import CreateNote from './pages/CreateNote'
import ShowNote from './pages/ShowNote'
import Account from './pages/Account'
import EditNote from './pages/EditNote'

const App = () => {
  const[user, setUser] = useState(null)
  const[loading , setLoading] = useState(false)
  useEffect(()=>{
    async function check(){
      setLoading(true)
      try{
        const resp = await axios.get(`${import.meta.env.VITE_API_URL}/api/auth/getUser`, {withCredentials : true})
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
          <Route path='/' element={loading ? "Page loading" : user ? <Account user={user} setUser={setUser}/> : <Default/>}/>
          <Route path='/register' element={<RegisterPage setUser={setUser}/>}/>
          <Route path='/login' element={loading ? "Page Loading" : user ? <Account user={user} setUser={setUser}/> : <Login setUser={setUser}/>}/>
          <Route path='/createNote' element={loading ? "Page Loading" : user ? <CreateNote user={user} setUser={setUser}/> : <Default/>}/>
          <Route path='/see-notes' element={loading ? "Page Loading" : user ? <ShowNote user={user} setUser={setUser}/> : <Default/>}/>
          <Route path='/my-account' element={loading ? "Page Loading" : user ? <Account user={user} setUser={setUser}/> : <Default/>}/>
          <Route path='/edit' element={loading ? "Page Loading" : user ? <EditNote user={user} setUser={setUser}/> : <Default/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
