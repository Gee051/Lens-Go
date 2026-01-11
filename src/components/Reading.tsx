"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Reading() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 items-center gap-16">

        {/* LEFT: Glasses */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: false, margin: "-120px" }}
          className="relative w-full h-[420px] md:h-[520px] flex items-center justify-center"
        >
          <div className="relative w-full max-w-[520px]">

            {/* Glasses frame */}
            <Image
              src="/assets/glass.png"
              alt="Glasses frame"
              width={900}
              height={300}
              className="w-full object-contain relative z-10"
            />

            {/* LEFT LENS */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
              viewport={{ once: false }}
              className="absolute left-[18%] top-[35%] w-[26%] h-[38%] rounded-full overflow-hidden bg-white/5 border border-white/10"
            >
              <Image
                src="/assets/reading2.jpg"
                alt=""
                fill
                className="object-cover contrast-110 brightness-110"
              />
            </motion.div>

            {/* RIGHT LENS */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6, ease: "easeOut" }}
              viewport={{ once: false }}
              className="absolute right-[18%] top-[35%] w-[26%] h-[38%] rounded-full overflow-hidden bg-white/5 border border-white/10"
            >
              <Image
                src="/assets/see1.jpg"
                alt=""
                fill
                className="object-cover contrast-110 brightness-110"
              />
            </motion.div>

          </div>
        </motion.div>

        {/* RIGHT: Text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: "easeOut" }}
          viewport={{ once: false, margin: "-120px" }}
          className="max-w-md"
        >
          <p className="text-lg uppercase tracking-widest text-zinc-400 mb-4">
            Through the lens
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold text-white leading-tight mb-6">
            See the world
            <br />
            the way it’s meant to be.
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed">
            Precision lenses don’t shout, they subtly enhance what’s already
            there. Clearer focus, reduced strain, and comfort that feels natural.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
