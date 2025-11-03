import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">📚 Readify</div>
      <ul>
        <li>Home</li>
        <li>Stories</li>
        <li>Documentaries</li>
        <li>Novels</li>
        <li>About</li>
      </ul>
    </nav>
  );
}

export default Navbar;
