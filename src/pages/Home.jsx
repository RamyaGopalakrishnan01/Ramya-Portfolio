import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="home-content">
        <h1>Welcome to</h1>
        <h2>Ramya Gopalakrishnan’s Portfolio</h2>
        <h3>Data Analyst</h3>
        <p>
          I am an aspiring Data Analyst with hands-on experience in Excel, SQL, and Power BI.
          I enjoy working with real-world data to uncover insights and support better decision-making.
        </p>
        <p>
          Transforming data into actionable insights is my passion.
        </p>
        <div className="button-group">
          <button className="button" onClick={() => navigate("/about")}>
            About Me
          </button>
          <button className="button" onClick={() => navigate("/contact")}>
            Contact
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
