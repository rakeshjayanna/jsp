import React, { useState, useEffect } from 'react'
import JobCard from './JobCard'
import Spinner from './Spinner'

const JobList = () => {

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetch("http://localhost:5000/jobs")
      .then(res => res.json())
      .then(data => {
        setJobs(data)
        setLoading(false)
      })

  }, [])

  if (loading) return <Spinner loading={true} />

  return (
    <div className="job-list">

      {jobs.map(job => (
        <JobCard
          key={job.id}
          job={job}
        />
      ))}

    </div>
  )
}

export default JobList