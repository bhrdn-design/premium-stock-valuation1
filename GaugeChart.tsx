"use client";

import { PieChart, Pie, Cell } from "recharts";
import { motion } from "framer-motion";

interface Props {
  mosPercentage: number | null; // used to derive needle position
}

// Skala gauge: dari -50% (Sangat Mahal) sampai +50% (Sangat Murah), MOS sebagai basis.
const MIN = -50;
const MAX = 50;

const ZONES = [
  { name: "Sangat Mahal", value: 20, color: "#EF4444" },
  { name: "Mahal", value: 20, color: "#F97373" },
  { name: "Wajar", value: 20, color: "#D4AF37" },
  { name: "Murah", value: 20, color: "#6EE7B7" },
  { name: "Sangat Murah", value: 20, color: "#10B981" },
];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export default function GaugeChart({ mosPercentage }: Props) {
  const value = clamp(mosPercentage ?? 0, MIN, MAX);
  const ratio = (value - MIN) / (MAX - MIN); // 0 to 1
  const angle = 180 - ratio * 180; // 180 (left, cheap side flipped) -> we want left=expensive? define below

  // Needle geometry: gauge spans 180deg (left=-90deg to right=+90deg) drawn as semicircle
  // We'll compute needle rotation where 0% ratio -> pointing left (-90deg), 100% -> pointing right (+90deg)
  const needleRotation = -90 + ratio * 180;

  const label =
    value >= 30
      ? "Sangat Murah"
      : value >= 10
      ? "Murah"
      : value >= -10
      ? "Wajar"
      : value >= -30
      ? "Mahal"
      : "Sangat Mahal";

  const labelColor =
    value >= 10 ? "text-emerald" : value >= -10 ? "text-gold" : "text-ruby";

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[280px] aspect-[2/1.15]">
        <PieChart width={280} height={161} className="!w-full !h-auto">
          <Pie
            data={ZONES}
            cx="50%"
            cy="100%"
            startAngle={180}
            endAngle={0}
            innerRadius={70}
            outerRadius={100}
            paddingAngle={1}
            dataKey="value"
            stroke="none"
          >
            {ZONES.map((z, i) => (
              <Cell key={i} fill={z.color} fillOpacity={0.85} />
            ))}
          </Pie>
        </PieChart>

        <motion.div
          className="absolute left-1/2 bottom-0 origin-bottom"
          initial={{ rotate: -90 }}
          animate={{ rotate: needleRotation }}
          transition={{ type: "spring", stiffness: 60, damping: 12 }}
          style={{ height: "78px", width: "3px", marginLeft: "-1.5px" }}
        >
          <div className="w-full h-full bg-gradient-to-t from-gold to-gold-light rounded-full shadow-glow" />
        </motion.div>
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full bg-gold border-2 border-navy shadow-glow" />
      </div>

      <div className="text-center -mt-1">
        <p className={`text-lg font-bold ${labelColor}`}>{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">Posisi berdasarkan Margin of Safety</p>
      </div>

      <div className="flex justify-between w-full max-w-[280px] text-[10px] text-slate-500 mt-2 px-1">
        <span>Sangat Mahal</span>
        <span>Sangat Murah</span>
      </div>
    </div>
  );
}
