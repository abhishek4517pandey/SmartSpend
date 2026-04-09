import React, { useEffect, useState } from "react";
import api from "../api/axios";

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);

  // Load all expenses for the logged-in user
  const loadExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Error loading expenses");
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // Delete a single expense (with confirmation)
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );
    if (!confirmed) return;

    try {
      await api.delete(`/expenses/${id}`);
      // Remove from UI without full reload
      setExpenses((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting expense");
    }
  };

  return (
    <div className="page">
      <h1>Expenses</h1>
      <p className="subtitle">View and manage your daily expenses.</p>

      {expenses.length === 0 ? (
        <p>No expenses yet. Use “+ Add Expense” in the top bar to add one.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Payment</th>
              <th>Amount (₹)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e) => (
              <tr key={e._id}>
                <td>{e.date?.slice(0, 10)}</td>
                <td>{e.category}</td>
                <td>{e.description}</td>
                <td>{e.paymentMethod}</td>
                <td>{e.amount}</td>
                <td>
                  <button
                    className="secondary-button"
                    style={{ fontSize: "0.75rem", padding: "0.2rem 0.6rem" }}
                    onClick={() => handleDelete(e._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Expenses;