"use client";

import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-400 border-t border-gray-900/50">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand / Logo */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start">
            <Link href="/" className="mb-6 inline-block">
              <Image
                src="/assets/logo.png"
                alt="Lens&Go"
                width={160}
                height={100}
                className="h-25 w-auto brightness-125"
                priority
              />
            </Link>

            <p className="text-lg font-light text-white/90 mb-3">
              See Differently
            </p>
            <p className="text-sm max-w-xs leading-relaxed opacity-80">
              Premium vision for those who see beyond the ordinary.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-white text-base font-medium mb-5 tracking-wider uppercase text-sm">
              Explore
            </h3>
            <nav className="flex flex-col space-y-3 text-sm">
              {["Home", "Shop", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `/${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group relative w-fit hover:text-cyan-400 transition-colors duration-300"
                >
                  {item}
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-cyan-500 group-hover:w-full transition-all duration-300 ease-out"></span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-white text-base font-medium mb-5 tracking-wider uppercase text-sm">
              Get in Touch
            </h3>
            <div className="space-y-3 text-sm">
              <p>
                hello@lensandgo.com
              </p>
              <p>
                +234 012 3456 789
              </p>

              {/* Social Icons */}
              <div className="flex space-x-6 mt-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:text-cyan-400 transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:text-cyan-400 transition-colors duration-300"
                  aria-label="TikTok"
                >
                  <FaTiktok />
                </a>
                <a
                  href="https://wa.me/2340123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:text-cyan-400 transition-colors duration-300"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
    {/* Newsletter */}
<div className="md:col-span-3">
  <h3 className="text-white text-base font-medium mb-5 tracking-wider uppercase text-sm">
    Stay in Vision
  </h3>
  <p className="text-sm mb-4 opacity-80">
    New drops & exclusive stories.
  </p>

  <form className="flex flex-col gap-4">
    <input
      type="email"
      placeholder="Your email"
      className="bg-transparent border border-gray-700 rounded-md px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-sm"
    />
    
    <button
      type="submit"
      className="relative px-6 py-3 rounded-md border border-cyan-600 overflow-hidden group text-sm font-medium text-cyan-400 hover:text-white transition-colors"
    >
      {/* Subtle hover background */}
      <span className="absolute inset-0 bg-cyan-900/30 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>
      
      {/* Warped text effect */}
      <span className="relative z-10 inline-block group-hover:tracking-widest group-hover:scale-105 transition-all duration-500">
        <span className="group-hover:inline-block group-hover:animate-warp">
          Subscribe
        </span>
      </span>
      
      {/* Cyan underline */}
      <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-400 ease-out"></span>
    </button>
  </form>
</div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-900/50">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-xs opacity-70">
          © {currentYear} Lens&Go. All rights reserved.
          <span className="mx-4">•</span>
          Feed Your Eyes.
        </div>
      </div>
    </footer>
  );
}