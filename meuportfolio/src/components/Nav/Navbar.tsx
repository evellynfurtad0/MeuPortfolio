import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from '../../components/img/logo.png'; // Ajuste o caminho conforme sua estrutura

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false); // Estado para controlar a abertura/fechamento do menu

  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      <div className={`menu-links ${menuOpen ? 'mobile-active' : ''}`}>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}
          onClick={() => setMenuOpen(false)} 
        >
          Home
        </NavLink>
        <NavLink
          to="/sobre"
          className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}
          onClick={() => setMenuOpen(false)} 
        >
          Sobre
        </NavLink>
        <NavLink
          to="/projetos"
          className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}
          onClick={() => setMenuOpen(false)} 
        >
          Projetos
        </NavLink>
      </div>

      <button
        className="hamburguer-btn"
        onClick={() => setMenuOpen(!menuOpen)} 
        aria-label="Menu"
      >
        {menuOpen ? '✕' : '☰'} 
      </button>
    </nav>
  );
};

export default Navbar;