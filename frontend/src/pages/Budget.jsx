import React, { useEffect, useState } from "react";
import api from "../api/axios";

const Budget = () => {
  const [budget, setBudget] = useState(null);
  const [form, setForm] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    totalBudget: "",
    categoryBudgets: ""
  });

  const loadBudget = async () => {
    try {
      const res = await api.get("/budget");
      if (res.data) {
        setBudget(res.data);
        setForm({
          month: res.data.month,
          year: res.data.year,
          totalBudget: res.data.totalBudget,
          categoryBudgets: (res.data.categoryBudgets || [])
            .map((c) => `${c.category}:${c.amount}`)
            .join(", ")
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadBudget();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const categoryBudgets = form.categoryBudgets
        ? form.categoryBudgets.split(",").map((entry) => {
            const [category, amount] = entry.split(":").map((x) => x.trim());
            return { category, amount: Number(amount || 0) };
          })
        : [];

      const body = {
        month: Number(form.month),
        year: Number(form.year),
        totalBudget: Number(form.totalBudget),
        categoryBudgets
      };

      const res = await api.post("/budget", body);
      setBudget(res.data);
      alert("Budget saved");
    } catch (err) {
      console.error(err);
      alert("Error saving budget");
    }
  };

  return (
    <div className="page">
      <h1>Budget</h1>
      <p className="subtitle">
        Set your monthly budget and optional category-wise limits.
      </p>

      {budget && (
        <div className="info-box">
          <h2>Current Budget</h2>
          <p>
            <strong>
              {budget.month}/{budget.year}
            </strong>{" "}
            – Total Budget: <strong>₹ {budget.totalBudget}</strong>
          </p>
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label>Month (1–12)</label>
          <input
            type="number"
            name="month"
            value={form.month}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Year</label>
          <input
            type="number"
            name="year"
            value={form.year}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Total Monthly Budget (₹)</label>
          <input
            type="number"
            name="totalBudget"
            value={form.totalBudget}
            onChange={handleChange}
            placeholder="e.g., 5000"
          />
        </div>

        <div className="form-group full-width">
          <label>Category Budgets (optional)</label>
          <textarea
            name="categoryBudgets"
            value={form.categoryBudgets}
            onChange={handleChange}
            placeholder="Example: Food & Dining:2000, Travel:1000, Books:500"
          />
        </div>
      </div>

      <button className="primary-button" onClick={handleSave}>
        Save Budget
      </button>
    </div>
  );
};

export default Budget;