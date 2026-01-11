"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const NAVBAR_HEIGHT = "4rem"; // 64px

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll(); // set initial state on refresh
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        style={{ height: NAVBAR_HEIGHT }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"}
        `}
      >
        {/* MAIN BAR */}
        <div className="h-full flex items-center justify-between px-4 md:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/logo.png"
              alt="Lens&Go"
              width={80}
              height={40}
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 text-md">
            <Link
              href="/"
              className="font-bold hover:text-cyan-400 hover:underline transition"
            >
              HOME
            </Link>
            <Link
              href="/shop"
              className="font-bold hover:text-cyan-400 hover:underline transition"
            >
              SHOP
            </Link>
            <Link
              href="/contact"
              className="font-bold hover:text-cyan-400 hover:underline transition"
            >
              WHO WE ARE
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col space-y-1.5"
          >
            <span
              className={`h-0.5 w-6 bg-white transition ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`
            md:hidden overflow-hidden transition-all duration-300
            ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="flex flex-col space-y-6 px-6 pb-6 pt-4 bg-black/90 backdrop-blur-md">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="font-bold text-lg hover:text-cyan-400 transition"
            >
              HOME
            </Link>
            <Link
              href="/shop"
              onClick={() => setMenuOpen(false)}
              className="font-bold text-lg hover:text-cyan-400 transition"
            >
              SHOP
            </Link>
            <Link
              href="/who-we-are"
              onClick={() => setMenuOpen(false)}
              className="font-bold text-lg hover:text-cyan-400 transition"
            >
              WHO WE ARE
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
