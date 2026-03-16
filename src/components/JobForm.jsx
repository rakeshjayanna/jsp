import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const JobForm = () => {

  const [title, setTitle] = useState("")
  const [company, setCompany] = useState("")
  const [location, setLocation] = useState("")
  const [salary, setSalary] = useState("")
  //const [type, setType] = useState("Full Time")
  const [description, setDescription] = useState("")
  const [link, setLink] = useState("")

  const navigate = useNavigate()

  const handleSubmit = (e) => {

    e.preventDefault()

    const newJob = {
      title,
      company,
      location,
      salary,
      type,
      description
    }

    fetch("http://localhost:5000/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newJob)
    })

    navigate("/")
  }

  return (
    <form className="form" onSubmit={handleSubmit}>

      <input placeholder="Job Title"
      onChange={(e)=>setTitle(e.target.value)}/>

      <input placeholder="Company"
      onChange={(e)=>setCompany(e.target.value)}/>

      <input placeholder="Location"
      onChange={(e)=>setLocation(e.target.value)}/>

      <input placeholder="Salary"
      onChange={(e)=>setSalary(e.target.value)}/>

   

      <textarea placeholder="Job Description"
      onChange={(e)=>setDescription(e.target.value)} />

      <button>Add Job</button>

    </form>
  )
}

export default JobForm