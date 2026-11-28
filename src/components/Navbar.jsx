import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  HeartPulse,
  Home,
  Users,
  CalendarHeart,
  Info,
  LogIn
} from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="nav-logo">
        <HeartPulse size={32} />
        <span>LifeLink</span>
      </div>

      <div className="nav-links">

        <NavLink to="/">
          <Home size={17} /> Home
        </NavLink>

        <NavLink to="/about">
          <Info size={17} /> About
        </NavLink>

        <NavLink to="/donors">
          <Users size={17} /> Find Donors
        </NavLink>

        <NavLink to="/camps">
          <CalendarHeart size={17} /> Camps
        </NavLink>

        <NavLink to="/login">
          <LogIn size={17} /> Login
        </NavLink>

      </div>

    </nav>
  );
};

export default Navbar;