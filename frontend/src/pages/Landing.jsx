import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext.jsx";

const Landing = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) navigate("/dashboard");
    else navigate("/register");
  };

  return (
    <div className="page">
      <div className="landing-hero">
        <h1 className="landing-title">SmartSpend – Student Expense Intelligence</h1>
        <p className="landing-subtitle">
          Track every rupee, split bills with friends, scan receipts, and get AI-style
          tips to stay under budget. Designed especially for students.
        </p>
        <div className="landing-buttons">
          <button className="primary-button" onClick={handleGetStarted}>
            Get Started
          </button>
          <button
            className="secondary-button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
        <p className="hero-subtitle">
          Create an account, set your monthly budget, and SmartSpend will handle the
          rest – from daily logging to bill splits and smart suggestions.
        </p>
      </div>
    </div>
  );
};

export default Landing;