"use client";

import { use } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const filmData = {
  "veer-samman": {
    name: "Veer Samman",
    youtubeId: "eMJARiBhE4k",
    description: (
      <>
        <p>
          <strong>Veer Samman</strong> is a heartfelt 2D animated short film that tells a powerful story of courage, sacrifice, and honor.
        </p>
        <p>
          This film is a profound tribute to every brave soldier who gives everything for the nation—and to the resilient families who carry their legacy forward with pride. 🇮🇳
        </p>
        <p>
          Through compelling visuals and deeply emotional storytelling, <em>Veer Samman</em> captures the true meaning of respect for our heroes. Created with passion by the team at <strong>Coldrts</strong>.
        </p>
        <p className="text-blue-600 font-semibold pt-4">
          If this story touched your heart, please don’t forget to like, share, and subscribe for more original animated stories!
        </p>
      </>
    ),
    carouselItems: [
      { src: "/assets/neha2.png", name: "Neha" },
      { src: "/assets/Mother_v2.png", name: "Mother" },
      { src: "/assets/father_v2.png", name: "Father" },
    ],
  }
};

export default function FilmPage({ params }) {
  const { id } = use(params);

  // Fallback to Veer Samman if the film ID doesn't exist
  const currentFilm = filmData[id] || filmData["veer-samman"];

  return (
    <div className="flex flex-col w-full min-h-screen bg-white text-black pt-24 pb-20">
      <div className="max-w-6xl mx-auto w-full px-8 flex flex-col items-center">
        
        {/* Header Title */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-black mb-2 tracking-tight">{currentFilm.name}</h1>
        </motion.div>

        {/* Poster & Text Section */}
        <div className="flex flex-col md:flex-row w-full gap-12 md:gap-24 items-start mb-24">
          
          {/* Embedded YouTube Video */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-shrink-0 flex flex-col items-center w-full md:w-[560px]"
          >
            <div className="relative w-full aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-2xl border border-gray-200">
              <iframe 
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${currentFilm.youtubeId}?si=o_J_e92nhqqW5UIG`}
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-xs font-bold text-gray-400 mt-4 text-center uppercase tracking-widest">
              Official Trailer
            </p>
          </motion.div>

          {/* Text Information */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-1 flex flex-col pt-4"
          >
            <div className="text-gray-600 space-y-4 text-sm md:text-base leading-relaxed text-justify mb-8">
              {currentFilm.description}
            </div>
          </motion.div>

        </div>

        {/* Carousel Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full flex flex-col items-center relative"
        >
          {/* Infinite Marquee Slider */}
          <div className="w-full overflow-hidden relative py-4">
            {/* Gradient Fades for Smooth Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            
            <motion.div 
              className="flex gap-8 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ ease: "linear", duration: 20, repeat: Infinity }}
            >
              {/* Duplicate the items 4 times to create a seamless infinite loop */}
              {[...currentFilm.carouselItems, ...currentFilm.carouselItems, ...currentFilm.carouselItems, ...currentFilm.carouselItems].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center flex-shrink-0 group cursor-default">
                  <div 
                    className="relative w-[250px] md:w-[300px] aspect-[4/5] bg-gray-50 rounded-xl overflow-hidden shadow-sm group-hover:shadow-xl transition-shadow duration-300 border border-gray-200"
                  >
                    <Image
                      src={item.src}
                      alt={item.name}
                      fill
                      className="object-contain object-bottom pt-8 group-hover:scale-105 transition-transform duration-500"
                      unoptimized={true}
                    />
                  </div>
                  <p className="text-sm font-bold text-gray-800 mt-6 uppercase tracking-widest">{item.name}</p>
                </div>
              ))}
            </motion.div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}

