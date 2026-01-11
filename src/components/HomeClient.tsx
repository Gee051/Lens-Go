"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/Hero.client";
import Discover from "@/components/Discover";
import Reading from "@/components/Reading";

const GlassesMotion = dynamic(
  () => import("@/components/GlassesMotion.client"),
  { ssr: false }
);

export default function HomeClient() {
  return (
    <main className="relative bg-black">
      <Hero />
      <Discover />
      <Reading />
      <GlassesMotion />
    </main>
  );
}
