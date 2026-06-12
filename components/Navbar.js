"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Films", href: "/" },
    { name: "Team", href: "/team" },
    { name: "About", href: "/about" },
  ];

  const isHomePage = pathname === "/";

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 px-4 sm:px-8 py-4 flex items-center justify-between pointer-events-auto transition-colors duration-500",
      isHomePage ? "bg-transparent" : "bg-black/70 backdrop-blur-md border-b border-white/10 shadow-lg"
    )}>
      <Link href="/" className="z-50 hover:scale-105 transition-transform duration-300">
        <Image src="/assets/logo wo bg.png" alt="Coldrts" width={100} height={40} className="object-contain" priority={true} style={{ height: "auto" }} />
      </Link>
      <div className="flex items-center gap-4 sm:gap-8 text-sm sm:text-base font-semibold z-50">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              "relative text-white/80 hover:text-white transition-colors py-1",
              pathname === link.href ? "text-white" : ""
            )}
          >
            {link.name}
            {pathname === link.href && (
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-white rounded-full" />
            )}
          </Link>
        ))}
      </div>
    </nav>
  );
}
