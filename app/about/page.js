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
              <strong>Coldrts Animation Studio</strong> is a passionate collective of storytellers, artists, and technical innovators dedicated to bringing extraordinary visions to life. We specialize in high-quality 2D and 3D animation, crafting immersive worlds and unforgettable characters.
            </p>
            <p>
              Born from a simple dream to push the boundaries of digital art, our studio has grown into a creative powerhouse. Whether we are crafting heartfelt short films like <em>Veer Samman</em> or developing the next generation of animated experiences, our philosophy remains the same: every frame must tell a story.
            </p>
            <p>
              We pride ourselves on our meticulous attention to detail, our collaborative spirit, and our unwavering commitment to producing cinematic quality content that resonates with audiences worldwide.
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
