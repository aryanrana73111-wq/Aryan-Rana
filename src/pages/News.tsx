import { useState } from "react";
import { 
  Search, 
  Newspaper, 
  TrendingUp, 
  Filter, 
  Clock, 
  Share2, 
  ArrowUpRight,
  ExternalLink,
  Flame,
  Globe,
  Zap
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

const newsCategories = ["All News", "Stocks", "Crypto", "Forex", "Macro"];

const mockNews = [
  {
    id: 1,
    category: "Macro",
    impact: "High",
    headline: "Fed Signals Potential Rate Cut in Upcoming June Meeting Amidst Cooling Inflation",
    source: "Lumina Insight",
    time: "12m ago",
    content: "Jerome Powell's latest commentary suggests a shift in stance as consumer price index data shows stabilization...",
    image: "https://images.unsplash.com/photo-1611974717483-5813083167a6?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 2,
    category: "Forex",
    impact: "Medium",
    headline: "EUR/USD Approaches Key Resistance at 1.0950 as ECB Retains Hawkish Bias",
    source: "Financial Times",
    time: "45m ago",
    content: "European central bank officials remain committed to the 2% target, keeping the Euro resilient against a softening Dollar...",
    image: "https://images.unsplash.com/photo-1611974717483-5813083167a6?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "Crypto",
    impact: "High",
    headline: "Spot Bitcoin ETF Inflows Surpass $1.2B in Single Day, Setting New Record",
    source: "CoinDesk",
    time: "1h ago",
    content: "Institutional appetite for digital assets continues to surge as major asset managers increase their holdings...",
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=2669&auto=format&fit=crop"
  },
  {
    id: 4,
    category: "Stocks",
    impact: "Medium",
    headline: "NVIDIA Q1 Revenue Forecast Beats Estimates, Driving AI Tech Rally",
    source: "Reuters",
    time: "2h ago",
    content: "Semiconductor giant sees continued growth in data center demand as AI infrastructure spending accelerates global adoption...",
    image: "https://images.unsplash.com/photo-1611974717483-5813083167a6?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 5,
    category: "Macro",
    impact: "Low",
    headline: "Japan's Retail Sales Grow Faster Than Expected, Easing Recession Fears",
    source: "Nikkei Asia",
    time: "3h ago",
    content: "Consumer spending remains a bright spot for the Japanese economy despite structural headwinds and aging demographics...",
    image: "https://images.unsplash.com/photo-1611974717483-5813083167a6?q=80&w=2670&auto=format&fit=crop"
  }
];

export default function News() {
  const [activeCategory, setActiveCategory] = useState("All News");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNews = mockNews.filter(n => 
    (activeCategory === "All News" || n.category === activeCategory) &&
    (n.headline.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white/40 uppercase tracking-[0.2em] text-xs font-bold">
              <Zap size={14} className="text-white" />
              Live Market Intelligence
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold">The <span className="text-white/40">Feed</span></h1>
            <p className="text-white/50 max-w-xl">Real-time financial narratives filtered through our proprietary impact engine.</p>
          </div>
          
          <div className="w-full md:w-96 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <Input 
              placeholder="Search intelligence..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border-white/10 h-14 pl-12 rounded-2xl focus-visible:ring-white/20 placeholder:text-white/20"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          {newsCategories.map((cat) => (
            <Button
              key={cat}
              variant="ghost"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-6 h-10 text-sm font-medium transition-all",
                activeCategory === cat 
                  ? "bg-white text-black hover:bg-neutral-200" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              {cat}
            </Button>
          ))}
          <Separator orientation="vertical" className="h-6 mx-2 bg-white/10" />
          <Button variant="ghost" size="icon" className="rounded-full text-white/40 hover:text-white">
            <Filter size={18} />
          </Button>
        </div>

        {/* News Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12">
          
          {/* Main Feed */}
          <div className="space-y-12">
            {filteredNews.map((article, idx) => (
              <motion.article 
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 cursor-pointer"
              >
                {/* Image Placeholder */}
                <div className="h-40 md:h-auto rounded-3xl overflow-hidden glass-morphism border-white/5 relative">
                  {article.image ? (
                    <img src={article.image} alt="" className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/10">
                      <Newspaper size={48} />
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <Badge className={cn(
                      "rounded-lg font-bold uppercase tracking-widest text-[10px]",
                      article.impact === "High" ? "bg-rose-500 text-white" : "bg-white/10 text-white border-white/10"
                    )}>
                      {article.impact} Impact
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-white/40">
                    <span className="text-white/60">{article.source}</span>
                    <Separator orientation="vertical" className="h-3 bg-white/10" />
                    <span>{article.time}</span>
                    <Separator orientation="vertical" className="h-3 bg-white/10" />
                    <span className="text-blue-400">{article.category}</span>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-heading font-bold leading-tight group-hover:text-neutral-300 transition-colors">
                    {article.headline}
                  </h2>
                  
                  <p className="text-white/40 leading-relaxed max-w-2xl line-clamp-2">
                    {article.content}
                  </p>

                  <div className="flex items-center gap-6 pt-2">
                    <button className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors">
                      Full Report <ArrowUpRight size={14} />
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors">
                      <Share2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Side Panel: Impact Calendar */}
          <div className="space-y-8">
            <div className="p-8 rounded-3xl glass-morphism">
              <div className="flex items-center gap-2 mb-8">
                <Flame size={20} className="text-orange-400" />
                <h3 className="font-heading font-bold text-xl uppercase tracking-tighter">High Impact Pulse</h3>
              </div>

              <div className="space-y-6">
                {[
                  { event: "FOMC Minutes", time: "Tonight, 18:00", asset: "Dollar Index", alert: true },
                  { event: "CPI Data (USA)", time: "Tomorrow, 13:30", asset: "Global Markets", alert: true },
                  { event: "BOE Interest Rate Decision", time: "Thurs, 12:00", asset: "GBP Pairs", alert: false },
                  { event: "Non-Farm Payrolls", time: "Fri, 13:30", asset: "Job Market", alert: true },
                ].map((ev, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-bold text-sm group-hover:text-white transition-colors">{ev.event}</div>
                      {ev.alert && <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />}
                    </div>
                    <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-white/30">
                      <span>{ev.time}</span>
                      <span className="text-white/10 group-hover:text-white/40">{ev.asset}</span>
                    </div>
                    {i < 3 && <Separator className="mt-6 bg-white/5" />}
                  </div>
                ))}
              </div>

              <Button className="w-full mt-8 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl h-12 text-xs font-bold uppercase tracking-widest gap-2">
                <Globe size={14} />
                Global Calendar
              </Button>
            </div>

            <div className="p-8 rounded-3xl glass-morphism bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-white/10">
              <h4 className="font-bold mb-4">Lumina Insights PRO</h4>
              <p className="text-xs text-white/40 leading-relaxed mb-6">
                Unlock real-time volatility alerts and sentiment analysis for institutional-grade decision making.
              </p>
              <Button className="w-full bg-white text-black hover:bg-neutral-200 rounded-xl h-10 text-xs font-bold tracking-widest">
                Upgrade Account
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
