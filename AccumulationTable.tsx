"use client";

import { motion } from "framer-motion";
import { AnalyzedStock } from "@/types/stock";
import { formatRupiah } from "@/lib/format";
import { Target } from "./icons";

interface Props {
  stock: AnalyzedStock;
}

const ZONE_STYLES = [
  { bar: "bg-gold/60", text: "text-gold" },
  { bar: "bg-emerald/60", text: "text-emerald" },
  { bar: "bg-emerald", text: "text-emerald" },
  { bar: "bg-gradient-to-r from-emerald to-gold-light", text: "text-emerald" },
];

export default function AccumulationTable({ stock }: Props) {
  if (!stock.graham.isCalculable) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass-panel glass-panel-hover p-6"
    >
      <div className="flex items-center gap-2 mb-5">
        <Target className="w-4 h-4 text-gold" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Tactical Accumulation Zone
        </h3>
      </div>

      <div className="overflow-x-auto -mx-2">
        <table className="w-full text-sm min-w-[520px]">
          <thead>
            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
              <th className="px-2 pb-3 font-medium">Zona</th>
              <th className="px-2 pb-3 font-medium">Margin of Safety</th>
              <th className="px-2 pb-3 font-medium">Target Harga Beli</th>
              <th className="px-2 pb-3 font-medium hidden sm:table-cell">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {stock.zones.map((zone, i) => {
              const style = ZONE_STYLES[i] ?? ZONE_STYLES[0];
              return (
                <tr
                  key={zone.label}
                  className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-2 py-3 font-semibold">
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-6 rounded-full ${style.bar}`} />
                      {zone.label}
                    </div>
                  </td>
                  <td className={`px-2 py-3 font-semibold ${style.text}`}>
                    {i === 3 ? ">40%" : `${Math.round(zone.mosTarget * 100)}%`}
                  </td>
                  <td className="px-2 py-3 font-bold tabular-nums">
                    {formatRupiah(zone.targetPrice)}
                  </td>
                  <td className="px-2 py-3 text-slate-400 hidden sm:table-cell">
                    {zone.description}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
