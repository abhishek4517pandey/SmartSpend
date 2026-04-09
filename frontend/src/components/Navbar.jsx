import React, { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AddExpenseModal from "./AddExpenseModal.jsx";
import Chatbot from "./Chatbot.jsx";
import { AuthContext } from "../AuthContext.jsx";

const Navbar = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [theme, setTheme] = useState("dark");
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("smartspend-theme");
    const initial = saved === "peach" ? "peach" : "dark";
    setTheme(initial);
    document.body.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("smartspend-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "peach" : "dark"));
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-left">
          <div className="logo-circle">₹</div>
          <span className="logo-text">SMARTSPEND</span>
        </div>

        <nav className="navbar-middle">
          <NavLink to="/dashboard" className="nav-link">
            Dashboard
          </NavLink>
          <NavLink to="/expenses" className="nav-link">
            Expenses
          </NavLink>
          <NavLink to="/budget" className="nav-link">
            Budget
          </NavLink>
          <NavLink to="/split" className="nav-link">
            Split View
          </NavLink>
          <NavLink to="/people" className="nav-link">
            People
          </NavLink>
          <NavLink to="/profile" className="nav-link">
            Profile
          </NavLink>
        </nav>

        <div className="navbar-right">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "Peach Theme" : "Dark Theme"}
          </button>
          <button
            className="secondary-button"
            onClick={() => setShowChatbot((s) => !s)}
          >
            Ask AI
          </button>
          <button
            className="primary-button"
            onClick={() => setShowAddModal(true)}
          >
            + Add Expense
          </button>
          <span style={{ fontSize: "0.8rem", marginLeft: "0.4rem" }}>
            {user?.username}
          </span>
          <button className="secondary-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {showAddModal && <AddExpenseModal onClose={() => setShowAddModal(false)} />}
      {showChatbot && <Chatbot onClose={() => setShowChatbot(false)} />}
    </>
  );
};

export default Navbar;