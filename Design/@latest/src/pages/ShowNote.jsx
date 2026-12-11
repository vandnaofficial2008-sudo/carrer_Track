import React, { useEffect, useState } from 'react'
import Note from '../components/Note'
import axios from 'axios'
import UserNav from '../components/UserNav';
import { useNavigate } from 'react-router-dom';

const ShowNote = ({user, setUser}) => {
    const navigate = useNavigate()
    const[data, setData] = useState([])
    useEffect(()=>{
        async function getNotes(){
            const resp = await axios.get(`${import.meta.env.VITE_API_URL}/api/note/fetch` , {withCredentials : true})
            setData(resp.data?.notes)
            console.log("API RESPONSE:", resp.data);
            console.log("NOTES:", data);
        }
        getNotes()
    })
    return (
        <div className='main_show_notes'>
            <UserNav user={user} setUser={setUser}/>
            <div>
                {data?.length==0 ? 
                (<p className='create_more' onClick={()=>{navigate("/createNote")}}>+</p>) : 
                (data?.map((note)=>(<Note key={note._id} note={note} setData={setData} data={data}/>)))}
            </div>
        </div>
    )
}

export default ShowNote
