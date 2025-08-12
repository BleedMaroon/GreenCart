import express from "express";
import DeliveryController from "../controllers/deliveryController.js";

const router = express.Router();
const deliveryController = new DeliveryController();

// Delivery routes
router.post("/drivers", deliveryController.createDriver);
router.get("/drivers", deliveryController.getDrivers);
router.put("/drivers/:id", deliveryController.updateDriver);
router.delete("/drivers/:id", deliveryController.deleteDriver);
router.post("/simulation", deliveryController.runSimulation);
router.get("/simulation/results", deliveryController.getSimulationResults);

// export default deliveryController;
export default router;
