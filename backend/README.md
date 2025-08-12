# GreenCart Logistics Backend

## Overview
GreenCart Logistics is a full-stack application designed to simulate delivery operations and provide a KPI dashboard for monitoring performance. This backend service is built using Node.js, Express, and MongoDB/PostgreSQL.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB or PostgreSQL
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/greencart-logistics.git
   cd greencart-logistics/backend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the backend directory and add your environment variables:
   ```
   DATABASE_URL=your_database_connection_string
   JWT_SECRET=your_jwt_secret
   ```

### Running the Application

To start the server, run:
```
npm start
```

The server will run on `http://localhost:5000` by default.

### API Endpoints

- **Drivers**
  - `POST /api/drivers` - Create a new driver
  - `GET /api/drivers` - Retrieve all drivers
  - `PUT /api/drivers/:id` - Update a driver
  - `DELETE /api/drivers/:id` - Delete a driver

- **Simulation**
  - `POST /api/simulation` - Run the delivery simulation
  - `GET /api/simulation/results` - Get simulation results

### Testing

To run tests, use:
```
npm test
```

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments

- Inspired by eco-friendly logistics solutions.
- Thanks to the open-source community for their contributions.