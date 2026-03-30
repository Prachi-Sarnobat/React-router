import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-600/90 to-blue-400/90 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-4">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-white tracking-wide">
          Travels
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Services", path: "/services" },
            { name: "Contact", path: "/contact" },
          ].map((item, i) => (
            <li key={i} className="group relative">
              <Link to={item.path} className="hover:text-yellow-300 transition">
                {item.name}
              </Link>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-yellow-300 transition-all group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          to="/contact"
          className="hidden md:block px-6 py-2 rounded-full bg-red-300 text-black font-semibold hover:bg-red-400 transition shadow-md"
        >
          Book Now
        </Link>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white text-black px-6 py-6 space-y-5 shadow-lg">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Services", path: "/services" },
            { name: "Contact", path: "/contact" },
          ].map((item, i) => (
            <Link
              key={i}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium hover:text-blue-600 transition"
            >
              {item.name}
            </Link>
          ))}

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block text-center px-6 py-2 rounded-full bg-red-300 font-semibold hover:bg-red-400 transition shadow-md"
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;