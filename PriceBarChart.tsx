"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from "recharts";
import { formatRupiah } from "@/lib/format";

interface Props {
  currentPrice: number;
  grahamPrice: number | null;
}

export default function PriceBarChart({ currentPrice, grahamPrice }: Props) {
  const data = [
    { name: "Harga Pasar", value: currentPrice, fill: "#94A3B8" },
    { name: "Harga Wajar", value: grahamPrice ?? 0, fill: "#D4AF37" },
  ];

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#94A3B8", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={0}
        />
        <Tooltip
          cursor={{ fill: "rgba(255,255,255,0.04)" }}
          contentStyle={{
            background: "#111827",
            border: "1px solid rgba(212,175,55,0.3)",
            borderRadius: 12,
            fontSize: 13,
          }}
          formatter={(v: number) => [formatRupiah(v), "Harga"]}
        />
        <Bar dataKey="value" radius={[10, 10, 0, 0]} maxBarSize={70}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
