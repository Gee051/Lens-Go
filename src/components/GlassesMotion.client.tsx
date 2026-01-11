"use client";

import Image from "next/image";
import clsx from "clsx";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
} from "framer-motion";
import { useState } from "react";

export default function GlassesMotion() {
  const { scrollY } = useScroll();

  /**
   * Decide intro eligibility ONCE, safely
   * Lazy initializer runs only on first render (client-only)
   */
  const [introAllowed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.scrollY < 700; // banner threshold
  });

  const [introDone, setIntroDone] = useState(false);

  /**
   * Scroll progress
   */
  const progress = useTransform(scrollY, [150, 900], [0, 1]);

  const xScroll = useTransform(progress, [0, 1], [0, -320]);
  const yScroll = useTransform(progress, [0, 1], [0, 420]);
  const scaleScroll = useTransform(progress, [0, 1], [1, 0.45]);
  const opacityScroll = useTransform(
    progress,
    [0, 0.35, 0.35, 1],
    [1, 1, 0, 0]
  );

  /**
   * Intro motion values
   */
  const xIntro = useMotionValue(0);
  const yIntro = useMotionValue(-220);
  const scaleIntro = useMotionValue(1.08);
  const opacityIntro = useMotionValue(1);

  /**
   * Switch logic — fully render-safe
   */
  const useScrollMotion = introDone || !introAllowed;

  const x = useScrollMotion ? xScroll : xIntro;
  const y = useScrollMotion ? yScroll : yIntro;
  const scale = useScrollMotion ? scaleScroll : scaleIntro;
  const opacity = useScrollMotion
    ? opacityScroll
    : opacityIntro;

  return (
    <motion.div
      initial={
        introAllowed
          ? { y: -220, opacity: 0, scale: 1.08 }
          : false
      }
      animate={
        introAllowed
          ? { y: 0, opacity: 1, scale: 1 }
          : false
      }
      transition={{ duration: 1.2, ease: "easeOut" }}
      onAnimationComplete={() => setIntroDone(true)}
      style={{ x, y, scale, opacity }}
      className={clsx(
        "pointer-events-none",
        "fixed",
        "left-1/2",
        "top-[38vh]",
        "-translate-x-1/2",
        "z-[60]"
      )}
    >
      <div className="relative w-[92vw] max-w-[1100px] aspect-[3/1]">
        <Image
          src="/assets/glass.png"
          alt="Hero glasses"
          fill
          priority
          className="object-contain drop-shadow-2xl"
        />
      </div>
    </motion.div>
  );
}
