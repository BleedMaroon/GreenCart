import React, { useState } from "react";
import axios from "axios";
import "../styles/ecoTheme.css";

const DeliverySimulation = () => {
  const [simulationParams, setSimulationParams] = useState({
    numDrivers: "",
    numRoutes: "",
    numOrders: "",
  });
  const [simulationResults, setSimulationResults] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSimulationParams({ ...simulationParams, [name]: value });
  };

  const runSimulation = async () => {
    try {
      const response = await axios.post(
        "/api/delivery/simulate",
        simulationParams
      );
      setSimulationResults(response.data);
    } catch (error) {
      console.error("Error running simulation:", error);
    }
  };

  return (
    <div className="delivery-simulation">
      <h2>Delivery Simulation</h2>
      <form>
        <label>
          Number of Drivers:
          <input
            type="number"
            name="numDrivers"
            value={simulationParams.numDrivers}
            onChange={handleChange}
          />
        </label>
        <label>
          Number of Routes:
          <input
            type="number"
            name="numRoutes"
            value={simulationParams.numRoutes}
            onChange={handleChange}
          />
        </label>
        <label>
          Number of Orders:
          <input
            type="number"
            name="numOrders"
            value={simulationParams.numOrders}
            onChange={handleChange}
          />
        </label>
        <button type="button" onClick={runSimulation}>
          Run Simulation
        </button>
      </form>
      {simulationResults && (
        <div className="simulation-results">
          <h3>Simulation Results</h3>
          <pre>{JSON.stringify(simulationResults, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default DeliverySimulation;
