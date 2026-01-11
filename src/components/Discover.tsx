"use client";

import Image from "next/image";
import clsx from "clsx";
import { glassesData } from "@/data/glasses";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export default function Discover() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // KEEP THIS EXACTLY AS IT WAS
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "center center"],
  });

  const imageOpacity = useTransform(
    scrollYProgress,
    (v) => (v >= 0.5 ? 1 : 0)
  );

  return (
    <section
      ref={sectionRef}
      className={clsx(
        "relative",
        "h-screen",
        "w-full",
        "bg-gradient-to-b",
        "from-black",
        "via-zinc-900",
        "to-black"
      )}
    >
      {/* HEADER — scroll in view added */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, margin: "-120px" }}
        className="px-6 pt-20 pb-10"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Discover Our Collection
        </h2>
        <p className="mt-3 text-white/60 max-w-xl">
          Premium frames crafted for clarity, confidence, and modern style.
        </p>
      </motion.div>

      {/* TRACK */}
      <div className="relative px-6 overflow-x-auto overflow-y-hidden no-scrollbar">
        <div className="flex gap-6 pb-10 w-max">
          {glassesData.slice(0, 6).map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: index * 0.06,
              }}
              viewport={{ once: false, margin: "-120px" }}
            >
              <Link
                href={`/shop/${item.id}`}
                className="block w-[260px] sm:w-[300px] md:w-[340px] transition-transform hover:scale-105"
              >
                <div className="bg-zinc-800 rounded-2xl border border-white/10 p-5 hover:border-cyan-400/30 transition-colors">
                  {/* IMAGE SLOT — UNCHANGED LOGIC */}
                  <div className="relative h-[160px] sm:h-[180px] mb-4 overflow-hidden rounded-xl">
                    {index === 1 ? (
                      <motion.div
                        style={{ opacity: imageOpacity }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover rounded-xl"
                        />
                      </motion.div>
                    ) : (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover rounded-xl"
                      />
                    )}
                  </div>

                  <h3 className="text-white font-semibold text-lg">
                    {item.name}
                  </h3>

                  <p className="text-white/60 text-sm mt-1">
                    {item.shape} · {item.color}
                  </p>

                  <p className="text-cyan-400 font-medium mt-3">
                    {item.price}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
