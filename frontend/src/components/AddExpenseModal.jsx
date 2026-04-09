import React, { useState } from "react";
import api from "../api/axios";

const AddExpenseModal = ({ onClose }) => {
  const [form, setForm] = useState({
    amount: "",
    category: "Food & Dining",
    date: new Date().toISOString().slice(0, 10),
    paymentMethod: "Cash",
    description: "",
    tags: ""
  });
  const [billFile, setBillFile] = useState(null);
  const [scanning, setScanning] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleScanBill = async () => {
    if (!billFile) {
      alert("Please choose a bill image first.");
      return;
    }
    try {
      setScanning(true);
      const fd = new FormData();
      fd.append("bill", billFile);

      const res = await api.post("/ocr/scan-bill", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (res.data.success) {
        setForm((prev) => ({
          ...prev,
          amount: prev.amount || res.data.amount,
          category: res.data.category,
          description: prev.description || res.data.description
        }));
      } else {
        alert("Could not read bill");
      }
    } catch (err) {
      console.error(err);
      alert("Error scanning bill");
    } finally {
      setScanning(false);
    }
  };

  const handleSave = async () => {
    if (!form.amount || !form.category) {
      alert("Please enter amount and category");
      return;
    }
    try {
      await api.post("/expenses", {
        amount: Number(form.amount),
        category: form.category,
        date: form.date,
        paymentMethod: form.paymentMethod,
        description: form.description,
        tags: form.tags
          ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)
          : []
      });
      alert("Expense saved");
      onClose();
    } catch (err) {
      console.error(err);
      alert("Error saving expense (are you logged in?)");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add New Expense</h2>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="e.g., 150"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Food & Dining</option>
            <option>Travel & Transport</option>
            <option>Books & Stationery</option>
            <option>Rent & Utilities</option>
            <option>Subscriptions</option>
            <option>Shopping</option>
            <option>Others</option>
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Payment Method</label>
          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
          >
            <option>Cash</option>
            <option>UPI/GPay</option>
            <option>Card</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g., Lunch near college"
          />
        </div>

        <div className="form-group">
          <label>Tags (comma separated)</label>
          <input
            type="text"
            name="tags"
            value={form.tags}
            onChange={handleChange}
            placeholder="friends, exam, birthday"
          />
        </div>

        <div className="form-group">
          <label>Scan Bill (auto-fill)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setBillFile(e.target.files[0] || null)}
          />
          <button
            className="secondary-button"
            style={{ marginTop: "0.4rem" }}
            onClick={handleScanBill}
            disabled={scanning}
          >
            {scanning ? "Scanning..." : "Scan Bill & Auto-fill"}
          </button>
        </div>

        <div className="modal-actions">
          <button className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button" onClick={handleSave}>
            Save Expense
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddExpenseModal;