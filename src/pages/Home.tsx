import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { 
  Magnet, 
  CTAButton, 
  FadeIn, 
  AnimatedText,
  GlassCard
} from "../components/LuminaComponents";
import { 
  TrendingUp, 
  ShieldCheck, 
  Activity, 
  BarChart3, 
  Zap, 
  Cpu, 
  PieChart, 
  History, 
  ArrowUpRight,
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";

const MARKET_IMAGES = [
  "https://images.unsplash.com/photo-1611974717482-482d8a6e87f8?auto=format&fit=crop&q=80&w=800", // Institutional Chart
  "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800", // Profit Dashboard
  "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&q=80&w=800", // Candlestick Patterns
  "https://images.unsplash.com/photo-1642388691919-61690a50f90e?auto=format&fit=crop&q=80&w=800", // Crypto Profits
  "https://images.unsplash.com/photo-1611095773164-12321c3f3d0a?auto=format&fit=crop&q=80&w=800", // Trading Setup
  "https://images.unsplash.com/photo-1554672408-730436b60dde?auto=format&fit=crop&q=80&w=800", // Bullish Breakout
];

const FEATURES = [
  { id: "01", name: "AI Trading Assistant", desc: "Our proprietary neural engine identifies high-probability setups across multiple timeframes, providing precise entry and exit signals." },
  { id: "02", name: "Risk Management Engine", desc: "Advanced algorithmic capital protection that dynamically calculates position sizing based on portfolio volatility and market conditions." },
  { id: "03", name: "Smart Charting System", desc: "A next-generation visualization layer with integrated indicators, heatmaps, and order flow analysis for deep market insight." },
  { id: "04", name: "Backtesting Engine", desc: "Validate your strategies against decades of historical tick data with institutional-grade accuracy and performance metrics." },
  { id: "05", name: "Market Intelligence Feed", desc: "Real-time sentiment analysis and high-impact news filtering using NLP to gauge institutional bias before big moves." },
];

const TOOLS = [
  {
    id: "01",
    name: "AI Trade Assistant",
    category: "Intelligent Signals",
    link: "/ai-chatbot",
    desc: "Experience the power of Lumina Core, our primary AI model designed for real-time market analysis and strategy execution.",
    images: {
      col1: [
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&q=80&w=600"
      ],
      col2: "https://images.unsplash.com/photo-1644088379091-d574269d422f?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "02",
    name: "Risk Calculator",
    category: "Capital Protection",
    link: "/risk-calculator",
    desc: "Calculate precise position sizes and risk-to-reward ratios to ensure long-term survivability in volatile market regimes.",
    images: {
      col1: [
        "https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600"
      ],
      col2: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "03",
    name: "Backtesting Engine",
    category: "Strategy Validation",
    link: "/backtest",
    desc: "Run comprehensive simulations on your trading strategies. Analyze drawdown, win rate, and sharpe ratio with zero lag.",
    images: {
      col1: [
        "https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=600"
      ],
      col2: "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&q=80&w=800"
    }
  }
];

const HeroSection = () => {
  return (
    <section className="relative h-screen min-h-screen flex flex-col overflow-x-clip px-6 md:px-10">
      <nav className="flex justify-between items-center pt-6 md:pt-8 relative z-50">
        <FadeIn delay={0} y={-20} as="div" className="flex justify-between w-full max-w-6xl mx-auto backdrop-blur-md bg-white/5 border border-white/10 rounded-full px-8 py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-black text-black italic">LM</div>
            <span className="hidden sm:inline font-bold tracking-[0.2em] text-xs uppercase">Lumina</span>
          </div>
          <div className="flex gap-6 md:gap-10">
            {["Chart", "Risk", "News", "AI"].map((item) => (
              <Link 
                key={item} 
                to={`/${item.toLowerCase()}${item === 'Risk' ? '-calculator' : item === 'AI' ? '-chatbot' : ''}`} 
                className="text-xs md:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-opacity hover:opacity-70"
              >
                {item}
              </Link>
            ))}
          </div>
        </FadeIn>
      </nav>

      <div className="flex-1 flex flex-col justify-center items-center relative text-center">
        <div className="overflow-hidden w-full max-w-6xl">
          <FadeIn delay={0.15} y={40} as="h1" className="hero-heading text-[10vw] sm:text-[11vw] md:text-[12vw] lg:text-[13vw] font-black uppercase tracking-tight leading-[0.85] whitespace-nowrap mb-8">
            Trade Smarter<br/>with AI Precision
          </FadeIn>
        </div>

        <FadeIn delay={0.3} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-[0.3em] text-[clamp(0.6rem,1vw,1rem)] mb-12 max-w-xl mx-auto opacity-60">
            Professional tools for risk, strategy, and market execution
          </p>
        </FadeIn>

        <div className="flex gap-6">
          <FadeIn delay={0.4} y={20}>
            <CTAButton label="Start Trading" to="/explore" />
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <Link to="/chart" className="rounded-full px-8 py-3 border border-white/10 text-xs sm:text-sm uppercase tracking-widest flex items-center gap-2 hover:bg-white/5 transition-all">
              Analyze Trade <ArrowUpRight size={14} />
            </Link>
          </FadeIn>
        </div>

        {/* Hero Visual - Animated Chart Placeholder */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full max-w-[1200px] h-[600px] opacity-20">
          <div className="w-full h-full relative">
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
          </div>
        </div>
      </div>

      <div className="flex justify-center items-end pb-10">
        <FadeIn delay={0.6} y={0}>
          <div className="flex items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">
            <div className="flex items-center gap-2"><Globe size={12}/> Global Markets</div>
            <div className="flex items-center gap-2"><Cpu size={12}/> AI Core v2.4</div>
            <div className="flex items-center gap-2"><Zap size={12}/> Latency 1.2ms</div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const MarketFlowMarquee = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollPos = window.scrollY;
      const sectionTop = scrollPos + rect.top;
      const newOffset = (scrollPos - sectionTop + window.innerHeight) * 0.2;
      setOffset(newOffset);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const renderRow = (images: string[], align: 'left' | 'right') => {
    const doubled = [...images, ...images];
    const tx = align === 'right' ? (offset - 100) : -(offset - 100);
    
    return (
      <div className="flex gap-4 overflow-hidden whitespace-nowrap py-2">
        <motion.div 
          style={{ x: tx, willChange: 'transform' }}
          className="flex gap-4"
        >
          {doubled.map((img, i) => (
            <div key={i} className="relative group">
              <img 
                src={img} 
                alt="Market pulse" 
                className="w-[400px] h-[240px] rounded-2xl object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-black uppercase tracking-widest italic">Live Execution Feed</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    );
  };

  return (
    <section ref={sectionRef} className="bg-[#0C0C0C] py-24 flex flex-col gap-8 overflow-hidden border-y border-white/5 relative group">
      {/* Cinematic Depth */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <div className="relative z-10 flex flex-col gap-6">
        {renderRow(MARKET_IMAGES.slice(0, 3), 'right')}
        {renderRow(MARKET_IMAGES.slice(3), 'left')}
      </div>

      {/* Decorative Scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
    </section>
  );
};

const PlatformValueSection = () => {
  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-full">
        <div className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] bg-white/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[30vw] h-[30vw] bg-white/5 rounded-full blur-[100px]" />
      </div>

      <FadeIn delay={0} y={40}>
        <h2 className="hero-heading text-[clamp(2.5rem,10vw,140px)] font-black uppercase leading-none tracking-tight text-center mb-16">
          Why Lumina
        </h2>
      </FadeIn>

      <div className="flex flex-col items-center gap-20">
        <AnimatedText 
          text="Lumina is not just a tool, it's an institutional-grade ecosystem. Built for traders who demand precision, our platform combines advanced risk engines with neural-driven insights. From backtesting complex strategies to real-time execution, we provide the edge required in modern electronic markets." 
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[700px] text-[clamp(1rem,1.8vw,1.25rem)] opacity-80"
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl mx-auto">
          {[
            { icon: Cpu, label: "Neural Insights", value: "94.2%" },
            { icon: ShieldCheck, label: "Risk Guard", value: "Smart" },
            { icon: Zap, label: "Execution", value: "< 2ms" },
            { icon: History, label: "Data Quality", value: "10Y+" }
          ].map((stat, i) => (
            <FadeIn key={i} delay={0.2 + i * 0.1} className="text-center group">
              <stat.icon size={24} className="mx-auto mb-4 text-white/40 group-hover:text-white transition-colors" />
              <div className="text-xl font-bold mb-1 tracking-tighter">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/30 font-black">{stat.label}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  return (
    <section className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-24 sm:py-32 flex flex-col items-center overflow-hidden">
      <h2 className="text-[#0C0C0C] font-black uppercase text-center text-[clamp(2.5rem,10vw,140px)] leading-none mb-20 sm:mb-28">
        Features
      </h2>

      <div className="w-full max-w-5xl flex flex-col">
        {FEATURES.map((feature, i) => (
          <FadeIn key={feature.id} delay={i * 0.1}>
            <div className="flex items-center gap-6 sm:gap-10 md:gap-16 py-10 sm:py-14 border-b border-[#0C0C0C]/10 last:border-0 group">
              <span className="text-[#0C0C0C] font-black text-[clamp(2.5rem,8vw,120px)] leading-none opacity-100 group-hover:scale-105 transition-transform duration-500">
                {feature.id}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="text-[#0C0C0C] font-black uppercase text-[clamp(1.1rem,2vw,1.8rem)] leading-none tracking-tight">
                  {feature.name}
                </h3>
                <p className="text-[#0C0C0C] font-medium leading-relaxed max-w-2xl text-[clamp(0.85rem,1.5vw,1.15rem)] opacity-50">
                  {feature.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

const ToolCard = ({ tool, index, total }: { tool: any; index: number; total: number; key?: string }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (total - 1 - index) * 0.03]);

  return (
    <div ref={containerRef} className="h-[85vh] flex items-center justify-center sticky top-24 md:top-32 w-full">
      <motion.div 
        style={{ scale, top: `${index * 28}px` }}
        className="w-full max-w-[1400px] bg-[#0C0C0C] border border-white/10 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] p-6 sm:p-8 md:p-12 flex flex-col gap-8 md:gap-12 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
      >
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div className="flex items-center gap-6 md:gap-10">
            <span className="text-white font-black text-[clamp(2rem,6vw,90px)] leading-none italic opacity-20">
              {tool.id}
            </span>
            <div className="flex flex-col gap-2">
              <span className="text-emerald-400 font-black uppercase tracking-[0.3em] text-[10px]">
                {tool.category}
              </span>
              <h3 className="text-[#D7E2EA] font-black uppercase text-[clamp(1.5rem,3vw,3rem)] leading-none tracking-tighter">
                {tool.name}
              </h3>
            </div>
          </div>
          <Link to={tool.link} className="rounded-full border border-white/10 px-8 py-3 text-xs uppercase tracking-widest hover:bg-white/5 transition-all">
            Open Tool
          </Link>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-[45%_55%] gap-8 min-h-0">
          <div className="flex flex-col justify-between py-4">
            <p className="text-white/40 text-lg leading-relaxed max-w-md italic font-medium">
              "{tool.desc}"
            </p>
            <div className="grid grid-cols-2 gap-4">
              {tool.images.col1.map((img: string, i: number) => (
                <img key={i} src={img} alt="Detail" className="w-full ASPECT-[4/3] object-cover rounded-3xl grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500" />
              ))}
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-[32px] md:rounded-[48px]">
            <img 
              src={tool.images.col2} 
              alt={tool.name} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ToolsSection = () => {
  return (
    <section id="tools" className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-24 pb-32 flex flex-col items-center">
      <h2 className="hero-heading text-[clamp(2.5rem,10vw,140px)] font-black uppercase leading-none tracking-tight text-center mb-20">
        System Core
      </h2>

      <div className="w-full flex flex-col gap-0">
        {TOOLS.map((tool, i) => (
          <ToolCard key={tool.id} tool={tool} index={i} total={TOOLS.length} />
        ))}
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <main className="bg-[#0C0C0C] min-h-screen overflow-x-clip font-sans scroll-smooth">
      <HeroSection />
      <MarketFlowMarquee />
      <PlatformValueSection />
      <FeaturesSection />
      <ToolsSection />
      
      <section id="contact" className="py-32 text-center border-t border-white/5">
        <FadeIn>
          <h2 className="hero-heading text-[clamp(2rem,6vw,80px)] font-black uppercase mb-12">Ready to level up?</h2>
          <CTAButton label="Get Started Now" to="/explore" />
        </FadeIn>
      </section>
      
      <footer className="py-20 px-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 opacity-30">
        <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center font-black text-black text-xs italic">LM</div>
            <span className="font-bold tracking-[0.2em] text-[10px] uppercase">Lumina</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em]">© 2026 Lumina Quant Systems. All Rights Reserved.</div>
        <div className="flex gap-6 text-[10px] uppercase tracking-[0.2em]">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Disclaimer</a>
        </div>
      </footer>
    </main>
  );
}
