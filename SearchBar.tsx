"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "./icons";

interface SearchBarProps {
  onAnalyze: (ticker: string) => void;
  loading: boolean;
  advancedMode: boolean;
  onToggleAdvanced: (val: boolean) => void;
}

const POPULAR_TICKERS = ["BBCA", "BBRI", "TLKM", "ASII", "UNVR", "GOTO", "ANTM", "ICBP"];

export default function SearchBar({
  onAnalyze,
  loading,
  advancedMode,
  onToggleAdvanced,
}: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    onAnalyze(value.trim().toUpperCase());
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="glass-panel flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 sm:p-3"
      >
        <div className="flex items-center gap-3 flex-1 px-3">
          <Search className="w-5 h-5 text-gold shrink-0" />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value.toUpperCase())}
            placeholder="Masukkan Kode Saham (contoh: BBCA)"
            className="bg-transparent outline-none w-full py-3 text-lg font-semibold tracking-wide placeholder:text-slate-500 placeholder:font-normal"
            maxLength={8}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleAdvanced(!advancedMode)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
              advancedMode
                ? "bg-gold/10 border-gold/40 text-gold shadow-glow"
                : "bg-white/5 border-white/10 text-slate-400 hover:text-slate-200"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Advanced Mode</span>
          </button>

          <motion.button
            whileTap={{ scale: 0.96 }}
            type="submit"
            disabled={loading}
            className="relative px-6 py-3 rounded-xl font-semibold text-navy bg-gradient-to-r from-gold-light via-gold to-gold-dark shadow-glow disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            {loading ? "Menganalisis..." : "Analyze"}
          </motion.button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2 mt-3 px-1">
        <span className="text-xs text-slate-500 self-center mr-1">Populer:</span>
        {POPULAR_TICKERS.map((t) => (
          <button
            key={t}
            onClick={() => {
              setValue(t);
              onAnalyze(t);
            }}
            className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:border-gold/40 hover:text-gold transition-colors"
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
