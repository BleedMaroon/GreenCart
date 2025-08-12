import React from "react";
import "../styles/ecoTheme.css";

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to GreenCart Logistics</h1>
      <p className="home-description">
        Your eco-friendly solution for efficient delivery logistics. Explore our
        delivery simulation and KPI dashboard to optimize your operations.
      </p>
      <div className="home-actions">
        <a href="/simulation" className="home-button">
          Run Delivery Simulation
        </a>
        <a href="/dashboard" className="home-button">
          View KPI Dashboard
        </a>
      </div>
    </div>
  );
};

export default Home;
