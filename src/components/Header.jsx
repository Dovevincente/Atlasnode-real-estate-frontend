// src/components/Header.jsx
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  // Centralized Nav Links
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/buy", label: "Buy" },
    { path: "/sell", label: "Sell" },
    { path: "/listings", label: "Listings" },
    { path: "/agents", label: "Find an Agent" },
    { path: "/mortgage", label: "Mortgage" },
    { path: "/account", label: "Account" },
    { path: "/about", label: "About" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/95 backdrop-blur-lg border-b border-amber-500/20 shadow-lg"
          : "bg-black/50 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          {/* Logo */}
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight cursor-pointer">
            Atlas<span className="text-amber-400">Node</span>
          </h1>

          {/* Desktop Nav + CTA */}
          <div className="hidden md:flex items-center gap-10">
            <nav className="flex items-center gap-8">
              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `relative text-base font-medium group transition-colors ${
                      isActive
                        ? "text-amber-400"
                        : "text-gray-200 hover:text-amber-300"
                    }`
                  }
                >
                  {item.label}
                  <span className="absolute left-0 -bottom-1.5 h-0.5 w-0 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                </NavLink>
              ))}
            </nav>

            {/* Get Valuation Button - Now Linked */}
            <Link
              to="/valuation"
              className="bg-amber-400 hover:bg-amber-300 text-black px-6 py-2.5 rounded-full font-bold transition shadow-md hover:shadow-lg"
            >
              Get Valuation
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col items-center gap-6 py-6 bg-slate-900/90 backdrop-blur-lg border-t border-white/10">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `text-xl font-medium ${
                    isActive
                      ? "text-amber-400"
                      : "text-gray-200 hover:text-amber-300"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Get Valuation Button in Mobile Menu */}
            <Link
              to="/valuation"
              onClick={closeMenu}
              className="mt-4 bg-amber-400 hover:bg-amber-300 text-black px-8 py-3 rounded-full font-bold transition shadow-md hover:shadow-lg w-3/4 max-w-xs text-center"
            >
              Get Valuation
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}