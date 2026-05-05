import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Terminal", path: "/chart" },
  { name: "Risk Lab", path: "/risk-calculator" },
  { name: "Backtest", path: "/backtest" },
  { name: "Intelligence", path: "/ai-chatbot" },
  { name: "Market Feed", path: "/news" },
];

export default function Navbar() {
  const location = useLocation();

  if (location.pathname === '/') return null; // Home page has its own immersive nav

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 px-6 md:px-10 flex items-center justify-between pointer-events-none">
      {/* Left: Logo */}
      <Link to="/" className="pointer-events-auto flex items-center gap-3 group">
        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-black text-black italic shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform">
          LM
        </div>
      </Link>

      {/* Center: Nav Pill */}
      <div className="hidden lg:flex backdrop-blur-xl bg-black/40 border border-white/10 rounded-full px-2 py-2 items-center gap-1 pointer-events-auto shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={cn(
              "px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-full border border-transparent",
              location.pathname === link.path
                ? "bg-white text-black italic scale-105"
                : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            {link.name}
          </Link>
        ))}
        
        <div className="w-px h-4 bg-white/10 mx-3" />

        <Link to="/ai-chatbot">
          <div className="bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 whitespace-nowrap hover:bg-white/10 transition-all italic">
            <Cpu size={12} className="text-blue-400" />
            Lumina Core
            <ArrowUpRight size={12} />
          </div>
        </Link>
      </div>

      {/* Right: Moble Menu Trigger placeholder / CTAs */}
      <div className="flex items-center gap-4 pointer-events-auto md:hidden">
         <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
            <div className="w-4 h-0.5 bg-white mb-1"></div>
            <div className="w-4 h-0.5 bg-white"></div>
         </div>
      </div>
      
      <div className="hidden md:block w-32" />
    </nav>
  );
}
