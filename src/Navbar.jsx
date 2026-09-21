

import React, { useState } from "react";

function Navbar() {
  const [hovered, setHovered] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navbarStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "60px",
    backgroundColor: "rgba(0,0,0,0.85)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 20px",
    zIndex: 1000,
  };

  const navListStyle = {
    display: "flex",
    gap: "40px",
    listStyle: "none",
    margin: 0,
    padding: 0,
    justifyContent: "center",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "1.2rem",
    fontWeight: "500",
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    transition: "color 0.3s ease",
  };

  const getLinkStyle = (index) => ({
    ...linkStyle,
    color: hovered === index ? "skyblue" : "white",
    animation: hovered === index ? "rubberBand 1s ease" : "none",
  });

  const styles = `
    @keyframes rubberBand {
      0% { transform: scale3d(1, 1, 1); }
      30% { transform: scale3d(1.25, 0.75, 1); }
      40% { transform: scale3d(0.75, 1.25, 1); }
      50% { transform: scale3d(1.15, 0.85, 1); }
      65% { transform: scale3d(0.95, 1.05, 1); }
      75% { transform: scale3d(1.05, 0.95, 1); }
      100% { transform: scale3d(1, 1, 1); }
    }

    .menu-icon { display: none; }

    @media (max-width: 426px) {
      .nav-links { display: none !important; } /* force hide desktop menu */
      .menu-icon { 
        display: block;
        position: absolute;
        right: 20px;
        font-size: 2rem;
        cursor: pointer;
      }
        nav {
    width: 85% !important;  /* 👈 shrink navbar */
    left: 50% !important;
    transform: translateX(-50%) !important;
    // border-radius: 12px;     /* 👈 rounded edges for mobile */
  }
    }
  `;

  return (
    <>
      <style>{styles}</style>

      <nav style={navbarStyle}>
        {/* Desktop/Tablet Navbar */}
        <ul className="nav-links" style={navListStyle}>
          {["About", "Resume", "Projects", "Achievements", "Contact"].map(
            (item, i) => (
              <li key={i}>
                <a
                  href={`#${item.toLowerCase()}`}
                  style={getLinkStyle(i)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {item}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Mobile Toggle Button */}
        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </div>
      </nav>

      {/* Mobile Slide Menu */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: menuOpen ? 0 : "-250%",
          width: "250px",
          height: "50vh",
          background: "rgba(0,0,0,0.95)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "25px",
          transition: "left 0.3s ease-in-out",
          zIndex: 2000,
        }}
      >
        {["About", "Resume", "Projects", "Achievements", "Contact"].map(
          (item, i) => (
            <a
              key={i}
              href={`#${item.toLowerCase()}`}
              style={getLinkStyle(i)}
              onClick={() => setMenuOpen(false)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {item}
            </a>
          )
        )}
      </div>
    </>
  );
}

export default Navbar;
