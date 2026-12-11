import axios from 'axios';
import React, { useState } from 'react'
import { useLocation } from "react-router-dom";
import UserNav from '../components/UserNav';
import Link from 'react-router-dom'

const EditNote = ({user, setUser}) => {
    const location = useLocation();
    const note = location.state?.note;
    const[isLoading , setIsLoading] = useState(false);
    const[respMsg, setRespMsg] = useState("");
    const[noteData, setNoteData] = useState({
        jobType : note?.jobType,
        location : note?.location,
        status : note?.status,
        notes : note?.notes
    })
    function handleChange(e){
        const{name, value} = e.target
        setRespMsg("")
        setNoteData((prev)=>({...prev, [name]:value}))
    }
    async function handleSubmit(e){
        e.preventDefault()
        setIsLoading(true)
        try{
            e.preventDefault()
            const resp = await axios.patch(`${import.meta.env.VITE_API_URL}/api/note/edit`, {...noteData, id : note._id}, {withCredentials:true})
            setRespMsg(resp.data.message)
        }
        catch(err)
        {
            if(err.response)
            {
                console.log(err.response.data.message)
            }
            else
            {
                console.log("Server error 💀")
            }
        }
        finally{
            setIsLoading(false)
        }
    }
  return (
    <div className="create-note-page">
        <UserNav user={user} setUser={setUser}/>
        <div className="create-note-card">
            <form className="create-note-form" onSubmit={handleSubmit}>
                <input type="text" name="company" value={note?.company} disabled/>

                <input type="text" name="jobRole" value={note?.jobRole} disabled/>

                <select name="jobType" value={noteData.jobType} onChange={handleChange}>
                    <option value="remote">Remote</option>
                    <option value="located">Located</option>
                </select>

                <input type="text" name="location" value={noteData.location} placeholder="e.g Bangalore" onChange={handleChange}/>

                <input type="text" name="link" value={note?.link} placeholder="Post link" disabled/>

                <select name="status" value={noteData.status} onChange={handleChange}>
                    <option value="Saved">Saved</option>
                    <option value="Applied">Applied</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>

            <div className='dates'>
                <div className='applied'>
                    <label>Applied On</label>
                    <input type="date" name="appliedOn" value={note?.appliedOn.split("T")[0]||""} disabled/>
                </div>
                <div className='interview'>
                    <label>Interview On</label>
                    <input type="date" name="interviewOn" value={note?.interviewOn.split("T")[0]||""} disabled/>
                </div>
            </div>

            <textarea rows="10" name='notes' value={noteData.notes} onChange={handleChange}></textarea>

            <button type="submit" disabled={isLoading}>
                {isLoading ? "Editing..." : "Edit Note"}
            </button>
            <p>{respMsg}</p>
        </form>
        </div>
    </div>
  )
}

export default EditNote
