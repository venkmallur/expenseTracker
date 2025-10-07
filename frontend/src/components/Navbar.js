import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ userName, onLogout }) => {
  return (
    <nav className="navbar">
      {/* Left side: Logo */}
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">
          Expense Tracker
        </Link>
      </div>

      {/* Right side: Nav links, Welcome, Logout */}
      <div className="navbar-right-group">
        {" "}
        {/* Changed class name to avoid conflict */}
        <Link to="/" className="nav-link">
          Dashboard
        </Link>
        <Link to="/add" className="nav-link">
          Add Expense
        </Link>
        <Link to="/list" className="nav-link">
          All Expenses
        </Link>
        <span className="user-greeting">Welcome, {userName}!</span>
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
