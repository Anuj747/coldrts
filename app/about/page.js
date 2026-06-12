"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white text-black pt-32 pb-20 px-8">
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-16 mt-8">
        
        {/* Text Section */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            About <span className="text-blue-600">Coldrts</span>
          </h1>
          <div className="text-gray-600 space-y-6 text-lg md:text-xl leading-relaxed text-justify">
            <p>
              <strong>Coldrts</strong> is an independent animation studio focused on original storytelling, stylized worlds, cinematic visual experiences. Built from a passion for animation and filmmaking, the studio creates emotionally driven stories that blend atmosphere, character, and imagination.
            </p>
            <p>
              We believe animation is not just about movement it&apos;s about making people feel something. Every frame is designed with intention, from visual mood and world-building to subtle storytelling details.
            </p>
            <p>
              Coldrts explores original animated films, character-driven narratives, and experimental visual storytelling inspired by emotion, nostalgia, humor, and human connection.
            </p>
            <p>
              The goal is simple: create stories and worlds people remember.
            </p>
            <p className="text-blue-600 font-bold italic pt-4">
              Where Feelings Become Frames.
            </p>
          </div>
        </motion.div>

        {/* Image Section */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 relative w-full aspect-square max-w-[500px]"
        >
          <Image 
            src="/assets/Pd's mascot.png" 
            alt="Coldrts Mascot" 
            fill 
            className="object-contain drop-shadow-2xl" 
            unoptimized={true}
          />
        </motion.div>

      </div>
    </div>
  );
}
