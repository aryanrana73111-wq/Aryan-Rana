import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Explore from "./pages/Explore";
import Home from "./pages/Home";
import Chart from "./pages/Chart";
import RiskCalculator from "./pages/RiskCalculator";
import News from "./pages/News";
import AiChatbot from "./pages/AiChatbot";
import Backtesting from "./pages/Backtesting";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] selection:bg-white/20">
        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              {/* Other routes preserved for completeness but Home is the main target */}
              <Route path="/explore" element={<PageWrapper><Explore /></PageWrapper>} />
              <Route path="/chart" element={<PageWrapper><Chart /></PageWrapper>} />
              <Route path="/risk-calculator" element={<PageWrapper><RiskCalculator /></PageWrapper>} />
              <Route path="/news" element={<PageWrapper><News /></PageWrapper>} />
              <Route path="/ai-chatbot" element={<PageWrapper><AiChatbot /></PageWrapper>} />
              <Route path="/backtest" element={<PageWrapper><Backtesting /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
