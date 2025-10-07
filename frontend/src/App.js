import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import AuthPage from "./components/AuthPage";
import MainApp from "./components/MainApp";
import setAuthToken from "./utils/setAuthToken";
import { jwtDecode } from "jwt-decode";
import "./index.css";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setIsAuthenticated(true);
        setUserName(decoded.user.name);
        setAuthToken(token);
      } catch (err) {
        localStorage.removeItem("token");
        setIsAuthenticated(false);
        setUserName("");
        setAuthToken();
      }
    }
  }, []);

  const handleLogin = (token) => {
    localStorage.setItem("token", token);
    const decoded = jwtDecode(token);
    setAuthToken(token);
    setIsAuthenticated(true);
    setUserName(decoded.user.name);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setUserName("");
    setAuthToken();
  };

  return (
    <Router>
      <div className="App">
        {isAuthenticated ? (
          <MainApp userName={userName} onLogout={handleLogout} />
        ) : (
          <AuthPage onLogin={handleLogin} />
        )}
      </div>
    </Router>
  );
};

export default App;
