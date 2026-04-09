import React, { useContext } from "react";
import { AuthContext } from "../AuthContext.jsx";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="page">
      <h1>Profile</h1>
      <p className="subtitle">
        Basic information about your SmartSpend account.
      </p>

      {!user ? (
        <p>Loading...</p>
      ) : (
        <div className="info-box">
          <h2>Account Details</h2>
          <p>
            <strong>Username:</strong> {user.username}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          {user.createdAt && (
            <p>
              <strong>Member since:</strong>{" "}
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          )}
          <p style={{ marginTop: "0.6rem", fontSize: "0.86rem" }}>
            In future, you can extend this page to allow editing name, password
            change, etc.
          </p>
        </div>
      )}
    </div>
  );
};

export default Profile;