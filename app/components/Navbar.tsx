"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { GiCancel } from "react-icons/gi";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home"},
    { name: "Services", href: "#services" },
    { name: "Our Work", href: "#works" },
    { name: "Visit Us", href: "#visit" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset'}
  }, [isMenuOpen])

  return (
    <nav className="fixed top-0 left-0 w-full h-20 backdrop-blur-md z-50 shadow-sm bg-white/80 text-black py-4 px-6">
      <div className="mx-auto px-4 py-4 flex items-center">

        {/* Logo */}
        <Link href="#home">
          <div
            style={{
              backgroundImage: "url('/logo.jpeg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              width: "40px",
              height: "40px",
              marginTop: "-14px",
            }}        
          />
        </Link>


        {/* Nav Links */}
        <div className="hidden md:flex gap-8 mx-auto items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-black font-medium hover:text-gray-400 transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 ml-auto cursor-pointer text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-0"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <GiCancel size={28} /> : <GiHamburgerMenu size={28} />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <>
            <div
              onClick={() => setIsMenuOpen(false)}
              className="md:hidden fixed z-40 top-20 left-0 w-full"
            >
              <div className="bg-black/90 text-white z-50 backdrop-blur-xl border-white/40 shadow-2xl overflow-hidden" style={{ height: "100dvh", width: "100vw" }}>
                <div className="flex flex-col p-4 gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={closeMenu}
                      className="cursor-pointer py-3 px-4 rounded-xl text-lg font-medium hover:bg-white/50 transition-all duration-200"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;