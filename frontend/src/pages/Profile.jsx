import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext.jsx";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    course: "",
    semester: "",
    monthlyBudget: ""
  });

  useEffect(() => {
    if (!user) {
      setForm((prev) => ({
        ...prev,
        name: "",
        email: ""
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      name: user.name || "",
      email: user.email || ""
    }));

    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile");
        if (res.data) {
          setForm({
            name: res.data.name || user.name || "",
            email: res.data.email || user.email || "",
            phone: res.data.phone || "",
            college: res.data.college || "",
            course: res.data.course || "",
            semester: res.data.semester || "",
            monthlyBudget: res.data.monthlyBudget || ""
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const body = {
        ...form,
        monthlyBudget: form.monthlyBudget
          ? Number(form.monthlyBudget)
          : undefined
      };
      const res = await api.post("/profile", body);
      setForm((prev) => ({
        ...prev,
        monthlyBudget: res.data.monthlyBudget || ""
      }));
      alert("Profile saved");
    } catch (err) {
      console.error(err);
      alert("Error saving profile");
    }
  };

  if (!user) {
    return (
      <div className="page">
        <h1>Profile</h1>
        <p className="subtitle">
          You need to be signed in to edit profile details.
        </p>
        <p>
          <Link to="/login">Login</Link> or <Link to="/register">register</Link>{" "}
          to continue.
        </p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="profile-header">
        <div className="profile-avatar">
          <img src="https://via.placeholder.com/80" alt="Profile" />
        </div>
        <div>
          <h1>{form.name || "Profile"}</h1>
          <p className="subtitle">
            Add or update your personal details and default monthly budget.
          </p>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Mobile number"
          />
        </div>
        <div className="form-group">
          <label>College / University</label>
          <input
            name="college"
            value={form.college}
            onChange={handleChange}
            placeholder="Your college"
          />
        </div>
        <div className="form-group">
          <label>Course</label>
          <input
            name="course"
            value={form.course}
            onChange={handleChange}
            placeholder="e.g., B.Tech CSE"
          />
        </div>
        <div className="form-group">
          <label>Semester / Year</label>
          <input
            name="semester"
            value={form.semester}
            onChange={handleChange}
            placeholder="e.g., 7th semester"
          />
        </div>
        <div className="form-group">
          <label>Default Monthly Budget (₹)</label>
          <input
            type="number"
            name="monthlyBudget"
            value={form.monthlyBudget}
            onChange={handleChange}
            placeholder="e.g., 5000"
          />
        </div>
      </div>

      <button className="primary-button" onClick={handleSave}>
        Save Profile
      </button>
    </div>
  );
};

export default Profile;