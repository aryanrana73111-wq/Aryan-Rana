import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Monitor,
  Palette,
  Zap,
  Flower,
  ArrowUpRight,
  TrendingUp,
  BarChart3,
  DollarSign
} from "lucide-react";

const SnowFlowerBackground = () => {
  const particles = Array.from({ length: 40 });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {particles.map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              top: "-5%",
              left: `${Math.random() * 100}%`,
              opacity: 0,
              scale: Math.random() * 0.5 + 0.3,
              rotate: 0
            }}
            animate={{ 
              top: "105%",
              left: `${(Math.random() * 20 - 10) + (i / 40) * 100}%`,
              opacity: [0, 0.3, 0.3, 0],
              rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
              transition: {
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                delay: Math.random() * 15,
                ease: "linear"
              }
            }}
            className="absolute text-white/10 blur-[1px]"
          >
            <Flower size={Math.random() * 16 + 8} strokeWidth={1} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const FeatureCard = ({ title, description, icon: Icon, gradient, delay }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      className="relative flex flex-col justify-start items-start w-full max-w-[260px] md:max-w-[300px] group mx-auto"
    >
      {/* Glow Background */}
      <div 
        className="absolute inset-0 w-full h-[260px] md:h-[300px] opacity-60 rounded-[40px] pointer-events-none"
        style={{ 
          background: gradient, 
          filter: "blur(45px)" 
        }}
      />
      
      {/* Foreground Card */}
      <div 
        className="relative self-stretch h-[260px] md:h-[300px] rounded-[40px] z-10 overflow-hidden border-[8px] border-transparent"
        style={{
          background: `linear-gradient(#1A1A1C, #1A1A1C) padding-box, ${gradient} border-box`
        }}
      >
        <div className="w-full h-full p-7 flex flex-col justify-between">
          <div className="text-white/90">
            <Icon size={32} strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="text-white font-medium text-xl mb-3 tracking-tight">{title}</h3>
            <p className="text-gray-400 text-[14px] leading-[1.6] font-normal selection:bg-white/20">
              {description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Explore() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white pt-32 pb-20 px-6 relative overflow-hidden font-sans">
      <SnowFlowerBackground />
      
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse animate-delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-black tracking-widest uppercase text-white/60 mb-6"
          >
            <Zap size={12} className="text-yellow-400" />
            Ecosystem Core
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black italic tracking-tighter mb-6"
          >
            Terminal <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Nexus</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-xl mx-auto"
          >
            Access the full suite of Lumina analytical protocols. Each module is engineered for institutional precision.
          </motion.p>
        </div>

        {/* Profit Visualization Section */}
        <div className="mb-24 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative h-[400px] rounded-[32px] overflow-hidden border border-white/5 group"
          >
            <img 
              src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1200" 
              alt="Trading Profit" 
              className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-black/40 p-10 flex flex-col justify-end">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-400 text-xs font-black uppercase tracking-widest">Real-time Performance</span>
              </div>
              <h3 className="text-3xl font-black italic tracking-tighter mb-2 underline decoration-emerald-500/50 underline-offset-8 decoration-4">Institutional Gains</h3>
              <p className="text-white/50 text-sm max-w-xs">Visualizing multi-asset portfolio growth across global execution venues.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative h-[400px] rounded-[32px] overflow-hidden border border-white/5 group"
          >
            <img 
              src="https://images.unsplash.com/photo-1642388691919-61690a50f90e?auto=format&fit=crop&q=80&w=1200" 
              alt="Trading Terminal" 
              className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-black/40 p-10 flex flex-col justify-end text-right items-end">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-blue-400 text-xs font-black uppercase tracking-widest">Quantum Engine Pulse</span>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              </div>
              <h3 className="text-3xl font-black italic tracking-tighter mb-2 underline decoration-blue-500/50 underline-offset-8 decoration-4">Strategy Execution</h3>
              <p className="text-white/50 text-sm max-w-xs">High-frequency algorithmic paths captured during peak market volatility.</p>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards Grid (Targeted Area) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-3 lg:gap-3 w-full max-w-[936px] mx-auto">
          <FeatureCard 
            title="Hardware"
            icon={Monitor}
            delay={0.1}
            description="My entire desktop setup is built for power. It is silent, durable, and holds my focus."
            gradient="linear-gradient(137deg, #FF3D77 0%, #FFB1CE 45%, #FF9D3C 100%)"
          />
          <FeatureCard 
            title="Studio"
            icon={Palette}
            delay={0.2}
            description="Studio is where I define every single pixel. It is the hub for each canvas I deliver."
            gradient="linear-gradient(137deg, #FFFFFF 0%, #7DD3FC 45%, #06B6D4 100%)"
          />
          <FeatureCard 
            title="Motion"
            icon={Zap}
            delay={0.3}
            description="I use Motion to build lively prototypes, bridging the gap between views and code."
            gradient="linear-gradient(137deg, #4361EE 0%, #E0AEFF 45%, #F72585 100%)"
          />
        </div>

        {/* Call to action or return */}
        <div className="mt-32 text-center">
          <Link 
            to="/" 
            className="group inline-flex items-center gap-3 text-white/40 hover:text-white transition-colors"
          >
            <span className="text-xs font-black uppercase tracking-[0.3em]">Return to Core</span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowUpRight size={16} />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
