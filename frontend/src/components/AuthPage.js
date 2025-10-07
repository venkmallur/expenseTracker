import React, { useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { name, email, password } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? "login" : "register";
      const payload = isLogin ? { email, password } : { name, email, password };

      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/${endpoint}`,
        payload
      );

      onLogin(res.data.token);
    } catch (err) {
      console.error(err.response.data);
    }
  };

  return (
    <div className="glass-card auth-card-container">
      <h2>{isLogin ? "Login" : "Register"}</h2>
      <form onSubmit={onSubmit}>
        {!isLogin && (
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={onChange}
              required
            />
          </div>
        )}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={onChange}
            required
          />
        </div>
        <button type="submit" className="btn">
          {isLogin ? "Login" : "Register"}
        </button>
      </form>
      <div className="auth-footer">
        {isLogin ? (
          <p>
            Don't have an account?{" "}
            <span onClick={() => setIsLogin(false)} className="link-text">
              Register here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setIsLogin(true)} className="link-text">
              Login here
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
