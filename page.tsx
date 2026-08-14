"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SearchBar from "@/components/SearchBar";
import HeaderTicker from "@/components/HeaderTicker";
import ValuationCard from "@/components/ValuationCard";
import AnalysisText from "@/components/AnalysisText";
import ChartWidget from "@/components/ChartWidget";
import AccumulationTable from "@/components/AccumulationTable";
import FundamentalRadar from "@/components/FundamentalRadar";
import MethodologyAccordion from "@/components/MethodologyAccordion";
import AdvancedPanel from "@/components/AdvancedPanel";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ErrorState from "@/components/ErrorState";
import { AnalyzedStock, StockRawData } from "@/types/stock";
import { buildAccumulationZones, evaluateGrahamValuation } from "@/lib/graham";

export default function Home() {
  const [stock, setStock] = useState<AnalyzedStock | null>(null);
  const [rawCache, setRawCache] = useState<StockRawData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [advancedMode, setAdvancedMode] = useState(false);

  const [epsOverride, setEpsOverride] = useState("");
  const [bvpsOverride, setBvpsOverride] = useState("");
  const [priceOverride, setPriceOverride] = useState("");

  const analyze = useCallback((raw: StockRawData) => {
    const graham = evaluateGrahamValuation(raw.currentPrice, raw.epsTTM, raw.bvps);
    const zones = buildAccumulationZones(graham.grahamPrice);
    setStock({ raw, graham, zones });
  }, []);

  const handleAnalyze = useCallback(
    async (ticker: string) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/stock/${encodeURIComponent(ticker)}`);
        const data = await res.json();

        if (!res.ok) {
          setError(data.error ?? "Terjadi kesalahan tak terduga.");
          setStock(null);
          setRawCache(null);
          return;
        }

        const raw = data as StockRawData;
        setRawCache(raw);
        setEpsOverride(String(raw.epsTTM));
        setBvpsOverride(String(raw.bvps));
        setPriceOverride(String(raw.currentPrice));
        analyze(raw);
      } catch (e) {
        setError("Tidak dapat terhubung ke server. Periksa koneksi Anda dan coba lagi.");
        setStock(null);
        setRawCache(null);
      } finally {
        setLoading(false);
      }
    },
    [analyze]
  );

  const handleApplyAdvanced = useCallback(() => {
    if (!rawCache) return;
    const eps = parseFloat(epsOverride);
    const bvps = parseFloat(bvpsOverride);
    const price = parseFloat(priceOverride);

    const updated: StockRawData = {
      ...rawCache,
      epsTTM: Number.isNaN(eps) ? rawCache.epsTTM : eps,
      bvps: Number.isNaN(bvps) ? rawCache.bvps : bvps,
      currentPrice: Number.isNaN(price) ? rawCache.currentPrice : price,
    };
    analyze(updated);
  }, [rawCache, epsOverride, bvpsOverride, priceOverride, analyze]);

  const handleResetAdvanced = useCallback(() => {
    if (!rawCache) return;
    setEpsOverride(String(rawCache.epsTTM));
    setBvpsOverride(String(rawCache.bvps));
    setPriceOverride(String(rawCache.currentPrice));
    analyze(rawCache);
  }, [rawCache, analyze]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">
          Fundamental Radar
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          <span className="gold-gradient-text">Premium Stock Valuation</span>{" "}
          <span className="text-slate-100">&amp; Fundamental Radar</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
          Analisis nilai wajar saham secara presisi menggunakan metode Benjamin Graham —
          real-time, elegan, dan dapat diandalkan.
        </p>
      </motion.header>

      <div className="mb-6">
        <SearchBar
          onAnalyze={handleAnalyze}
          loading={loading}
          advancedMode={advancedMode}
          onToggleAdvanced={setAdvancedMode}
        />
      </div>

      <AnimatePresence>
        {advancedMode && rawCache && (
          <div className="mb-6">
            <AdvancedPanel
              epsOverride={epsOverride}
              bvpsOverride={bvpsOverride}
              priceOverride={priceOverride}
              onChangeEps={setEpsOverride}
              onChangeBvps={setBvpsOverride}
              onChangePrice={setPriceOverride}
              onApply={handleApplyAdvanced}
              onReset={handleResetAdvanced}
            />
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div key="loading" exit={{ opacity: 0 }}>
            <LoadingSkeleton />
          </motion.div>
        )}

        {!loading && error && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ErrorState message={error} />
          </motion.div>
        )}

        {!loading && !error && stock && (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <HeaderTicker stock={stock} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <ValuationCard stock={stock} />
              <AnalysisText stock={stock} />
              <div className="lg:col-span-1">
                <FundamentalRadar stock={stock} />
              </div>
            </div>

            <ChartWidget stock={stock} />

            <AccumulationTable stock={stock} />

            <MethodologyAccordion />
          </motion.div>
        )}

        {!loading && !error && !stock && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-panel p-16 text-center"
          >
            <p className="text-slate-400">
              Masukkan kode saham di atas untuk memulai analisis valuasi premium.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="text-center text-xs text-slate-600 mt-14">
        Data bersifat simulasi/demo untuk keperluan analisis. Bukan merupakan rekomendasi
        investasi. Selalu lakukan riset mandiri sebelum mengambil keputusan investasi.
      </footer>
    </main>
  );
}
