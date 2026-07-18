import "./navigation.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          LENSWORK.ID BY TORZONESTA
        </div>

        <ul className="nav-links">
          <li><Link to="/">HOME</Link></li>
          <li><a href="/#About">ABOUT</a></li>
          <li><a href="/#Philosophy">PHILOSOPHY</a></li>
          <li><a href="/#MyWork">MY WORK</a></li>

          <li className="dropdown">
            <a href="#portfolio">
              PORTFOLIO ▼
            </a>

            <ul className="dropdown-menu">
              <li><Link to="/portfolio/wedding">Wedding</Link></li>
              <li><Link to="/portfolio/graduation">Graduation</Link></li>
              <li><Link to="/portfolio/yearbook">Yearbook</Link></li>
              <li><Link to="/portfolio/birthday">Baby Birthday</Link></li>
              <li><Link to="/portfolio/sweet17">Sweet 17th</Link></li>
              <li><Link to="/portfolio/couple">Couple Photoshoot</Link></li>
            </ul>
          </li>

          {/* Tombol Menu */}
          <li>
            <button
              className="menu-btn"
              onClick={() => setMenuOpen(true)}
            >
              MENU ☰
            </button>
          </li>

        </ul>
      </nav>

      {/* Overlay */}
      <div
        className={`overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <div className={`side-menu ${menuOpen ? "active" : ""}`}>

        <button
          className="close-btn"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>

        <h2>MENU</h2>

        <Link to="/price" onClick={() => setMenuOpen(false)}>
          Price
        </Link>

        <Link to="/book" onClick={() => setMenuOpen(false)}>
          Book Session
        </Link>

        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>

        <div className="bottom-menu">
          <Link to="/admin/login" onClick={() => setMenuOpen(false)}>
            Login as Admin
          </Link>
        </div>

      </div>
    </>
  );
}

export default Navbar;