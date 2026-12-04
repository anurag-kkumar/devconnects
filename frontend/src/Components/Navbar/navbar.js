// src/Components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center bg-[#F4F1EA] text-white p-4 shadow-md">
      <h1 className="text-3xl pl-5 font-display font-bold ">
       <span className="font-extrabold text-black">DEV</span> <span className="font-extrabold text-orange-700">Connect</span>
      </h1>
      <div className="flex space-x-4">
        <Link to="/" className="flex items-center space-x-1 hover:text-orange-700">
          <FaHome />
          <span className='text-black'>Home</span>
        </Link>
        <Link to="/" className="flex items-center space-x-1 hover:text-orange-700">
          <FaSignOutAlt />
          <span className='text-black'>Logout</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
