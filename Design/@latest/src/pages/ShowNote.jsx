import React, { useEffect, useState } from 'react'
import Note from '../components/Note'
import axios from 'axios'
import UserNav from '../components/UserNav';

const ShowNote = ({user, setUser}) => {
    const[data, setData] = useState([])
    useEffect(()=>{
        async function getNotes(){
            const resp = await axios.get("http://localhost:3000/api/note/fetch" , {withCredentials : true})
            setData(resp.data.notes)
        }
        getNotes()
    }, [])
    return (
        <div className='main_show_notes'>
            <UserNav user={user} setUser={setUser}/>
            <div>
                {data.length==0 ? 
                (<p>No note created yet</p>) : 
                (data.map((note)=>(<Note key={note._id} note={note}/>)))}
            </div>
        </div>
    )
}

export default ShowNote
