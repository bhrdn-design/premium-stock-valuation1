"use client";

import { motion } from "framer-motion";
import { AnalyzedStock } from "@/types/stock";
import { formatRupiah, formatPercentage } from "@/lib/format";
import { priceDirection } from "@/lib/graham";
import { TrendingUp, TrendingDown, Building2 } from "./icons";

interface Props {
  stock: AnalyzedStock;
}

export default function HeaderTicker({ stock }: Props) {
  const { raw, graham } = stock;
  const dir = priceDirection(raw.currentPrice, raw.previousClose);
  const changeAbs = raw.currentPrice - raw.previousClose;
  const changePct = (changeAbs / raw.previousClose) * 100;

  const statusBadgeClass =
    graham.status === "UNDERVALUED"
      ? "badge-undervalued"
      : graham.status === "OVERVALUED"
      ? "badge-overvalued"
      : "badge-fair";

  const statusLabel =
    graham.status === "UNDERVALUED"
      ? "UNDERVALUED"
      : graham.status === "OVERVALUED"
      ? "OVERVALUED"
      : graham.status === "FAIR"
      ? "FAIR VALUE"
      : "TIDAK TERSEDIA";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-panel p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/30 flex items-center justify-center shrink-0">
          <Building2 className="w-7 h-7 text-gold" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{raw.ticker}</h1>
            <span className="text-xs px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-400">
              {raw.exchange}
            </span>
          </div>
          <p className="text-slate-400 text-sm sm:text-base mt-0.5">{raw.companyName}</p>
        </div>
      </div>

      <div className="flex items-center gap-6 flex-wrap">
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Harga Live</p>
          <motion.div
            key={raw.currentPrice}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            className={`text-3xl sm:text-4xl font-extrabold tabular-nums ${
              dir === "up" ? "text-emerald animate-blink" : dir === "down" ? "text-ruby animate-blink" : "text-slate-100"
            }`}
          >
            {formatRupiah(raw.currentPrice)}
          </motion.div>
          <div
            className={`flex items-center justify-end gap-1 text-sm font-semibold mt-1 ${
              dir === "up" ? "text-emerald" : dir === "down" ? "text-ruby" : "text-slate-400"
            }`}
          >
            {dir === "up" && <TrendingUp className="w-4 h-4" />}
            {dir === "down" && <TrendingDown className="w-4 h-4" />}
            <span>
              {changeAbs >= 0 ? "+" : ""}
              {formatRupiah(changeAbs)} ({formatPercentage(changePct)})
            </span>
          </div>
        </div>

        <div className={statusBadgeClass}>
          <span className="w-2 h-2 rounded-full bg-current animate-pulseGlow" />
          {statusLabel}
        </div>
      </div>
    </motion.div>
  );
}
