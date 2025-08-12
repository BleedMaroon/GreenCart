import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
import deliveryRoutes from "./routes/deliveryRoutes.js"; // <-- add .js extension

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose
  .connect("mongodb://localhost:27017/greencart-logistics", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/delivery", deliveryRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
