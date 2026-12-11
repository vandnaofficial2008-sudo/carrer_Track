import axios from 'axios';
import React, { useState } from 'react'
import UserNav from '../components/UserNav';

const CreateNote = ({user, setUser}) => {
    const[noteData, setNoteData] = useState({
        company : "",
        jobRole : "",
        jobType : "remote",
        location : "",
        link : "",
        status : "Saved",
        appliedOn : "",
        interviewOn : "",
        notes : ""
    })
    const[respMsg , setRespMsg] = useState("");
    const[isLoading , setIsLoading] = useState(false);
    function handleChange(e)
    {
        const{name, value} = e.target;
        setRespMsg("")
        setNoteData((prev)=>({...prev, [name] : value}))
    }
    async function handleSubmit(e)
    {
        e.preventDefault();
        setIsLoading(true)
        try{
            const resp = await axios.post(`${import.meta.env.VITE_API_URL}/api/note/create`, noteData, {withCredentials : true})
            setRespMsg(resp.data.message)
            setNoteData({
                company : "",
                jobRole : "",
                jobType : "remote",
                location : "",
                link : "",
                status : "Saved",
                appliedOn : "",
                interviewOn : "",
                notes : ""
            })
        }
        catch(err)
        {
            if(err.response)
            {
                setRespMsg(err.response.data.message)
            }
            else
            {
                setRespMsg("Error connecting to server...")
            }
        }
        finally{
            setIsLoading(false);
        }
    }

return (
    <div className="create-note-page">
        <UserNav user={user} setUser={setUser}/>
        <div className="create-note-card">
            <h2>Create Job Application</h2>
            <p className="subtitle">Keep track of your job opportunities.</p>

            <form className="create-note-form" onSubmit={handleSubmit}>
                <input type="text" name="company" value={noteData.company} placeholder="e.g Google" onChange={handleChange}/>

                <input type="text" name="jobRole" value={noteData.jobRole} placeholder="e.g SDE-1" onChange={handleChange}/>

                <select name="jobType" value={noteData.jobType} onChange={handleChange}>
                    <option value="remote">Remote</option>
                    <option value="located">Located</option>
                </select>

                <input type="text" name="location" value={noteData.location} placeholder="e.g Bangalore" onChange={handleChange}/>

                <input type="text" name="link" value={noteData.link} placeholder="Post link" onChange={handleChange}/>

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
                    <input type="date" name="appliedOn" value={noteData.appliedOn} onChange={handleChange}/>
                </div>
                <div className='interview'>
                    <label>Interview On</label>
                    <input type="date" name="interviewOn" value={noteData.interviewOn} onChange={handleChange}/>
                </div>
            </div>

            <textarea rows="10" name='notes' value={noteData.notes} onChange={handleChange} placeholder={"Something you wanna remember..."}></textarea>

            <button type="submit" disabled={isLoading}>
                {isLoading ? "Creating..." : "Create Note"}
            </button>

            <p className="response-message">{respMsg}</p>
        </form>
        </div>

        <p className="journey-text">Happy Journey ✨</p>
    </div>
)

}

export default CreateNote