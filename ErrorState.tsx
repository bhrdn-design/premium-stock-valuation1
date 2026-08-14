"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "./icons";

interface Props {
  message: string;
}

export default function ErrorState({ message }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel p-10 flex flex-col items-center text-center gap-4 border-ruby/30"
    >
      <div className="w-16 h-16 rounded-full bg-ruby/10 border border-ruby/40 flex items-center justify-center shadow-glow-red">
        <AlertTriangle className="w-8 h-8 text-ruby" />
      </div>
      <div>
        <p className="text-lg font-bold text-ruby mb-1">Gagal Memuat Data</p>
        <p className="text-sm text-slate-400 max-w-md">{message}</p>
      </div>
    </motion.div>
  );
}
