import React, { useState, useEffect } from 'react'
import { FaTrash } from "react-icons/fa"

const DeleteJob = () => {

  const [jobs, setJobs] = useState([])

  useEffect(() => {

    fetch("http://localhost:5000/jobs")
      .then(res => res.json())
      .then(data => setJobs(data))

  }, [])

  const deleteJob = (id) => {

    fetch(`http://localhost:5000/jobs/${id}`, {
      method: "DELETE"
    })

    setJobs(jobs.filter(job => job.id !== id))
  }

  return (
    <div>

      <h1>Delete Jobs</h1>

      <div className="job-list">

        {jobs.map(job => (

          <div key={job.id} className="card">

            <h3>{job.title}</h3>

            <p>{job.company}</p>

            <button onClick={() => deleteJob(job.id)}>
              <FaTrash /> Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  )
}

export default DeleteJob