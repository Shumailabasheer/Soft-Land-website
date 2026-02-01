import React from 'react'
import "./navbar.css"
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">SoftLand</div>

      <ul>
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#features">Features</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
