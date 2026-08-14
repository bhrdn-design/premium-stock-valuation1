"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Info } from "./icons";

const ITEMS = [
  {
    q: "Siapa Benjamin Graham?",
    a: "Benjamin Graham (1894–1976) dikenal sebagai 'Bapak Value Investing'. Ia adalah investor dan akademisi yang menulis buku legendaris 'The Intelligent Investor' dan 'Security Analysis'. Graham mengajarkan pendekatan investasi berbasis analisis fundamental dan margin of safety, dan merupakan mentor dari Warren Buffett.",
  },
  {
    q: "Apa itu Graham Number (Harga Wajar Graham)?",
    a: "Graham Number adalah formula untuk memperkirakan nilai intrinsik maksimum sebuah saham berdasarkan laba dan nilai buku perusahaan, dengan rumus: Graham Price = akar(22.5 × EPS TTM × BVPS). Angka 22.5 berasal dari batas maksimum PER 15 dikalikan batas maksimum PBV 1.5 yang direkomendasikan Graham.",
  },
  {
    q: "Apa itu Margin of Safety (MOS)?",
    a: "Margin of Safety adalah selisih antara harga wajar (intrinsik) dan harga pasar saat ini, dinyatakan dalam persentase. Semakin besar MOS positif, semakin besar 'bantalan keamanan' bagi investor terhadap risiko kesalahan estimasi atau volatilitas pasar.",
  },
  {
    q: "Mengapa EPS negatif tidak bisa dihitung?",
    a: "Karena formula Graham Number melibatkan akar kuadrat dari EPS × BVPS, apabila salah satu atau keduanya bernilai negatif maka hasil di dalam akar menjadi negatif — yang secara matematis tidak menghasilkan bilangan real. Dalam kondisi ini, metode Graham Number tidak dapat digunakan untuk menilai saham tersebut.",
  },
  {
    q: "Apakah metode ini cocok untuk semua jenis saham?",
    a: "Metode Graham Number paling sesuai untuk perusahaan dengan laba dan aset yang stabil, seperti sektor perbankan, consumer staples, dan infrastruktur. Untuk perusahaan growth/teknologi dengan laba negatif atau aset tidak berwujud yang besar, metode valuasi lain seperti DCF mungkin lebih relevan.",
  },
];

export default function MethodologyAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center gap-2 mb-5">
        <Info className="w-4 h-4 text-gold" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Info & Metodologi
        </h3>
      </div>

      <div className="space-y-2">
        {ITEMS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden"
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-4 py-3.5 text-left"
              >
                <span className="font-medium text-sm text-slate-200">{item.q}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 text-gold"
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-4 pb-4 text-sm text-slate-400 leading-relaxed">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
