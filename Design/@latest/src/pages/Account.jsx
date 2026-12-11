import axios from 'axios'
import React, { useEffect, useState } from 'react'
import UserNav from '../components/UserNav'

const Account = ({user, setUser}) => {
    const[notes_found , setNotes_found] = useState([])
    useEffect(()=>{
        async function getNotes(){
            try{
                const notes = await axios.get(`${import.meta.env.VITE_API_URL}/api/note/fetch`, {withCredentials : true})
                await setNotes_found(notes.data.notes)
            }
            catch(err)
            {
                if(err.response)
                {
                    console.log(err.response.data.message)
                }
                else
                {
                    console.log("Server Error 💀")
                }
            }
        }
        getNotes()
    }, [])
  return (
    <div className='account_page'>
        <div>
            <UserNav user={user} setUser={setUser}/>
        </div>
        <div className='user_info'>
            <div className="user-avatar-2">
                {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className='name_email'>
                <p>{user.name}</p>
                <p>{user.email}</p>
            </div>
        </div>
        <div className='company_section'>
            <p>Companies you applied for :) {notes_found?.length==0 ? 0 : notes_found?.map((n)=>(<p key={n._id}>{n.company}</p>))}</p>
        </div>
    </div>
  )
}

export default Account
