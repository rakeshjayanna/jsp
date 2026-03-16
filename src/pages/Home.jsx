import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {

  const navigate = useNavigate();

  return (
    <div className="home">

      <h1>Find Your Dream Job</h1>

      <p>
        Discover opportunities from top companies, explore exciting roles,
        and apply to the job that matches your skills and career goals.
      </p>

      <button
        className="view-btn"
        onClick={() => navigate("/jobs")}
      >
        View Opportunities
      </button>

    </div>
  );
};

export default Home;