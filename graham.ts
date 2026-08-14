import { AccumulationZone, GrahamResult, StockRawData } from "@/types/stock";

/**
 * Menghitung Harga Wajar Graham Number:
 * Graham Price = sqrt(22.5 * EPS_TTM * BVPS)
 *
 * Catatan presisi:
 * - Jika EPS atau BVPS negatif/nol, akar kuadrat tidak valid (bilangan imajiner).
 *   Dalam kasus ini kalkulasi dianggap TIDAK VALID dan harus ditandai secara eksplisit,
 *   bukan dipaksakan menjadi 0 atau NaN yang membingungkan pengguna.
 */
export function calculateGrahamNumber(
  epsTTM: number,
  bvps: number
): { value: number | null; isCalculable: boolean; reason?: string } {
  if (epsTTM === null || bvps === null || Number.isNaN(epsTTM) || Number.isNaN(bvps)) {
    return {
      value: null,
      isCalculable: false,
      reason: "Data EPS atau BVPS tidak tersedia.",
    };
  }

  if (epsTTM <= 0) {
    return {
      value: null,
      isCalculable: false,
      reason:
        "Saham dengan EPS negatif atau nol tidak dapat dihitung dengan metode Graham Number (akar kuadrat tidak valid).",
    };
  }

  if (bvps <= 0) {
    return {
      value: null,
      isCalculable: false,
      reason:
        "Nilai Buku per Saham (BVPS) negatif atau nol menandakan ekuitas negatif, metode Graham Number tidak dapat diterapkan.",
    };
  }

  const value = Math.sqrt(22.5 * epsTTM * bvps);
  return { value, isCalculable: true };
}

export function evaluateGrahamValuation(
  currentPrice: number,
  epsTTM: number,
  bvps: number
): GrahamResult {
  const { value: grahamPrice, isCalculable, reason } = calculateGrahamNumber(epsTTM, bvps);

  if (!isCalculable || grahamPrice === null) {
    return {
      grahamPrice: null,
      isCalculable: false,
      reason,
      gapPercentage: null,
      mosPercentage: null,
      upsidePercentage: null,
      status: "UNKNOWN",
    };
  }

  // Margin of Safety: (Graham - Current) / Graham * 100
  const mosPercentage = ((grahamPrice - currentPrice) / grahamPrice) * 100;

  // Upside/Downside potential: (Graham - Current) / Current * 100
  const upsidePercentage = ((grahamPrice - currentPrice) / currentPrice) * 100;

  // Gap (selisih) — represented the same way as upside for display purposes
  const gapPercentage = upsidePercentage;

  let status: GrahamResult["status"] = "FAIR";
  if (mosPercentage > 3) status = "UNDERVALUED";
  else if (mosPercentage < -3) status = "OVERVALUED";
  else status = "FAIR";

  return {
    grahamPrice,
    isCalculable: true,
    gapPercentage,
    mosPercentage,
    upsidePercentage,
    status,
  };
}

/**
 * Tactical Accumulation Zone
 * Menghitung target harga beli bertahap berdasarkan tingkat Margin of Safety
 * yang diinginkan terhadap Harga Wajar Graham.
 * Target Price = Graham Price * (1 - desired_MOS)
 */
export function buildAccumulationZones(grahamPrice: number | null): AccumulationZone[] {
  const zoneDefs: { label: string; mosTarget: number; description: string }[] = [
    { label: "Area Beli 1", mosTarget: 0.1, description: "Margin of Safety 10% — Zona awal akumulasi" },
    { label: "Area Beli 2", mosTarget: 0.2, description: "Margin of Safety 20% — Zona akumulasi ideal" },
    { label: "Area Beli 3", mosTarget: 0.3, description: "Margin of Safety 30% — Zona akumulasi agresif" },
    { label: "Area Beli 4", mosTarget: 0.4, description: "Extreme Diskon (>40%) — Zona all-in konservatif" },
  ];

  return zoneDefs.map((z) => ({
    label: z.label,
    mosTarget: z.mosTarget,
    description: z.description,
    targetPrice: grahamPrice !== null ? grahamPrice * (1 - z.mosTarget) : null,
  }));
}

export function priceDirection(current: number, previous: number): "up" | "down" | "flat" {
  if (current > previous) return "up";
  if (current < previous) return "down";
  return "flat";
}

export function narrativeFromMOS(mos: number | null, companyName: string): { title: string; body: string; tone: "positive" | "negative" | "neutral" } {
  if (mos === null) {
    return {
      title: "Analisis Tidak Tersedia",
      body: `Fundamental ${companyName} saat ini tidak memungkinkan perhitungan Graham Number yang valid.`,
      tone: "neutral",
    };
  }

  if (mos > 20) {
    return {
      title: "Sangat Diskon",
      body: `${companyName} diperdagangkan jauh di bawah nilai intrinsiknya. Margin of Safety yang lebar memberikan ruang aman bagi investor sebelum harga terkoreksi mendekati nilai wajar.`,
      tone: "positive",
    };
  }
  if (mos > 3) {
    return {
      title: "Undervalued",
      body: `${companyName} tampak diperdagangkan di bawah nilai wajarnya menurut metode Graham. Terdapat potensi upside dengan risiko yang relatif terkendali.`,
      tone: "positive",
    };
  }
  if (mos >= -3) {
    return {
      title: "Harga Wajar (Fair Value)",
      body: `${companyName} diperdagangkan mendekati nilai intrinsiknya. Tidak terdapat diskon maupun premi signifikan pada level harga saat ini.`,
      tone: "neutral",
    };
  }
  return {
    title: "Risiko Tinggi — Overvalued",
    body: `Harga ${companyName} saat ini telah melampaui valuasi wajar fundamentalnya. Investor disarankan untuk berhati-hati dan mempertimbangkan margin of safety sebelum masuk pada level harga ini.`,
    tone: "negative",
  };
}
