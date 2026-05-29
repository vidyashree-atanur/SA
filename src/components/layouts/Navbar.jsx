// Navbar.jsx

import React, { useState } from "react";

import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaCarSide,
} from "react-icons/fa";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    {
      name: "Home",
      path: "/",
    },

    {
      name: "Products",
      path: "/products",
    },

    {
      name: "Contact",
      path: "/contacts",
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        {/* LOGO */}

        <Link to="/">
          <div className="flex items-center gap-4 cursor-pointer group">
            {/* SIMPLE CAR LOGO */}

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center shadow-xl hover:scale-105 transition-all duration-500">
              <FaCarSide className="text-white text-3xl" />
            </div>

            {/* LOGO TEXT */}

            <div className="leading-none">
              <h1
                className="text-3xl md:text-4xl text-black tracking-[4px]"
                style={{
                  fontFamily: "'Pacifico', cursive",
                }}
              >
                SHOKON
              </h1>

              <span
                className="text-cyan-500 text-2xl md:text-3xl tracking-[8px]"
                style={{
                  fontFamily: "'Pacifico', cursive",
                }}
              >
                AUTO
              </span>
            </div>
          </div>
        </Link>

        {/* DESKTOP MENU */}

        <ul className="hidden md:flex items-center gap-10 font-bold text-lg">
          {navLinks.map((item) => (
            <Link key={item.path} to={item.path}>
              <li
                className={`relative transition-all duration-500 hover:text-cyan-500 ${
                  location.pathname === item.path
                    ? "text-cyan-500"
                    : "text-slate-700"
                }`}
              >
                {item.name}

                {location.pathname === item.path && (
                  <span className="absolute -bottom-3 left-0 w-full h-[4px] rounded-full bg-cyan-500"></span>
                )}
              </li>
            </Link>
          ))}
        </ul>

        {/* BUTTON */}

        <div className="hidden md:flex">
          <button
            onClick={() => navigate("/contacts")}
            className="flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-7 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-500 shadow-xl"
          >
            <FaPhoneAlt />

            Get Quote
          </button>
        </div>

        {/* MOBILE BUTTON */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-slate-800"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* MOBILE MENU */}

      {menuOpen && (
        <div className="md:hidden px-6 pb-6">
          <div className="bg-white rounded-3xl shadow-2xl p-6">
            <ul className="space-y-6">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                >
                  <li
                    className={`font-bold text-lg transition-all duration-300 ${
                      location.pathname === item.path
                        ? "text-cyan-500"
                        : "text-slate-700"
                    }`}
                  >
                    {item.name}
                  </li>
                </Link>
              ))}
            </ul>

            {/* MOBILE CONTACT BUTTON */}

            <button
              onClick={() => {
                navigate("/contacts");

                setMenuOpen(false);
              }}
              className="w-full flex justify-center items-center gap-3 mt-8 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-2xl font-bold"
            >
              <FaPhoneAlt />

              Get Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;