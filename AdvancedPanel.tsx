"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal } from "./icons";

interface Props {
  epsOverride: string;
  bvpsOverride: string;
  priceOverride: string;
  onChangeEps: (v: string) => void;
  onChangeBvps: (v: string) => void;
  onChangePrice: (v: string) => void;
  onApply: () => void;
  onReset: () => void;
}

export default function AdvancedPanel({
  epsOverride,
  bvpsOverride,
  priceOverride,
  onChangeEps,
  onChangeBvps,
  onChangePrice,
  onApply,
  onReset,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-panel p-5 overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="w-4 h-4 text-gold" />
        <h4 className="text-sm font-semibold text-gold uppercase tracking-wider">
          Advanced Mode — Skenario Proyeksi Manual
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Field label="EPS TTM (Rp)" value={epsOverride} onChange={onChangeEps} placeholder="cth. 375.50" />
        <Field label="BVPS (Rp)" value={bvpsOverride} onChange={onChangeBvps} placeholder="cth. 2210.30" />
        <Field label="Harga Saat Ini (Rp)" value={priceOverride} onChange={onChangePrice} placeholder="cth. 9750" />
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={onApply}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-gold-light via-gold to-gold-dark text-navy font-semibold text-sm shadow-glow"
        >
          Terapkan Skenario
        </button>
        <button
          onClick={onReset}
          className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-sm hover:text-white"
        >
          Reset ke Data Live
        </button>
      </div>
    </motion.div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="text-xs text-slate-500 mb-1 block">{label}</label>
      <input
        type="number"
        step="0.01"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-gold/50 transition-colors tabular-nums"
      />
    </div>
  );
}
