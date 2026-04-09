import React, { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../AuthContext.jsx";

const Login = () => {
  const [form, setForm] = useState({
    usernameOrEmail: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.usernameOrEmail || !form.password) {
      alert("Please fill all fields");
      return;
    }
    try {
      setLoading(true);
      const res = await api.post("/auth/login", form);
      login(res.data.token, res.data.user);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message || "Login failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="auth-card">
        <h1 style={{ marginBottom: "0.5rem" }}>Login</h1>
        <p className="subtitle">Log in to your SmartSpend account.</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group full-width">
            <label>Username or Email</label>
            <input
              name="usernameOrEmail"
              value={form.usernameOrEmail}
              onChange={handleChange}
              placeholder="yourname or you@example.com"
            />
          </div>
          <div className="form-group full-width">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Your password"
            />
          </div>
          <button
            type="submit"
            className="primary-button"
            disabled={loading}
            style={{ marginTop: "0.5rem" }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
          New to SmartSpend? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;