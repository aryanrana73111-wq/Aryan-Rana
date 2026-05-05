import { useState } from "react";
import { 
  History, 
  Play, 
  Settings2, 
  TrendingUp, 
  BarChart3, 
  Activity, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowDownRight,
  Database,
  Calendar,
  Layers,
  Search,
  Download
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

// Mock Equity Curve Data
const generateEquityData = () => {
  const data = [];
  let balance = 10000;
  for (let i = 0; i < 30; i++) {
    const change = (Math.random() - 0.4) * 800; // Positive bias
    balance += change;
    data.push({ name: `Trade ${i+1}`, value: balance });
  }
  return data;
};

const mockPerformance = {
  netProfit: "$4,242.50",
  winRate: "64.5%",
  profitFactor: "2.18",
  maxDrawdown: "-8.4%",
  totalTrades: "142",
  avgRR: "1:2.4"
};

export default function Backtesting() {
  const [isRunning, setIsRunning] = useState(false);
  const [equityData, setEquityData] = useState(generateEquityData());
  const [strategyName, setStrategyName] = useState("Mean Reversion Gamma");

  const runBacktest = () => {
    setIsRunning(true);
    setTimeout(() => {
      setEquityData(generateEquityData());
      setIsRunning(false);
    }, 2000);
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 text-white/40 uppercase tracking-[0.2em] text-xs font-bold mb-2">
              <Database size={14} className="text-white" />
              Quant Simulation Engine
            </div>
            <h1 className="text-5xl font-heading font-bold">Backtesting <span className="text-white/40">Lab</span></h1>
          </div>
          
          <div className="flex gap-4">
            <Button variant="ghost" className="rounded-xl border border-white/5 hover:bg-white/5 gap-2 h-12 px-6 font-bold text-xs uppercase tracking-widest text-white/40 hover:text-white">
              <Download size={16} /> Export Logs
            </Button>
            <Button 
              onClick={runBacktest}
              disabled={isRunning}
              className="bg-white text-black hover:bg-neutral-200 rounded-xl px-10 h-12 font-bold text-xs uppercase tracking-widest gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              {isRunning ? <RefreshCw className="animate-spin" /> : <Play size={16} fill="currentColor" />}
              {isRunning ? "Simulating..." : "Run Backtest"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-8">
          
          <div className="space-y-8">
            {/* Strategy Configuration */}
            <div className="p-8 rounded-3xl glass-morphism">
              <div className="flex items-center gap-2 mb-8">
                <Settings2 size={20} className="text-white/40" />
                <h3 className="font-heading font-bold text-xl uppercase tracking-tighter">Simulation Parameters</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Strategy Name</Label>
                  <Input 
                    value={strategyName}
                    onChange={(e) => setStrategyName(e.target.value)}
                    className="bg-white/5 border-white/5 h-12 rounded-xl focus-visible:ring-white/10 font-bold"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Asset Selection</Label>
                  <Select defaultValue="btc">
                    <SelectTrigger className="bg-white/5 border-white/5 h-12 rounded-xl">
                      <SelectValue placeholder="Select Asset" />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-900 border-white/10">
                      <SelectItem value="btc">BTC/USDT Perp</SelectItem>
                      <SelectItem value="eth">ETH/USDT Perp</SelectItem>
                      <SelectItem value="sol">SOL/USDT Perp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Timeframe</Label>
                  <Select defaultValue="4h">
                    <SelectTrigger className="bg-white/5 border-white/5 h-12 rounded-xl">
                      <SelectValue placeholder="Select TF" />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-900 border-white/10">
                      <SelectItem value="15m">15 Minutes</SelectItem>
                      <SelectItem value="1h">1 Hour</SelectItem>
                      <SelectItem value="4h">4 Hours</SelectItem>
                      <SelectItem value="1d">1 Day</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator className="my-8 bg-white/5" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40">
                    <Layers size={14} /> Entry Ruleset
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group cursor-pointer hover:border-white/20 transition-all">
                      <span className="text-sm font-medium">RSI Overbought (70)</span>
                      <Badge variant="outline" className="text-[9px] border-white/10">AND</Badge>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group cursor-pointer hover:border-white/20 transition-all">
                      <span className="text-sm font-medium">Price &lt; 200 EMA</span>
                      <Badge variant="outline" className="text-[9px] border-white/10">AND</Badge>
                    </div>
                    <Button variant="ghost" className="w-full border-dashed border-white/10 text-white/20 hover:text-white rounded-2xl h-12 text-xs uppercase font-bold tracking-widest">
                      + Add Entry Condition
                    </Button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40">
                    <History size={14} /> Risk Settings
                  </div>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-1 space-y-2">
                        <Label className="text-[9px] uppercase tracking-widest text-white/20">Init. Balance</Label>
                        <Input defaultValue="10000" className="bg-white/5 border-white/5 rounded-xl h-10 text-sm font-mono" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <Label className="text-[9px] uppercase tracking-widest text-white/20">Risk/Trade (%)</Label>
                        <Input defaultValue="1.5" className="bg-white/5 border-white/5 rounded-xl h-10 text-sm font-mono" />
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1 space-y-2">
                        <Label className="text-[9px] uppercase tracking-widest text-white/20">Fee/Slippage (%)</Label>
                        <Input defaultValue="0.04" className="bg-white/5 border-white/5 rounded-xl h-10 text-sm font-mono" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <Label className="text-[9px] uppercase tracking-widest text-white/20">Compounding</Label>
                        <div className="flex items-center h-10 px-4 rounded-xl bg-white/5 border border-white/5 text-sm">Active</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Visualization */}
            <div className="p-8 rounded-3xl glass-morphism relative overflow-hidden h-[450px] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <TrendingUp size={20} className="text-white/40" />
                  <h3 className="font-heading font-bold text-xl uppercase tracking-tighter">Equity Propagation</h3>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold text-emerald-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                    VALIDATED MODEL
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full h-full -ml-8 -mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={equityData}>
                    <defs>
                      <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ffffff" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                    <XAxis 
                      dataKey="name" 
                      hide 
                    />
                    <YAxis 
                      domain={['auto', 'auto']} 
                      orientation="right" 
                      tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} 
                      itemStyle={{ color: '#fff', fontSize: '12px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#ffffff" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#equityGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Results Sidebar */}
          <div className="space-y-6">
            <div className="p-8 rounded-3xl glass-morphism border-white/20">
              <h3 className="text-xs uppercase tracking-widest text-white/40 font-bold mb-8">Performance Metrics</h3>
              
              <div className="space-y-6">
                {[
                  { label: "Net Profit", value: mockPerformance.netProfit, up: true },
                  { label: "Profit Factor", value: mockPerformance.profitFactor, up: true },
                  { label: "Win Rate", value: mockPerformance.winRate, highlight: true },
                  { label: "Max Drawdown", value: mockPerformance.maxDrawdown, up: false },
                  { label: "Total Trades", value: mockPerformance.totalTrades },
                  { label: "Avg R:R", value: mockPerformance.avgRR },
                ].map((m, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-end">
                      <span className="text-sm text-white/40">{m.label}</span>
                      <div className={cn(
                        "text-xl font-bold font-mono",
                        m.up === true && "text-emerald-400",
                        m.up === false && "text-rose-400",
                        m.highlight && "text-white"
                      )}>
                        {m.value}
                      </div>
                    </div>
                    {i < 5 && <Separator className="mt-4 bg-white/5" />}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl glass-morphism space-y-6">
              <h3 className="text-xs uppercase tracking-widest text-white/40 font-bold mb-4">Trade Log</h3>
              <ScrollArea className="h-64">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between py-3 group cursor-pointer hover:bg-white/5 rounded-lg px-2 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-1.5 rounded-lg",
                        i % 3 === 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                      )}>
                        {i % 3 === 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      </div>
                      <div>
                        <div className="text-sm font-bold">Limit Order</div>
                        <div className="text-[10px] text-white/20 uppercase font-bold tracking-widest">Trade #{142 - i}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={cn("text-sm font-bold", i % 3 === 0 ? "text-emerald-400" : "text-rose-400")}>
                        {i % 3 === 0 ? "+$142.20" : "-$64.12"}
                      </div>
                      <div className="text-[10px] text-white/20 font-bold">14:22:01</div>
                    </div>
                  </div>
                ))}
              </ScrollArea>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function RefreshCw(props: any) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  );
}
