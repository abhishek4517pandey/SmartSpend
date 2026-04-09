import React, { useEffect, useState, useMemo } from "react";
import api from "../api/axios";

const SplitView = () => {
  const [people, setPeople] = useState([]);
  const [splits, setSplits] = useState([]);

  const [form, setForm] = useState({
    description: "",
    totalAmount: "",
    date: new Date().toISOString().slice(0, 10),
    paidById: "",
    participantIds: []
  });

  // Load people and split expenses
  const loadPeople = async () => {
    try {
      const res = await api.get("/people");
      setPeople(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Error loading people for split view");
    }
  };

  const loadSplits = async () => {
    try {
      const res = await api.get("/split-expenses");
      setSplits(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Error loading split expenses");
    }
  };

  useEffect(() => {
    loadPeople();
    loadSplits();
  }, []);

  // Form handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleParticipant = (id) => {
    setForm((prev) => {
      const set = new Set(prev.participantIds);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      return { ...prev, participantIds: Array.from(set) };
    });
  };

  const handleSave = async () => {
    if (!form.description.trim() || !form.totalAmount) {
      alert("Enter description and total amount");
      return;
    }
    if (!form.paidById) {
      alert("Select who paid");
      return;
    }
    if (!form.participantIds.length) {
      alert("Select at least one participant");
      return;
    }

    try {
      await api.post("/split-expenses", {
        description: form.description,
        totalAmount: Number(form.totalAmount),
        date: form.date,
        paidById: form.paidById,
        participantIds: form.participantIds
      });
      alert("Shared expense saved");
      setForm({
        description: "",
        totalAmount: "",
        date: new Date().toISOString().slice(0, 10),
        paidById: "",
        participantIds: []
      });
      loadSplits();
    } catch (err) {
      console.error(err);
      alert("Error saving split expense");
    }
  };

  // Person lookup map
  const personMap = useMemo(() => {
    const m = {};
    people.forEach((p) => {
      m[p._id] = p;
    });
    return m;
  }, [people]);

  // 1) NET BALANCES: +ve => others owe them, -ve => they owe others
  const balances = useMemo(() => {
    const bal = {};
    splits.forEach((s) => {
      const payerId = s.paidBy?._id;
      const total = s.totalAmount || 0;

      s.participants.forEach((p) => {
        const personId = p.person?._id;
        const share = p.share || 0;
        if (!personId) return;

        if (!bal[personId]) bal[personId] = 0;

        if (personId === payerId) {
          // Payer paid full total but owes only their share
          bal[personId] += total - share;
        } else {
          // Participant owes their share to payer
          bal[personId] -= share;
        }
      });
    });
    return bal;
  }, [splits]);

  // 2) CALCULATE PAIRWISE TRANSFERS LIKE SPLITWISE
  // Take net balances and convert to "A owes B ₹X"
  const transfers = useMemo(() => {
    const creditors = [];
    const debtors = [];

    Object.entries(balances).forEach(([id, amount]) => {
      if (amount > 0.5) {
        creditors.push({ id, amount }); // others owe this person
      } else if (amount < -0.5) {
        debtors.push({ id, amount: -amount }); // this person owes others
      }
    });

    const result = [];
    let i = 0;
    let j = 0;

    while (i < debtors.length && j < creditors.length) {
      const debtor = debtors[i];
      const creditor = creditors[j];
      const amt = Math.min(debtor.amount, creditor.amount);

      if (amt > 0.5) {
        result.push({
          from: debtor.id,
          to: creditor.id,
          amount: amt
        });
      }

      debtor.amount -= amt;
      creditor.amount -= amt;

      if (debtor.amount <= 0.5) i++;
      if (creditor.amount <= 0.5) j++;
    }

    return result;
  }, [balances]);

  return (
    <div className="page">
      <h1>Split View</h1>
      <p className="subtitle">
        Split expenses between multiple people (like Splitwise). Add people in the
        People page, then select them here to share any expense.
      </p>

      {/* ADD SHARED EXPENSE */}
      <div className="info-box">
        <h2>Add Shared Expense</h2>
        {people.length === 0 ? (
          <p>
            No people found. First add people in the <strong>People</strong> page.
          </p>
        ) : (
          <>
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Description</label>
                <input
                  name="description"
                  value={form.description}
                  onChange={handleInputChange}
                  placeholder="e.g., Dinner, Cab to college"
                />
              </div>
              <div className="form-group">
                <label>Total Amount (₹)</label>
                <input
                  type="number"
                  name="totalAmount"
                  value={form.totalAmount}
                  onChange={handleInputChange}
                  placeholder="e.g., 800"
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Who paid?</label>
                <select
                  name="paidById"
                  value={form.paidById}
                  onChange={handleInputChange}
                >
                  <option value="">Select person</option>
                  {people.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group full-width" style={{ marginTop: "0.5rem" }}>
              <label>Split between (participants)</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {people.map((p) => (
                  <label
                    key={p._id}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.25rem",
                      fontSize: "0.85rem",
                      padding: "0.25rem 0.6rem",
                      borderRadius: "999px",
                      border: "1px solid #4b5563",
                      cursor: "pointer"
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={form.participantIds.includes(p._id)}
                      onChange={() => toggleParticipant(p._id)}
                      style={{ transform: "scale(0.9)" }}
                    />
                    <span>{p.name}</span>
                  </label>
                ))}
              </div>
              <p style={{ fontSize: "0.78rem", marginTop: "0.25rem", color: "#9ca3af" }}>
                Amount will be split equally between selected people (including the
                payer).
              </p>
            </div>

            <button className="primary-button" onClick={handleSave}>
              Save Shared Expense
            </button>
          </>
        )}
      </div>

      {/* BALANCES (net per person) */}
      <h2 style={{ marginTop: "1.8rem", fontSize: "1rem" }}>Balances</h2>
      {Object.keys(balances).length === 0 ? (
        <p>No balances yet.</p>
      ) : (
        <div className="card-grid">
          {Object.entries(balances).map(([personId, amount]) => {
            const person = personMap[personId] || {};
            if (amount > 0.5) {
              return (
                <div key={personId} className="summary-card">
                  <h3>{person.name || "Unknown"}</h3>
                  <p className="summary-value">₹ {amount.toFixed(0)}</p>
                  <p className="summary-subtext">Others owe this amount</p>
                </div>
              );
            }
            if (amount < -0.5) {
              return (
                <div key={personId} className="summary-card">
                  <h3>{person.name || "Unknown"}</h3>
                  <p className="summary-value">₹ {(-amount).toFixed(0)}</p>
                  <p className="summary-subtext">This person owes others</p>
                </div>
              );
            }
            return (
              <div key={personId} className="summary-card">
                <h3>{person.name || "Unknown"}</h3>
                <p className="summary-value">₹ 0</p>
                <p className="summary-subtext">Settled up</p>
              </div>
            );
          })}
        </div>
      )}

      {/* TRANSFER SUGGESTIONS (pairwise like Splitwise) */}
      <h2 style={{ marginTop: "1.5rem", fontSize: "1rem" }}>Who Owes Whom</h2>
      {transfers.length === 0 ? (
        <p>Everyone is settled up, no transfers needed.</p>
      ) : (
        <ul style={{ marginTop: "0.4rem", paddingLeft: "1rem" }}>
          {transfers.map((t, idx) => {
            const from = personMap[t.from]?.name || "Someone";
            const to = personMap[t.to]?.name || "Someone";
            return (
              <li key={idx} style={{ marginBottom: "0.2rem", fontSize: "0.9rem" }}>
                <strong>{from}</strong> owes <strong>{to}</strong> ₹
                {t.amount.toFixed(0)}
              </li>
            );
          })}
        </ul>
      )}

      {/* ALL SPLIT EXPENSES TABLE */}
      <h2 style={{ marginTop: "1.5rem", fontSize: "1rem" }}>All Shared Expenses</h2>
      {splits.length === 0 ? (
        <p>No shared expenses yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Paid By</th>
              <th>Total (₹)</th>
              <th>Participants & Shares</th>
            </tr>
          </thead>
          <tbody>
            {splits.map((s) => (
              <tr key={s._id}>
                <td>{s.date?.slice(0, 10)}</td>
                <td>{s.description}</td>
                <td>{s.paidBy?.name || "Unknown"}</td>
                <td>{s.totalAmount}</td>
                <td>
                  {s.participants
                    .map(
                      (p) =>
                        `${p.person?.name || "?"} (₹${p.share.toFixed(0)})`
                    )
                    .join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SplitView;