import React, { useEffect, useState } from "react";
import api from "../api/axios";

const People = () => {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    note: ""
  });

  const loadPeople = async () => {
    try {
      const res = await api.get("/people");
      setPeople(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Error loading people");
    }
  };

  useEffect(() => {
    loadPeople();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!form.name.trim()) {
      alert("Name is required");
      return;
    }
    try {
      await api.post("/people", form);
      setForm({ name: "", email: "", phone: "", note: "" });
      loadPeople();
    } catch (err) {
      console.error(err);
      alert("Error saving person");
    }
  };

  return (
    <div className="page">
      <h1>People</h1>
      <p className="subtitle">
        Add and manage people you often split expenses with. You can select them
        later in the Split View page.
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label>Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g., Rohan Gupta"
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="e.g., rohan@example.com"
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g., 9876543210"
          />
        </div>
        <div className="form-group full-width">
          <label>Note</label>
          <input
            name="note"
            value={form.note}
            onChange={handleChange}
            placeholder="Roommate, College friend, etc."
          />
        </div>
      </div>

      <button className="primary-button" onClick={handleSave}>
        Save Person
      </button>

      <h2 style={{ marginTop: "2rem", fontSize: "1rem" }}>Saved People</h2>
      {people.length === 0 ? (
        <p style={{ marginTop: "0.5rem" }}>No people added yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {people.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.phone}</td>
                <td>{p.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default People;