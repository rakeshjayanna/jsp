import React from 'react'
import { FaMapMarkerAlt, FaMoneyBill } from "react-icons/fa"

const JobCard = ({ job }) => {

  return (
    <div className="card">

      <h3>{job.title}</h3>

      <h4>{job.company}</h4>

      <p>{job.description}</p>

      <p>
        <FaMapMarkerAlt /> {job.location}
      </p>

      <p>
        <FaMoneyBill /> {job.salary}
      </p>

      

      <a
        href={job.link}
        target="_blank"
        
        className="apply-btn"
      >
        Apply
      </a>

    </div>
  )
}

export default JobCard