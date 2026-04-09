import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AddExpenseModal from "./AddExpenseModal.jsx";
import { AuthContext } from "../context/AuthContext.jsx";

const Navbar = ({ theme, toggleTheme }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-left">
          <div className="logo-circle">₹</div>
          <span className="logo-text">SmartSpend</span>
        </div>
        <nav className="navbar-middle">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Dashboard
          </NavLink>
          <NavLink to="/expenses" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Expenses
          </NavLink>
          <NavLink to="/budget" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Budget
          </NavLink>
          <NavLink to="/split" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Split View
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Profile
          </NavLink>
        </nav>
        <div className="navbar-right">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          {user ? (
            <>
              <span className="nav-user">{user.name}</span>
              <button className="secondary-button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">
                Login
              </NavLink>
              <NavLink to="/register" className="nav-link">
                Register
              </NavLink>
            </>
          )}
          <button
            className="primary-button"
            onClick={() => setShowAddModal(true)}
          >
            + Add Expense
          </button>
        </div>
      </header>

      {showAddModal && <AddExpenseModal onClose={() => setShowAddModal(false)} />}
    </>
  );
};

export default Navbar;