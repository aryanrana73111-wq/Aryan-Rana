import { useState, useEffect } from "react";
import { 
  Calculator, 
  TrendingUp, 
  Target, 
  ShieldAlert, 
  Info,
  DollarSign,
  Percent,
  ArrowRightLeft,
  RefreshCw
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

const currencies = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "NZD"];

export default function RiskCalculator() {
  const [currency, setCurrency] = useState("USD");
  const [accountSize, setAccountSize] = useState<number>(10000);
  const [riskPercent, setRiskPercent] = useState<number>(1);
  const [entryPrice, setEntryPrice] = useState<number>(64000);
  const [stopLoss, setStopLoss] = useState<number>(62500);
  const [takeProfit, setTakeProfit] = useState<number>(68000);

  // Calculated values
  const [riskAmount, setRiskAmount] = useState<number>(0);
  const [positionSize, setPositionSize] = useState<number>(0);
  const [positionValue, setPositionValue] = useState<number>(0);
  const [rewardAmount, setRewardAmount] = useState<number>(0);
  const [rrRatio, setRrRatio] = useState<number>(0);
  const [stopLossPercent, setStopLossPercent] = useState<number>(0);

  useEffect(() => {
    const riskAmt = accountSize * (riskPercent / 100);
    const slDist = Math.abs(entryPrice - stopLoss);
    const tpDist = Math.abs(takeProfit - entryPrice);
    
    const posSize = slDist > 0 ? riskAmt / slDist : 0;
    const posVal = posSize * entryPrice;
    const rewAmt = posSize * tpDist;
    const rr = slDist > 0 ? tpDist / slDist : 0;
    const slPct = entryPrice > 0 ? (slDist / entryPrice) * 100 : 0;

    setRiskAmount(riskAmt);
    setPositionSize(posSize);
    setPositionValue(posVal);
    setRewardAmount(rewAmt);
    setRrRatio(rr);
    setStopLossPercent(slPct);
  }, [accountSize, riskPercent, entryPrice, stopLoss, takeProfit]);

  const reset = () => {
    setAccountSize(10000);
    setRiskPercent(1);
    setEntryPrice(64000);
    setStopLoss(62500);
    setTakeProfit(68000);
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-2">Risk <span className="text-white/40">Calculator</span></h1>
            <p className="text-white/50">Master your position sizing with mathematical certainty.</p>
          </div>
          <Button 
            variant="outline" 
            onClick={reset}
            className="border-white/10 hover:bg-white/5 rounded-xl gap-2"
          >
            <RefreshCw size={16} />
            Reset Defaults
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
          
          {/* Inputs Section */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Account Card */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl glass-morphism space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                      <DollarSign size={20} className="text-white" />
                    </div>
                    <Label className="text-lg font-bold">Capital</Label>
                  </div>
                  <div className="flex gap-1 overflow-x-auto max-w-[120px] scrollbar-hide">
                    {currencies.slice(0, 4).map(curr => (
                      <button 
                        key={curr}
                        onClick={() => setCurrency(curr)}
                        className={cn(
                          "px-2 py-1 rounded text-[8px] font-black tracking-tighter transition-all",
                          currency === curr ? "bg-white text-black" : "bg-white/5 text-white/30 hover:bg-white/10"
                        )}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4 text-center">
                  <div className="relative">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl font-heading text-white/20">{currency}</span>
                    <Input 
                      type="number" 
                      value={accountSize} 
                      onChange={(e) => setAccountSize(Number(e.target.value))}
                      className="bg-transparent border-none text-4xl font-heading font-bold text-center h-auto focus-visible:ring-0"
                    />
                  </div>
                  <div className="text-xs text-white/30 uppercase tracking-widest font-bold">Account Size ({currency})</div>
                </div>
              </motion.div>

              {/* Risk Percentage Card */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-8 rounded-3xl glass-morphism space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                    <Percent size={20} className="text-white" />
                  </div>
                  <Label className="text-lg font-bold">Risk at Stake</Label>
                </div>
                
                <div className="space-y-6">
                  <div className="text-4xl font-heading font-bold text-center">
                    {riskPercent}%
                    <div className="text-xs text-white/30 uppercase tracking-widest font-bold mt-2">Per Trade</div>
                  </div>
                  <Slider 
                    value={[riskPercent]} 
                    min={0.1} 
                    max={5} 
                    step={0.1} 
                    onValueChange={(v) => setRiskPercent(v[0])}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/20 uppercase font-bold">
                    <span>Conservative (0.5%)</span>
                    <span>Aggressive (5.0%)</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Price Targets Grid */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-8 rounded-3xl glass-morphism grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
                  <ArrowRightLeft size={12} /> Entry Price
                </Label>
                <Input 
                  type="number" 
                  value={entryPrice} 
                  onChange={(e) => setEntryPrice(Number(e.target.value))}
                  className="bg-white/5 border-white/10 h-14 rounded-2xl text-xl font-bold font-mono"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
                  <ShieldAlert size={12} className="text-rose-400" /> Stop Loss
                </Label>
                <Input 
                  type="number" 
                  value={stopLoss} 
                  onChange={(e) => setStopLoss(Number(e.target.value))}
                  className="bg-rose-500/5 border-rose-500/20 h-14 rounded-2xl text-xl font-bold font-mono text-rose-400"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
                  <Target size={12} className="text-emerald-400" /> Take Profit
                </Label>
                <Input 
                  type="number" 
                  value={takeProfit} 
                  onChange={(e) => setTakeProfit(Number(e.target.value))}
                  className="bg-emerald-500/5 border-emerald-500/20 h-14 rounded-2xl text-xl font-bold font-mono text-emerald-400"
                />
              </div>
            </motion.div>
          </div>

          {/* Results Sidebar */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="p-8 rounded-3xl glass-morphism border-white/20 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl -z-10" />
              
              <h3 className="text-xs uppercase tracking-widest text-white/40 font-bold mb-8">Position Summary</h3>
              
              <div className="space-y-8">
                <div className="flex justify-between items-end">
                  <div className="text-sm text-white/60">Position Size</div>
                  <div className="text-right">
                    <div className="text-3xl font-heading font-bold">{positionSize.toFixed(4)}</div>
                    <div className="text-[10px] text-white/30 uppercase font-bold">UNITS</div>
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div className="text-sm text-white/60">Position Value</div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{currency} {positionValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-white/40">Risk Amount</span>
                    <span className="text-sm font-bold text-rose-400">-${riskAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-white/40">Est. Profit</span>
                    <span className="text-sm font-bold text-emerald-400">+${rewardAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-white/40">R:R Ratio</span>
                    <Badge className={cn(
                      "rounded-lg px-2 py-0.5",
                      rrRatio >= 2 ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/20" : "bg-white/10 text-white border-white/10"
                    )}>
                      {rrRatio.toFixed(2)}
                    </Badge>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="p-6 rounded-3xl glass-morphism bg-blue-500/5 border-blue-500/10 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                <Info size={18} className="text-blue-400" />
              </div>
              <div className="text-xs text-blue-200/60 leading-relaxed">
                Your stop loss is <span className="text-blue-400 font-bold">{stopLossPercent.toFixed(2)}%</span> from entry. 
                Always ensure this fits historical volatility for the asset.
              </div>
            </div>

            <Button className="w-full bg-white text-black hover:bg-neutral-200 rounded-2xl h-14 font-bold text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all">
              Execute Plan
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}
