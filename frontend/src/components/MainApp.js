import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";
import AddExpenseForm from "./AddExpenseForm";
import ExpenseList from "./ExpenseList";

const MainApp = ({ userName, onLogout }) => {
  return (
    <>
      <Navbar userName={userName} onLogout={onLogout} />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<AddExpenseForm />} />
        <Route path="/list" element={<ExpenseList />} />
      </Routes>
    </>
  );
};

export default MainApp;
