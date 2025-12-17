// src/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li><Link to="/">Início</Link></li>
        <li><Link to="/atividades">Atividades</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;

