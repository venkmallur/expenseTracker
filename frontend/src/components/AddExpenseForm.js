// src/components/AddExpenseForm.js

import React, { useState } from "react";
import axios from "axios";
import setAuthToken from "../utils/setAuthToken";

const AddExpenseForm = () => {
  const [formData, setFormData] = useState({
    amount: "",
    category: "Food",
    notes: "",
  });

  const { amount, category, notes } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      // Set the token before making the request
      if (localStorage.token) {
        setAuthToken(localStorage.token);
      }
      await axios.post(`${process.env.REACT_APP_API_URL}/expenses`, formData);
      setFormData({ amount: "", category: "Food", notes: "" });
    } catch (err) {
      console.error(err.response.data);
    }
  };

  return (
    <div className="glass-card">
      <h2>Add New Expense</h2>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            value={amount}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={category} onChange={onChange}>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Others">Others</option>
          </select>
        </div>
        <div className="form-group">
          <label>Notes</label>
          <input type="text" name="notes" value={notes} onChange={onChange} />
        </div>
        <button type="submit" className="btn">
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpenseForm;
