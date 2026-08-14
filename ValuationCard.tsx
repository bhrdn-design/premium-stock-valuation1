"use client";

import { motion } from "framer-motion";
import { AnalyzedStock } from "@/types/stock";
import { formatPercentage, formatRupiah } from "@/lib/format";
import { AlertTriangle } from "./icons";

interface Props {
  stock: AnalyzedStock;
}

export default function ValuationCard({ stock }: Props) {
  const { raw, graham } = stock;

  if (!graham.isCalculable) {
    return (
      <div className="glass-panel glass-panel-hover p-6 h-full flex flex-col">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
          Valuation Summary
        </h3>
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-6">
          <div className="w-12 h-12 rounded-full bg-ruby/10 border border-ruby/30 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-ruby" />
          </div>
          <p className="text-ruby font-semibold">Tidak Dapat Dihitung</p>
          <p className="text-sm text-slate-400 max-w-xs">{graham.reason}</p>
        </div>
      </div>
    );
  }

  const mosPositive = (graham.mosPercentage ?? 0) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 }}
      className="glass-panel glass-panel-hover p-6 h-full flex flex-col"
    >
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-5">
        Valuation Summary
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <p className="text-xs text-slate-500 mb-1">Harga Saat Ini</p>
          <p className="text-xl font-bold text-slate-100 tabular-nums">
            {formatRupiah(raw.currentPrice)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1">Harga Wajar Graham</p>
          <p className="text-xl font-bold gold-gradient-text tabular-nums">
            {formatRupiah(graham.grahamPrice)}
          </p>
        </div>
      </div>

      <div className="h-px bg-white/10 mb-5" />

      <div className="space-y-3 flex-1">
        <SummaryRow label="Selisih (Gap)" value={graham.gapPercentage} />
        <SummaryRow label="Margin of Safety (MOS)" value={graham.mosPercentage} highlight />
        <SummaryRow label="Potensi Upside" value={graham.upsidePercentage} />
      </div>

      <div
        className={`mt-5 rounded-xl p-3 text-center text-sm font-semibold border ${
          mosPositive
            ? "bg-emerald/10 text-emerald border-emerald/30"
            : "bg-ruby/10 text-ruby border-ruby/30"
        }`}
      >
        {mosPositive
          ? `Margin of Safety Positif ${formatPercentage(graham.mosPercentage)}`
          : `Margin of Safety Negatif ${formatPercentage(graham.mosPercentage)}`}
      </div>
    </motion.div>
  );
}

function SummaryRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number | null;
  highlight?: boolean;
}) {
  const positive = (value ?? 0) >= 0;
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-400">{label}</span>
      <span
        className={`font-semibold tabular-nums ${
          highlight ? "text-base" : "text-sm"
        } ${positive ? "text-emerald" : "text-ruby"}`}
      >
        {formatPercentage(value)}
      </span>
    </div>
  );
}
