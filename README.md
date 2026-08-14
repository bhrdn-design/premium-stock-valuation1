# Premium Stock Valuation & Fundamental Radar

Dashboard valuasi saham premium berbasis metode **Benjamin Graham**, dibangun dengan
Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, dan Recharts.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Struktur Proyek

```
app/
  api/stock/[ticker]/route.ts   -> API route pengambilan data saham
  page.tsx                      -> Halaman utama (orchestrator state & layout)
  layout.tsx, globals.css       -> Layout global & styling dasar
components/
  SearchBar.tsx                 -> Smart search + Advanced Mode toggle
  AdvancedPanel.tsx              -> Input manual EPS/BVPS/Harga untuk skenario proyeksi
  HeaderTicker.tsx               -> Header nama perusahaan, harga live, badge status
  ValuationCard.tsx              -> Widget 1: Valuation Summary
  AnalysisText.tsx                -> Widget 2: AI Smart Analysis (narasi otomatis)
  ChartWidget.tsx / GaugeChart.tsx / PriceBarChart.tsx -> Widget 3: Charts
  AccumulationTable.tsx          -> Widget 4: Tactical Accumulation Zone
  FundamentalRadar.tsx           -> Widget 5: Metrik pendukung (PER, PBV, ROE, Aset)
  MethodologyAccordion.tsx       -> Widget 6: Edukasi metodologi Graham
  LoadingSkeleton.tsx / ErrorState.tsx -> State loading & error yang elegan
lib/
  graham.ts   -> Seluruh logika kalkulasi valuasi Graham (akurat & terdokumentasi)
  format.ts   -> Formatter mata uang Rupiah & persentase
types/
  stock.ts    -> Tipe data terstandarisasi
```

## Integrasi Data Real-Time (Produksi)

Saat ini `app/api/stock/[ticker]/route.ts` menggunakan **basis data simulasi**
(beberapa emiten populer IDX seperti BBCA, BBRI, TLKM, ASII, UNVR, GOTO, ANTM, ICBP)
ditambah generator sintetis deterministik untuk ticker lain — sehingga aplikasi
dapat langsung didemokan tanpa API key.

Untuk produksi, cukup ganti isi fungsi `fetchFromProvider()` di file tersebut
dengan pemanggilan API nyata (contoh: Yahoo Finance `quoteSummary`, RapidAPI,
atau data resmi IDX). Karena seluruh dashboard sudah dikonsumsi lewat tipe
`StockRawData` yang terstandarisasi, **tidak ada komponen UI yang perlu diubah**.

## Logika Kalkulasi

- **Graham Price** = `√(22.5 × EPS_TTM × BVPS)`
- **Margin of Safety (%)** = `((Graham Price − Harga Saat Ini) / Graham Price) × 100`
- **Upside/Downside (%)** = `((Graham Price − Harga Saat Ini) / Harga Saat Ini) × 100`
- Jika `EPS ≤ 0` atau `BVPS ≤ 0`, kalkulasi ditandai **tidak valid** (bukan dipaksakan
  jadi 0/NaN), dan UI menampilkan pesan peringatan yang jelas.

## Advanced Mode

Toggle "Advanced Mode" memungkinkan pengguna override manual nilai EPS, BVPS, dan
Harga Saat Ini untuk simulasi skenario proyeksi, tanpa mengubah data live yang sudah
diambil dari API (bisa direset kapan saja).

## Catatan

Disclaimer: seluruh data & analisis dalam aplikasi ini bersifat simulasi/edukasi dan
bukan merupakan rekomendasi investasi.
