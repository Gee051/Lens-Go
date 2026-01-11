"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { glassesData } from "@/data/glasses";
import { motion } from "framer-motion";

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedShape, setSelectedShape] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);

  const colors = Array.from(new Set(glassesData.map((g) => g.color)));
  const shapes = Array.from(new Set(glassesData.map((g) => g.shape)));

  const filteredGlasses = useMemo(() => {
    return glassesData.filter((glass) => {
      const matchesSearch =
        glass.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        glass.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        glass.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
        glass.shape.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesColor = !selectedColor || glass.color === selectedColor;
      const matchesShape = !selectedShape || glass.shape === selectedShape;

      const priceNum = parseInt(glass.price.replace(/[^0-9]/g, ""), 10);
      const matchesPrice =
        priceNum >= priceRange[0] && priceNum <= priceRange[1];

      return matchesSearch && matchesColor && matchesShape && matchesPrice;
    });
  }, [searchQuery, selectedColor, selectedShape, priceRange]);

  const suggestions = useMemo(() => {
    if (searchQuery.length < 3) return [];
    const q = searchQuery.toLowerCase();
    return glassesData
      .filter(
        (g) =>
          g.name.toLowerCase().includes(q) ||
          g.description?.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery]);

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, margin: "-120px" }}
          className="text-5xl xs:text-6xl sm:text-7xl md:text-8xl font-black tracking-wider text-center mb-10 md:mb-16"
        >
          SHOP
        </motion.h1>

        {/* SEARCH */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, margin: "-120px" }}
          className="relative max-w-2xl mx-auto mb-10 md:mb-14"
        >
          <input
            type="text"
            placeholder="Search glasses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 bg-gray-900 border border-cyan-500 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl z-50">
              {suggestions.map((glass) => (
                <button
                  key={glass.id}
                  onClick={() => setSearchQuery(glass.name)}
                  className="w-full text-left px-5 py-3 hover:bg-cyan-900/30 transition"
                >
                  <p className="font-medium">{glass.name}</p>
                  <p className="text-xs text-gray-400">
                    {glass.color} • {glass.shape}
                  </p>
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* FILTERS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: false, margin: "-120px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-12 md:mb-20"
        >
          {/* Color */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-cyan-400">Color</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedColor(null)}
                className={`px-4 py-2 rounded-full border ${
                  !selectedColor
                    ? "bg-cyan-600 border-cyan-400"
                    : "border-gray-600 hover:border-cyan-400"
                }`}
              >
                All
              </button>
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-full border ${
                    selectedColor === color
                      ? "bg-cyan-600 border-cyan-400"
                      : "border-gray-600 hover:border-cyan-400"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Shape */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-cyan-400">Shape</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedShape(null)}
                className={`px-4 py-2 rounded-full border ${
                  !selectedShape
                    ? "bg-cyan-600 border-cyan-400"
                    : "border-gray-600 hover:border-cyan-400"
                }`}
              >
                All
              </button>
              {shapes.map((shape) => (
                <button
                  key={shape}
                  onClick={() => setSelectedShape(shape)}
                  className={`px-4 py-2 rounded-full border ${
                    selectedShape === shape
                      ? "bg-cyan-600 border-cyan-400"
                      : "border-gray-600 hover:border-cyan-400"
                  }`}
                >
                  {shape}
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-cyan-400">Price Range</h3>
            <input
              type="range"
              min="0"
              max="50000"
              step="5000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
              className="w-full accent-cyan-500"
            />
            <p className="text-gray-400">
              Up to ₦{priceRange[1].toLocaleString()}
            </p>
          </div>
        </motion.div>

        {/* PRODUCTS */}
        {filteredGlasses.length === 0 ? (
          <p className="text-center text-gray-400 py-20">
            No glasses found matching your filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
            {filteredGlasses.map((glass, index) => (
              <motion.div
                key={glass.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: index * 0.05,
                }}
                viewport={{ once: false, margin: "-120px" }}
              >
                <Link href={`/shop/${glass.id}`} className="group">
                  <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-cyan-500/30 transition-all duration-500">
                    <div className="relative aspect-square bg-black/30">
                      <Image
                        src={glass.imageUrl}
                        alt={glass.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain p-6 md:p-8 group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-5 md:p-6">
                      <h3 className="text-lg font-bold mb-2">
                        {glass.name}
                      </h3>
                      <p className="text-cyan-400 font-semibold mb-3">
                        {glass.price}
                      </p>
                      <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                        {glass.description}
                      </p>
                      <div className="flex gap-2 text-xs">
                        <span className="px-3 py-1 bg-gray-800 rounded-full">
                          {glass.color}
                        </span>
                        <span className="px-3 py-1 bg-gray-800 rounded-full">
                          {glass.shape}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
