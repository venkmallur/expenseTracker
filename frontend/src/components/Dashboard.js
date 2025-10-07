// src/components/Dashboard.js

import React, { useState, useEffect } from "react";
import axios from "axios";
import SpendingChart from "./SpendingChart"; // Import the new component
import setAuthToken from "../utils/setAuthToken";

const Dashboard = () => {
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [summary, setSummary] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (localStorage.token) {
          setAuthToken(localStorage.token);
        }
        const expensesRes = await axios.get(
          `${process.env.REACT_APP_API_URL}/expenses`
        );
        const total = expensesRes.data.reduce(
          (acc, expense) => acc + expense.amount,
          0
        );
        setTotalExpenses(total);

        const summaryRes = await axios.get(
          `${process.env.REACT_APP_API_URL}/expenses/summary`
        );
        setSummary(summaryRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="dashboard-container">
      <div className="glass-card">
        <h2>Total Expenses</h2>
        <h1>₹{totalExpenses}</h1>
      </div>

      <div className="glass-card">
        <h2>Category-wise Breakdown</h2>
        <SpendingChart data={summary} /> {/* Add the chart here */}
        <ul className="summary-list">
          {summary.map((item) => (
            <li key={item._id}>
              <strong>{item._id}:</strong> ₹{item.totalAmount}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
