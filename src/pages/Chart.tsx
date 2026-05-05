import { useEffect, useRef, useState } from "react";
import { createChart, ColorType, ISeriesApi, CandlestickData } from "lightweight-charts";
import { 
  BarChart2, 
  Settings, 
  Layers, 
  Maximize2, 
  Search, 
  Plus, 
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Zap,
  Crosshair
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

// Mock data generator
const generateMockData = (count: number): CandlestickData[] => {
  const data: CandlestickData[] = [];
  let time = new Date("2024-01-01").getTime() / 1000;
  let lastClose = 50000;
  
  for (let i = 0; i < count; i++) {
    const open = lastClose;
    const high = open + Math.random() * 500;
    const low = open - Math.random() * 500;
    const close = low + Math.random() * (high - low);
    
    data.push({
      time: time as any,
      open,
      high,
      low,
      close,
    });
    
    time += 24 * 60 * 60; // 1 day
    lastClose = close;
  }
  return data;
};

export default function Chart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [selectedSymbol, setSelectedSymbol] = useState("BTCUSD");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      if (chartContainerRef.current && (window as any).TradingView) {
        new (window as any).TradingView.widget({
          container_id: "tradingview_widget",
          width: "100%",
          height: "100%",
          symbol: selectedSymbol,
          interval: "D",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "en",
          toolbar_bg: "#f1f3f6",
          enable_publishing: false,
          allow_symbol_change: true,
          container: chartContainerRef.current,
          backgroundColor: "rgba(0, 0, 0, 1)",
          gridColor: "rgba(33, 37, 41, 0.5)",
          hide_side_toolbar: false,
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [selectedSymbol]);

  return (
    <div className="pt-24 pb-6 px-4 md:px-6 h-screen flex flex-col gap-6">
      <div className="max-w-[1600px] mx-auto w-full flex-1 flex flex-col gap-6">
        
        {/* Header Ribbon */}
        <div className="glass-morphism rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center border border-indigo-500/30">
                <BarChart2 className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <div className="font-bold flex items-center gap-2 text-white">
                  Lumina Terminal
                  <Badge variant="outline" className="text-[8px] h-4 border-emerald-500/50 text-emerald-400">ULTRA</Badge>
                </div>
                <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Multi-Asset Execution Environment</div>
              </div>
            </div>
            
            <div className="h-8 w-px bg-white/10" />

            <div className="flex items-center gap-3">
              {["BTCUSD", "EURUSD", "AAPL", "XAUUSD"].map((symbol) => (
                <button
                  key={symbol}
                  onClick={() => setSelectedSymbol(symbol)}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-xs font-black tracking-widest uppercase transition-all",
                    selectedSymbol === symbol 
                      ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.2)]" 
                      : "text-white/40 hover:text-white hover:bg-white/5"
                  )}
                >
                  {symbol}
                </button>
              ))}
            </div>

            <div className="h-8 w-px bg-white/10" />

            <div className="flex items-center gap-2">
              {["EMA", "RSI", "MACD", "SMC"].map((ind) => (
                <button
                  key={ind}
                  className="px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest border border-white/5 text-white/30 hover:text-white hover:bg-white/5 transition-all"
                >
                  {ind}
                </button>
              ))}
              <Plus size={14} className="text-white/20 ml-2 cursor-pointer hover:text-white" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              <Activity size={12} className="animate-pulse" />
              Real-time Feed Active
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="flex-1 glass-morphism rounded-[2.5rem] overflow-hidden border border-white/10 relative p-1 bg-black/40">
           <div id="tradingview_widget" className="w-full h-full rounded-[2.2rem] overflow-hidden" />
        </div>
      </div>
    </div>
  );
}
