"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const teamMembers = [
  {
    id: 1,
    name: "Prasad Lembhe",
    role: "Founder & Lead 2D/3D Animator",
    image: "/assets/Prasad.png",
    instagram: "https://www.instagram.com/ctrlpd/",
    linkedin: "https://www.linkedin.com/in/thepd",
  },
  {
    id: 2,
    name: "Anuj Arke",
    role: "Developer",
    image: "/assets/Anuj.jpg",
    instagram: "https://www.instagram.com/waitforitanuj/",
    linkedin: "https://www.linkedin.com/in/anuj-arke",
    portfolio: "https://anuj-arke-portfolio.vercel.app/",
  },
  {
    id: 3,
    name: "Shekhar Autade",
    role: "Finance Manager",
    image: "/assets/Shekhar.jpg",
    instagram: "https://www.instagram.com/shekhar.says/",
    linkedin: "https://www.linkedin.com/in/shekhar-autade-96aa19262",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } },
};

export default function TeamPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white text-black pt-32 pb-20 px-8">
      <div className="max-w-6xl mx-auto w-full flex flex-col items-center">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Meet The Team</h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm font-medium">
            The creative minds behind Coldrts
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full max-w-4xl"
        >
          {teamMembers.map((member) => (
            <motion.div 
              key={member.id} 
              variants={itemVariants}
              className="flex flex-col items-center group"
            >
              <div className="relative w-full aspect-square overflow-hidden bg-gray-100 rounded-xl mb-6 shadow-md border border-gray-200 cursor-pointer">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  unoptimized={true}
                />
                
                {/* Social Links Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                  
                  {member.instagram && (
                    <a 
                      href={member.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </a>
                  )}

                  {member.linkedin && (
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </a>
                  )}

                  {member.portfolio && (
                    <a 
                      href={member.portfolio} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                    </a>
                  )}
                  
                </div>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-1">{member.name}</h3>
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest">{member.role}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
