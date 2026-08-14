import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Stock Valuation & Fundamental Radar",
  description:
    "Dashboard valuasi saham premium berbasis metode Benjamin Graham — real-time, presisi, dan elegan.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className="bg-navy text-slate-100 font-sans antialiased min-h-screen relative overflow-x-hidden">
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[140px]" />
          <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-emerald/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-ruby/5 rounded-full blur-[140px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
