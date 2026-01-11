"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import clsx from "clsx";
import Discover from "@/components/Discover";

export default function Hero() {
  return (
    <div className={clsx("relative", "w-full", "bg-black")}>
      {/* ================= BANNER SECTION ================= */}
      <section
        className={clsx(
          "relative",
          "h-screen",
          "w-full",
          "overflow-hidden",
          "bg-black"
        )}
      >
        {/* BACKGROUND */}
        <div className={clsx("absolute", "inset-0", "z-0", "pointer-events-")}>
          <Image
            src="/assets/bubble6.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            className={clsx("object-cover", "opacity-70", "mix-blend-screen", "pb-3")}
          />
        </div>

        {/* CONTENT */}
        <div
          className={clsx(
            "relative",
            "z-10",
            "h-full",
            "flex",
            "flex-col",
            "items-center",
            "justify-center",
            "px-6",
            "text-center"
          )}
        >
          {/* HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className={clsx(
              "font-black",
              "text-white",
              "tracking-wider",
              "leading-[0.95]",
              "text-[2.6rem]",
              "sm:text-[4rem]",
              "md:text-[5.6rem]",
              "lg:text-[7.6rem]",
              "xl:text-[8.6rem]"
            )}
          >
            <span className={clsx("relative", "inline-block")}>
              SEE DIFFERENTLY

              {/* BIG GLASSES */}
              <motion.span
                initial={{ opacity: 0, y: -120, scale: 1.05 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.2, duration: 1.1, ease: "easeOut" }}
                className={clsx(
                  "absolute",
                  "left-1/2",
                  "top-0",
                  "-translate-x-1/2",
                  "-translate-y-[60%]",
                  "pointer-events-none",
                  "z-20"
                )}
              >
              </motion.span>
            </span>
          </motion.h1>

          {/* BRAND */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className={clsx(
              "mt-6",
              "text-lg",
              "sm:text-2xl",
              "bg-gradient-to-r",
              "from-cyan-400",
              "to-white",
              "bg-clip-text",
              "text-transparent",
              "font-light",
              "tracking-[0.35em]"
            )}
          >
            LENS&GO
          </motion.p>
        </div>
      </section>

    </div>
  );
}
