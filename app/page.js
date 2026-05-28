"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const films = [
  {
    id: "veer-samman",
    name: "Veer Samman",
    info: "OUT NOW",
    mainCharacter: "NEHA",
    characterImg: "/assets/neha.png",
    color: "bg-blue-600",
  },
  {
    id: "tatya",
    name: "Modh",
    info: "IN DEVELOPMENT - COMING SOON",
    mainCharacter: "TATYA",
    characterImg: "/assets/Tatya.png",
    color: "bg-[#0b1021]",
  },
];

export default function Home() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="flex flex-col w-full min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] sm:h-screen overflow-hidden flex items-center justify-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            src="https://res.cloudinary.com/dd2wskgxu/video/upload/f_auto,q_auto/v1779113812/hero_bg_wk8lgw.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain sm:object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <p className="text-xs uppercase tracking-widest text-white/50 mb-2 font-bold select-none">
              Scroll to explore
            </p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
            >
              <motion.div className="w-1.5 h-1.5 bg-white rounded-full" />
            </motion.div>
          </motion.div>
        </div>

        {/* High-Performance Blur Overlay for Hero */}
        <motion.div
          className="absolute inset-0 bg-black/40 backdrop-blur-md z-20 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: hoveredIndex !== null ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ willChange: "opacity" }}
        />
      </section>

      {/* Welcome Section */}
      <section className="relative w-full min-h-[60vh] bg-gradient-to-b from-black via-[#0a1128] to-[#0f172a] flex flex-col items-center justify-center py-24 px-8 overflow-hidden border-t border-white/5">

        {/* High-Performance Blur Overlay for Welcome */}
        <motion.div
          className="absolute inset-0 bg-black/40 backdrop-blur-md z-30 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: hoveredIndex !== null ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ willChange: "opacity" }}
        />

        <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-center gap-12 relative z-10">

          {/* Golu (Left Mascot) */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="relative flex flex-col items-center w-full md:w-1/3 pt-16 md:pt-0"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative flex flex-col items-center w-full"
            >
              {/* Speech Bubble */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute -top-16 md:-top-20 bg-white text-black px-6 py-3 rounded-2xl rounded-bl-none shadow-2xl font-bold text-lg text-center"
              >
                Hello, I&apos;m Golu!
              </motion.div>
              <Image
                src="/assets/Pd's mascot.png"
                alt="Golu - Kid Mascot"
                width={350}
                height={500}
                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                unoptimized={true}
              />
            </motion.div>
          </motion.div>

          {/* Center Welcome Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-col items-center text-center w-full md:w-1/3 z-20"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight drop-shadow-lg leading-tight">
              Welcome to<br />
              <motion.span 
                animate={{ color: ["#60a5fa", "#3b82f6", "#60a5fa"] }}
                transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
                className="text-blue-400"
              >
                Coldrts
              </motion.span> Animation Studio!
            </h2>
            <p className="text-lg text-blue-100/90 font-medium max-w-md leading-relaxed">
              We bring imagination to life. Meet the team, watch our films, and join us on our journey!
            </p>
          </motion.div>

          {/* Bablu Kaka (Right Mascot) */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
            className="relative flex flex-col items-center w-full md:w-1/3 pt-16 md:pt-0"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.3 }}
              className="relative flex flex-col items-center w-full"
            >
              {/* Speech Bubble */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring" }}
                className="absolute -top-16 md:-top-20 bg-white text-black px-6 py-3 rounded-2xl rounded-br-none shadow-2xl font-bold text-lg text-center"
              >
                And I&apos;m Bablu Kaka!
              </motion.div>
              <Image
                src="/assets/Coldrts_mascot_v2.png"
                alt="Bablu Kaka - Old Man Mascot"
                width={400}
                height={600}
                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                unoptimized={true}
              />
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Film Bands Section */}
      <section className="flex flex-col w-full bg-black relative" onMouseLeave={() => setHoveredIndex(null)}>
        {films.map((film, index) => {
          const isHovered = hoveredIndex === index;
          const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index;

          return (
            <Link href={film.id === "tatya" ? "#" : `/film/${film.id}`} key={film.id} className={film.id === "tatya" ? "cursor-default" : "cursor-pointer"}>
              <motion.div
                onMouseEnter={() => setHoveredIndex(index)}
                className={cn(
                  "relative w-full h-[300px] md:h-[400px] flex items-center justify-between px-8 md:px-24 transition-all duration-500 overflow-visible",
                  film.color
                )}
                animate={{
                  filter: isOtherHovered ? "blur(8px) brightness(0.6)" : "blur(0px) brightness(1)",
                  scale: isOtherHovered ? 0.98 : 1,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{ zIndex: isHovered ? 40 : 10, willChange: "transform, filter" }}
              >
                {/* Left Content */}
                <div className="flex flex-col z-20 text-white max-w-[50%]">
                  <motion.h2
                    className="text-4xl md:text-7xl font-bold tracking-tight mb-2"
                    animate={{ x: isHovered ? 20 : 0 }}
                  >
                    {film.name}
                  </motion.h2>
                  <motion.p
                    className="text-sm md:text-lg opacity-80 uppercase tracking-widest font-semibold"
                    animate={{ x: isHovered ? 20 : 0 }}
                    transition={{ delay: 0.05 }}
                  >
                    {film.info}
                  </motion.p>
                </div>

                {/* Right Content / Character */}
                <div className="absolute right-0 bottom-0 h-full w-[50%] md:w-[40%] flex justify-end items-end pointer-events-none">
                  {/* Character Image */}
                  <motion.div
                    className="relative origin-bottom"
                    animate={{
                      scale: isHovered ? 1.15 : 1,
                      y: isHovered ? -10 : 0,
                      x: isHovered ? -20 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    style={{ willChange: "transform" }}
                  >
                    <Image
                      src={film.characterImg}
                      alt={film.name}
                      width={500}
                      height={500}
                      className="object-contain w-auto h-[300px] md:h-[450px] drop-shadow-2xl"
                      unoptimized={true}
                    />
                  </motion.div>

                  {/* Additional Text Near Character */}
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 text-right hidden md:flex flex-col items-end opacity-70">
                    <p className="text-xs font-bold uppercase w-32 leading-tight">
                      {film.mainCharacter}
                    </p>
                  </div>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
