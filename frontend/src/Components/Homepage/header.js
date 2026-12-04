// src/Components/Header.js
import React from 'react';
import { Link } from 'react-router-dom';

function Header({ scrollToAbout }) {
  return (
    <header className="bg-[#F4F1EA]/90 backdrop-blur-md sticky top-0 z-10 border-b border-black/5">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between flex-wrap gap-4">
          <Link to="/" className="font-display text-3xl font-bold text-[#0B1220]">
            DEV<span className="text-orange-700">Connect</span>
          </Link>

          <div className="flex items-center gap-2 md:gap-6">
            <Link to="/" className="px-2 py-2 font-medium text-slate-700 hover:text-orange-700 transition">Home</Link>
            <Link to="/home_eventslist" className="px-2 py-2 font-medium text-slate-700 hover:text-orange-700 transition">Events</Link>
            <button onClick={scrollToAbout} className="px-2 py-2 font-medium text-slate-700 hover:text-orange-700 transition">About</button>
            <Link to="/login" className="px-2 py-2 font-semibold text-[#0B1220] hover:text-orange-700 transition">Login</Link>
            <Link
              to="/signup"
              className="rounded-full bg-orange-700 px-5 py-2.5 font-semibold text-white hover:bg-orange-800 transition"
            >
              Create account
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
