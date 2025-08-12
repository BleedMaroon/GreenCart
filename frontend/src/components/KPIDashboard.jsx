import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import "../styles/ecoTheme.css";

const KPIDashboard = () => {
  const [kpiData, setKpiData] = useState({ profit: [], efficiency: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKPIData = async () => {
      try {
        const response = await axios.get("/api/kpi"); // Adjust the endpoint as necessary
        setKpiData(response.data);
      } catch (error) {
        console.error("Error fetching KPI data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchKPIData();
  }, []);

  const data = {
    labels: ["Profit", "Efficiency"],
    datasets: [
      {
        label: "KPI Metrics",
        data: [kpiData.profit, kpiData.efficiency],
        backgroundColor: [
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
        ],
        borderColor: ["rgba(75, 192, 192, 1)", "rgba(153, 102, 255, 1)"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="kpi-dashboard">
      <h2>KPI Dashboard</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <Bar data={data} options={{ responsive: true }} />
      )}
    </div>
  );
};

export default KPIDashboard;
