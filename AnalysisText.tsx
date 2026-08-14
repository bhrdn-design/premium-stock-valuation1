"use client";

import { motion } from "framer-motion";
import { AnalyzedStock } from "@/types/stock";
import { narrativeFromMOS } from "@/lib/graham";
import { Sparkles } from "./icons";

interface Props {
  stock: AnalyzedStock;
}

export default function AnalysisText({ stock }: Props) {
  const narrative = narrativeFromMOS(stock.graham.mosPercentage, stock.raw.companyName);

  const toneClass =
    narrative.tone === "positive"
      ? "from-emerald/15 to-transparent border-emerald/30"
      : narrative.tone === "negative"
      ? "from-ruby/15 to-transparent border-ruby/30"
      : "from-gold/15 to-transparent border-gold/30";

  const titleColor =
    narrative.tone === "positive"
      ? "text-emerald"
      : narrative.tone === "negative"
      ? "text-ruby"
      : "text-gold";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className={`glass-panel glass-panel-hover p-6 h-full flex flex-col bg-gradient-to-br ${toneClass}`}
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-gold" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          AI Smart Analysis
        </h3>
      </div>

      <p className={`text-lg font-bold mb-2 ${titleColor}`}>{narrative.title}</p>
      <p className="text-sm text-slate-300 leading-relaxed">{narrative.body}</p>

      <div className="mt-auto pt-4 flex items-center gap-2 text-xs text-slate-500">
        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulseGlow" />
        Dihasilkan otomatis berdasarkan model Benjamin Graham
      </div>
    </motion.div>
  );
}
