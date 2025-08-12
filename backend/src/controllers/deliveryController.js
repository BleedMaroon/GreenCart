class DeliveryController {
  constructor(deliveryService) {
    this.deliveryService = deliveryService;
  }

  async createDriver(req, res) {
    try {
      const driver = await this.deliveryService.createDriver(req.body);
      res.status(201).json(driver);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async getDrivers(req, res) {
    try {
      const drivers = await this.deliveryService.getDrivers();
      res.status(200).json(drivers);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async updateDriver(req, res) {
    try {
      const driver = await this.deliveryService.updateDriver(
        req.params.id,
        req.body
      );
      res.status(200).json(driver);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async deleteDriver(req, res) {
    try {
      await this.deliveryService.deleteDriver(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async runSimulation(req, res) {
    try {
      const results = await this.deliveryService.runSimulation(req.body);
      res.status(200).json(results);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getSimulationResults(req, res) {
    try {
      const results = await this.deliveryService.getSimulationResults();
      res.status(200).json(results);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default DeliveryController;
