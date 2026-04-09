import React, { useEffect, useState } from "react";
import api from "../api/axios";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expRes, budRes] = await Promise.all([
          api.get("/expenses"),
          api.get("/budget")
        ]);
        setExpenses(expRes.data || []);
        setBudget(budRes.data || null);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const monthlyBudget = budget?.totalBudget || 0;
  const remaining = monthlyBudget - totalSpent;

  const today = new Date();
  const daysInMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  ).getDate();
  const dayOfMonth = today.getDate();
  const daysLeft = daysInMonth - dayOfMonth;
  const percentUsed =
    monthlyBudget > 0 ? Math.round((totalSpent / monthlyBudget) * 100) : 0;
  const safePerDay =
    remaining > 0 && daysLeft > 0 ? Math.round(remaining / daysLeft) : 0;

  return (
    <div className="page">
      <section id="overview" className="dashboard-hero">
        <div>
          <p className="hero-text-kicker">SMART EXPENSE TRACKER</p>
          <h1 className="hero-title">
            Take control of your{" "}
            <span className="hero-highlight">student budget</span>.
          </h1>
          <p className="hero-subtitle">
            SmartSpend tracks every rupee, predicts your total spend, and tells you
            exactly how much is safe to spend each day – so you never run out of
            money before the month ends.
          </p>

          <div className="hero-cta-row">
            <button
              className="primary-button"
              onClick={() => {
                const el = document.getElementById("analytics");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Analytics
            </button>
          </div>

          <p className="hero-subtitle">
            {monthlyBudget
              ? `You set a monthly budget of ₹${monthlyBudget}. You’ve used ${percentUsed}% so far.`
              : "No monthly budget set yet. Add it in Budget page to unlock full insights."}
          </p>
        </div>

        <div className="hero-stats-card">
          <div className="hero-stats-inner">
            <div className="hero-stats-header">
              <div>
                <p className="hero-stats-label">This Month Snapshot</p>
              </div>
              <span className="hero-chip">
                {dayOfMonth}/{daysInMonth} days
              </span>
            </div>

            <div className="hero-stats-row">
              <div className="hero-stat">
                <p className="hero-stat-label">Budget</p>
                <p className="hero-stat-value">₹ {monthlyBudget || 0}</p>
                <p className="hero-stat-sub">Planned for this month</p>
              </div>
              <div className="hero-stat">
                <p className="hero-stat-label">Spent so far</p>
                <p className="hero-stat-value">₹ {totalSpent}</p>
                <p className="hero-stat-sub">{percentUsed}% of your budget</p>
              </div>
            </div>

            <div className="hero-stats-row" style={{ marginTop: "0.7rem" }}>
              <div className="hero-stat">
                <p className="hero-stat-label">Remaining</p>
                <p className="hero-stat-value">
                  ₹ {remaining >= 0 ? remaining : 0}
                </p>
                <p className="hero-stat-sub">
                  {remaining >= 0 ? `${daysLeft} days left` : "Over budget"}
                </p>
              </div>
              <div className="hero-stat">
                <p className="hero-stat-label">Safe to spend / day</p>
                <p className="hero-stat-value">₹ {safePerDay}</p>
                <p className="hero-stat-sub">
                  Spend around this per day to stay within budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="analytics">
        <div className="card-grid">
          <div className="summary-card">
            <h3>Monthly Budget</h3>
            <p className="summary-value">₹ {monthlyBudget || 0}</p>
            <p className="summary-subtext">Configured in Budget</p>
          </div>
          <div className="summary-card">
            <h3>Spent So Far</h3>
            <p className="summary-value">₹ {totalSpent}</p>
            <p className="summary-subtext">{percentUsed}% of your budget</p>
          </div>
          <div className="summary-card">
            <h3>Remaining</h3>
            <p className="summary-value">
              ₹ {remaining >= 0 ? remaining : 0}
            </p>
            <p className="summary-subtext">
              {remaining >= 0 ? `${daysLeft} days remaining` : "Over budget"}
            </p>
          </div>
          <div className="summary-card">
            <h3>Predicted Spend</h3>
            <p className="summary-value">
              ₹ {Math.max(totalSpent, Math.round(totalSpent * 1.05))}
            </p>
            <p className="summary-subtext">
              Simple projection based on current pace
            </p>
          </div>
        </div>
      </section>

      <section id="tips">
        <div className="info-box">
          <h2>Smart Suggestions</h2>
          {monthlyBudget > 0 ? (
            <>
              <p>
                You have used <strong>{percentUsed}%</strong> of your monthly
                budget.
              </p>
              {percentUsed > 80 ? (
                <p className="warning-text">
                  You’re close to your limit. Reduce optional expenses like
                  eating out or online shopping for the next few days.
                </p>
              ) : (
                <p>
                  You are <strong>on track</strong>. Keep logging your expenses
                  daily to stay in control.
                </p>
              )}
              {safePerDay > 0 && (
                <p style={{ marginTop: "0.35rem", fontSize: "0.86rem" }}>
                  If you spend around <strong>₹{safePerDay}</strong> per day for
                  the rest of this month, you’ll stay within your budget.
                </p>
              )}
            </>
          ) : (
            <p>
              Set your monthly budget in the Budget page to unlock personalised
              suggestions.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;