import React from 'react'
import { Link } from 'react-router-dom'
import { FaBriefcase } from "react-icons/fa"

const Navbar = () => {
  return (
    <nav className="navbar">

      <h2><FaBriefcase /> Job Portal</h2>

      <div>

        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/add-job">Add Job</Link>
        <Link to="/delete-job">Delete Job</Link>

      </div>

    </nav>
  )
}

export default Navbar