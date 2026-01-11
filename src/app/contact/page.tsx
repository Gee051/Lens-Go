// app/contact/page.tsx (Clean, elegant, fully responsive – no image, centered text, smaller icons)

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Contact() {
  // Replace with your actual links
  const whatsappLink = "https://wa.me/1234567890";
  const instagramLink = "https://instagram.com/lensandgo";
  const tiktokLink = "https://tiktok.com/@lensandgo";

  return (
    <section className="min-h-screen bg-black text-white py-23 px-6 md:px-12 lg:px-20 ">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-16 md:mb-24"
        >
          <h1 className="text-5xl xs:text-6xl sm:text-7xl md:text-8xl font-black tracking-wider mb-6">
            CONTACT US
          </h1>
          <p className="text-base xs:text-lg sm:text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Get in touch and let us help you see the world differently.
          </p>
        </motion.div>

        {/* Who We Are Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-20 md:mb-28"
        >
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black tracking-wider text-cyan-400 mb-8 md:mb-12">
            WHO WE ARE
          </h2>
          <div className="space-y-5 md:space-y-7 text-sm xs:text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto px-4">
            <p>
              Lens&GO is your premium eyewear destination that delivers{" "}
              <span className="text-cyan-400 font-semibold">exactly</span> what you want {" "}
              <span className="text-cyan-400 font-semibold">in real time</span>.
            </p>
            <p>
              From bold frames to custom lenses and prescription fulfillment straight from your doctor,
              we make getting the perfect glasses fast, easy, and stylish.
            </p>
            <p>
              Whether you need trendy sunglasses, professional frames, or specialized prescription eyewear —
              we’ve got you covered. Your vision, your style, your way.
            </p>
            <p className="text-cyan-300 font-semibold text-lg xs:text-xl sm:text-2xl pt-4">
              See differently. Choose Lens&GO.
            </p>
          </div>
        </motion.div>

        {/* Contact Channels */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black tracking-wider text-cyan-400 mb-12 md:mb-16">
            REACH OUT ANYTIME
          </h2>

          {/* Responsive Grid for Icons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 md:gap-16 max-w-4xl mx-auto">
            {/* WhatsApp */}
            <Link
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 transition-transform hover:scale-105"
            >
              <div className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-green-600 rounded-full flex items-center justify-center shadow-xl group-hover:shadow-green-500/50 transition-shadow">
                <FaWhatsapp className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-white" />
              </div>
              <span className="text-base xs:text-lg sm:text-xl md:text-2xl font-medium text-gray-300">
                WhatsApp
              </span>
            </Link>

            {/* Instagram */}
            <Link
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 transition-transform hover:scale-105"
            >
              <div className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 rounded-full flex items-center justify-center shadow-xl group-hover:shadow-pink-500/50 transition-shadow">
                <FaInstagram className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-white" />
              </div>
              <span className="text-base xs:text-lg sm:text-xl md:text-2xl font-medium text-gray-300">
                Instagram
              </span>
            </Link>

            {/* TikTok */}
            <Link
              href={tiktokLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 transition-transform hover:scale-105"
            >
              <div className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-black border-4 border-cyan-400 rounded-full flex items-center justify-center shadow-xl group-hover:shadow-cyan-500/50 transition-shadow">
                <FaTiktok className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-white" />
              </div>
              <span className="text-base xs:text-lg sm:text-xl md:text-2xl font-medium text-gray-300">
                TikTok
              </span>
            </Link>
          </div>

          <p className="mt-12 md:mt-16 text-sm xs:text-base sm:text-lg md:text-xl text-gray-500">
            We respond fast usually within minutes on WhatsApp!
          </p>
        </motion.div>
      </div>
    </section>
  );
}