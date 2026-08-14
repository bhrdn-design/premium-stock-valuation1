"use client";

import { motion } from "framer-motion";
import { AnalyzedStock } from "@/types/stock";
import { formatNumber, formatBigNumber, formatPercentage } from "@/lib/format";
import { Layers } from "./icons";

interface Props {
  stock: AnalyzedStock;
}

export default function FundamentalRadar({ stock }: Props) {
  const { raw } = stock;

  const metrics = [
    { label: "PER Saat Ini", value: `${formatNumber(raw.per)}x` },
    { label: "PBV Saat Ini", value: `${formatNumber(raw.pbv)}x` },
    { label: "ROE", value: formatPercentage(raw.roe) },
    { label: "Total Aset", value: formatBigNumber(raw.totalAssets) },
    { label: "EPS TTM", value: `Rp ${formatNumber(raw.epsTTM)}` },
    { label: "BVPS", value: `Rp ${formatNumber(raw.bvps)}` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      className="glass-panel glass-panel-hover p-6"
    >
      <div className="flex items-center gap-2 mb-5">
        <Layers className="w-4 h-4 text-gold" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Fundamental Radar
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl bg-white/[0.03] border border-white/10 p-4 hover:border-gold/30 transition-colors"
          >
            <p className="text-[11px] text-slate-500 uppercase tracking-wide mb-1">{m.label}</p>
            <p className="text-lg font-bold text-slate-100 tabular-nums">{m.value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
