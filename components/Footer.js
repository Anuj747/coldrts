import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white py-16 flex flex-col items-center justify-center border-t border-white/10 mt-auto">
      <div className="max-w-6xl w-full px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Logo and Copyright */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <Link href="/" className="hover:scale-105 transition-transform duration-300">
            <Image 
              src="/assets/logo wo bg.png" 
              alt="Coldrts Logo" 
              width={120} 
              height={48} 
              className="object-contain" 
            />
          </Link>
          <p className="text-gray-500 text-sm font-medium" suppressHydrationWarning>
            © {new Date().getFullYear()} Coldrts Animation Studio.<br/>All rights reserved.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-6">
          <a 
            href="https://www.instagram.com/coldrts" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 text-gray-300 hover:text-white"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            <span className="sr-only">Instagram</span>
          </a>
          <a 
            href="https://www.linkedin.com/company/coldrts/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 text-gray-300 hover:text-white"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            <span className="sr-only">LinkedIn</span>
          </a>
          <a 
            href="mailto:coldrts@gmail.com" 
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 text-gray-300 hover:text-white"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            <span className="sr-only">Email</span>
          </a>
        </div>

      </div>
    </footer>
  );
}
