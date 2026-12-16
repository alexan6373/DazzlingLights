import React from 'react'
import { Link } from 'react-router-dom';

export function NavBar() {
    return (
        <>
            <Link to="/calendar" className="navbar-button">Calendar</Link>
            <Link to="/calendar" className="navbar-button">Calendar</Link>
        </>
  );
}