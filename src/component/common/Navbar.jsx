import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const isAuthenticated = ApiService.isAuthenticated();
  const isAdmin = ApiService.isAdmin();
  const isUser = ApiService.isUser();

  const navigate = useNavigate();

  const handleLogout = () => {
    const isLogout = window.confirm(
      "Are you sure you want to logout this user?"
    );
    if (isLogout) {
      ApiService.logout();
      navigate("/home");
      setIsOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinkClass =
    "block px-3 py-2 rounded hover:text-blue-500 transition";

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">

      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Logo */}
        <NavLink
          to="/home"
          className="text-xl font-bold text-blue-600"
        >
          🏨 Luxury Crown
        </NavLink>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6 text-gray-700 font-medium">

          <li>
            <NavLink to="/home" className={navLinkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/rooms" className={navLinkClass}>
              Rooms
            </NavLink>
          </li>

          <li>
            <NavLink to="/find-booking" className={navLinkClass}>
              Search Booking
            </NavLink>
          </li>

          {isUser && (
            <li>
              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
            </li>
          )}

          {isAdmin && (
            <li>
              <NavLink to="/admin" className={navLinkClass}>
                Admin
              </NavLink>
            </li>
          )}

          {!isAuthenticated && (
            <li>
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
            </li>
          )}

          {!isAuthenticated && (
            <li>
              <NavLink to="/register" className={navLinkClass}>
                Register
              </NavLink>
            </li>
          )}

          {isAuthenticated && (
            <li>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </li>
          )}
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={toggleMenu}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-6 pb-4 space-y-3">

          <NavLink to="/home" onClick={() => setIsOpen(false)} className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/rooms" onClick={() => setIsOpen(false)} className={navLinkClass}>
            Rooms
          </NavLink>

          <NavLink to="/find-booking" onClick={() => setIsOpen(false)} className={navLinkClass}>
            Search Booking
          </NavLink>

          {isUser && (
            <NavLink to="/profile" onClick={() => setIsOpen(false)} className={navLinkClass}>
              Profile
            </NavLink>
          )}

          {isAdmin && (
            <NavLink to="/admin" onClick={() => setIsOpen(false)} className={navLinkClass}>
              Admin
            </NavLink>
          )}

          {!isAuthenticated && (
            <NavLink to="/login" onClick={() => setIsOpen(false)} className={navLinkClass}>
              Login
            </NavLink>
          )}

          {!isAuthenticated && (
            <NavLink to="/register" onClick={() => setIsOpen(false)} className={navLinkClass}>
              Register
            </NavLink>
          )}

          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white py-2 rounded-lg"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;