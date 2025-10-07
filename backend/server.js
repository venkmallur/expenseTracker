const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const expenseRoutes = require("./routes/expenseRoutes");
const authRoutes = require("./routes/authRoutes"); // Import the new auth routes
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {})
  .then(() =>
    console.log("MongoDB database connection established successfully")
  )
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/expenses", expenseRoutes);
app.use("/api/auth", authRoutes); // Use the new auth routes

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
