 import React from "react";
import "./ProfileCard.css";

function ProfileCard() {
  return (
    <div className="card">
      <img
        src="https://via.placeholder.com/150"
        alt="Profile"
        className="profile-img"
      />
      <h2>Faisal Shahzad</h2>
      <h4>Front-End Developer</h4>
      <p>I am passionate about building responsive web apps with React.</p>
      <div className="social-links">
        <a href="#">LinkedIn</a> | <a href="#">GitHub</a>
      </div>
    </div>
  );
}

export default ProfileCard;
