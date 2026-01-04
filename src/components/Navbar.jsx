import React from "react";
import logo from "../assets/Doubletick Logo.png";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div>
      <div className="header-top">
        <div className="logo-container">
          <img src="/src/assets/Doubletick Logo.png" alt="doubletick" />
        </div>
      </div>
      <h1>
        All Customers{" "}
        <span
          style={{
            color: "#69f0b3ff",
            backgroundColor: "#dbf3e8",
            borderRadius: 50,
            padding: 8,
          }}
        >
          {"1,000,000"}
        </span>
      </h1>
    </div>
  );
};

export default Navbar;
