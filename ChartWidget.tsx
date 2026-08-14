"use client";

import { motion } from "framer-motion";
import { AnalyzedStock } from "@/types/stock";
import GaugeChart from "./GaugeChart";
import PriceBarChart from "./PriceBarChart";

interface Props {
  stock: AnalyzedStock;
}

export default function ChartWidget({ stock }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="glass-panel glass-panel-hover p-6"
    >
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
        Premium Interactive Charts
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <p className="text-xs text-slate-500 mb-2 text-center">Valuation Gauge</p>
          <GaugeChart mosPercentage={stock.graham.mosPercentage} />
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-2 text-center">Harga Pasar vs Harga Wajar</p>
          <PriceBarChart
            currentPrice={stock.raw.currentPrice}
            grahamPrice={stock.graham.grahamPrice}
          />
        </div>
      </div>
    </motion.div>
  );
}
