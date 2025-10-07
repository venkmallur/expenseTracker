// src/components/ExpenseList.js

import React, { useState, useEffect } from "react";
import axios from "axios";

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        let url = `${process.env.REACT_APP_API_URL}/expenses`;
        const queryParams = [];
        if (category) {
          queryParams.push(`category=${category}`);
        }
        if (startDate) {
          queryParams.push(`from=${startDate}`);
        }
        if (endDate) {
          queryParams.push(`to=${endDate}`);
        }
        if (queryParams.length > 0) {
          url = `${url}?${queryParams.join("&")}`;
        }
        const res = await axios.get(url);
        setExpenses(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchExpenses();
  }, [category, startDate, endDate]);

  return (
    <div className="glass-card">
      <h2>Expense List</h2>
      <div className="filters">
        <label>Filter by Category:</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Others">Others</option>
        </select>
        <label>Start Date:</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <label>End Date:</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>
      <table className="expense-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense._id}>
              <td>{new Date(expense.date).toLocaleDateString()}</td>
              <td>₹{expense.amount}</td>
              <td>{expense.category}</td>
              <td>{expense.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseList;
