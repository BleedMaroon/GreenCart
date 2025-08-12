import React from "react";
import KPIDashboard from "../components/KPIDashboard";
import DeliverySimulation from "../components/DeliverySimulation";
import "../styles/ecoTheme.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">GreenCart Logistics Dashboard</h1>
      <DeliverySimulation />
      <KPIDashboard />
    </div>
  );
};

export default Dashboard;
