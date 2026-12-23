import React from 'react';
import { NavLink } from 'react-router-dom';
import { TreePine } from 'lucide-react';

// Shared header UI for the map and About pages. NavLink marks the active page.
export function NavBar() {
  return (
    <header>
      <div className="header-content">
        <h1>
          <TreePine size={32} />
          Dazzling Lights
        </h1>
        <nav>
          <NavLink to="/" className="navbar-button">
            Home
          </NavLink>
          <NavLink to="/about" className="navbar-button">
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
