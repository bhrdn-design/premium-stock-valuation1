import { NextRequest, NextResponse } from "next/server";
import { StockRawData } from "@/types/stock";

// -----------------------------------------------------------------------------
// CATATAN INTEGRASI:
// Di produksi, ganti fungsi `fetchFromProvider` di bawah ini dengan pemanggilan
// nyata ke penyedia data (contoh: Yahoo Finance unofficial API / RapidAPI /
// IDX open data / provider berbayar). Struktur response sudah distandarisasi
// via `StockRawData` sehingga seluruh dashboard tidak perlu diubah sama sekali
// ketika provider aslinya dipasang. Cukup implementasikan fungsi di bawah agar
// mengembalikan bentuk yang sama.
//
// Contoh nyata (Yahoo Finance quote endpoint), aktifkan bila memiliki akses jaringan:
//
// const res = await fetch(
//   `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${ticker}?modules=price,defaultKeyStatistics,financialData`
// );
// const json = await res.json();
// -----------------------------------------------------------------------------

// Database simulasi untuk beberapa ticker populer (IDX & global), dipakai sebagai
// basis deterministik agar hasil analisis konsisten dan realistis saat provider
// eksternal tidak dapat diakses dari environment ini.
const MOCK_DB: Record<string, Omit<StockRawData, "ticker" | "lastUpdated">> = {
  BBCA: {
    companyName: "Bank Central Asia Tbk",
    currentPrice: 9750,
    previousClose: 9700,
    epsTTM: 375.5,
    bvps: 2210.3,
    per: 25.97,
    pbv: 4.41,
    roe: 21.4,
    totalAssets: 1450_000_000_000_000,
    currency: "IDR",
    exchange: "IDX",
  },
  BBRI: {
    companyName: "Bank Rakyat Indonesia Tbk",
    currentPrice: 4180,
    previousClose: 4220,
    epsTTM: 313.2,
    bvps: 1850.7,
    per: 13.35,
    pbv: 2.26,
    roe: 18.9,
    totalAssets: 1980_000_000_000_000,
    currency: "IDR",
    exchange: "IDX",
  },
  TLKM: {
    companyName: "Telkom Indonesia Tbk",
    currentPrice: 2890,
    previousClose: 2870,
    epsTTM: 168.4,
    bvps: 1420.9,
    per: 17.16,
    pbv: 2.03,
    roe: 14.7,
    totalAssets: 285_000_000_000_000,
    currency: "IDR",
    exchange: "IDX",
  },
  ASII: {
    companyName: "Astra International Tbk",
    currentPrice: 4850,
    previousClose: 4900,
    epsTTM: 610.2,
    bvps: 4980.5,
    per: 7.95,
    pbv: 0.97,
    roe: 13.2,
    totalAssets: 465_000_000_000_000,
    currency: "IDR",
    exchange: "IDX",
  },
  UNVR: {
    companyName: "Unilever Indonesia Tbk",
    currentPrice: 3450,
    previousClose: 3480,
    epsTTM: 121.8,
    bvps: 267.4,
    per: 28.33,
    pbv: 12.9,
    roe: 68.5,
    totalAssets: 19_800_000_000_000,
    currency: "IDR",
    exchange: "IDX",
  },
  GOTO: {
    companyName: "GoTo Gojek Tokopedia Tbk",
    currentPrice: 62,
    previousClose: 64,
    epsTTM: -12.4,
    bvps: 45.2,
    per: -5.0,
    pbv: 1.37,
    roe: -22.1,
    totalAssets: 88_000_000_000_000,
    currency: "IDR",
    exchange: "IDX",
  },
  ANTM: {
    companyName: "Aneka Tambang Tbk",
    currentPrice: 1610,
    previousClose: 1580,
    epsTTM: 105.6,
    bvps: 985.1,
    per: 15.25,
    pbv: 1.63,
    roe: 11.3,
    totalAssets: 40_500_000_000_000,
    currency: "IDR",
    exchange: "IDX",
  },
  ICBP: {
    companyName: "Indofood CBP Sukses Makmur Tbk",
    currentPrice: 11800,
    previousClose: 11750,
    epsTTM: 555.9,
    bvps: 3980.2,
    per: 21.23,
    pbv: 2.96,
    roe: 15.1,
    totalAssets: 118_000_000_000_000,
    currency: "IDR",
    exchange: "IDX",
  },
};

function seededRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(Math.sin(hash)) % 1;
}

function generateSyntheticData(ticker: string): Omit<StockRawData, "ticker" | "lastUpdated"> | null {
  // Menghasilkan data pseudo-realistis untuk ticker yang tidak ada di MOCK_DB,
  // agar aplikasi tetap dapat didemokan untuk ticker apapun. Ticker yang jelas
  // tidak valid (terlalu pendek/panjang atau mengandung karakter aneh) akan
  // dianggap "tidak ditemukan".
  const clean = ticker.trim().toUpperCase();
  if (clean.length < 2 || clean.length > 6 || !/^[A-Z0-9]+$/.test(clean)) {
    return null;
  }

  const r1 = seededRandom(clean + "price");
  const r2 = seededRandom(clean + "eps");
  const r3 = seededRandom(clean + "bvps");
  const r4 = seededRandom(clean + "roe");

  const currentPrice = Math.round(500 + r1 * 9500);
  const epsTTM = parseFloat((currentPrice / (8 + r2 * 20)).toFixed(2));
  const bvps = parseFloat((currentPrice / (0.6 + r3 * 3)).toFixed(2));
  const roe = parseFloat((5 + r4 * 25).toFixed(2));
  const previousClose = Math.round(currentPrice * (0.97 + seededRandom(clean + "prev") * 0.06));

  return {
    companyName: `${clean} Corporation Tbk`,
    currentPrice,
    previousClose,
    epsTTM,
    bvps,
    per: parseFloat((currentPrice / epsTTM).toFixed(2)),
    pbv: parseFloat((currentPrice / bvps).toFixed(2)),
    roe,
    totalAssets: Math.round(bvps * 1_000_000 * (5 + r4 * 10)),
    currency: "IDR",
    exchange: "IDX",
  };
}

async function fetchFromProvider(ticker: string): Promise<Omit<StockRawData, "ticker" | "lastUpdated"> | null> {
  // Placeholder untuk integrasi API nyata (Yahoo Finance / provider lain).
  // Saat ini menggunakan basis data simulasi + generator sintetis deterministik.
  const clean = ticker.trim().toUpperCase().replace(".JK", "");
  if (MOCK_DB[clean]) {
    // Tambahkan sedikit fluktuasi harga live agar terasa "real-time".
    const base = MOCK_DB[clean];
    const jitter = 1 + (seededRandom(clean + Date.now().toString().slice(0, 8)) - 0.5) * 0.01;
    return {
      ...base,
      currentPrice: Math.round(base.currentPrice * jitter),
    };
  }
  return generateSyntheticData(clean);
}

export async function GET(req: NextRequest, { params }: { params: { ticker: string } }) {
  const ticker = params.ticker;

  if (!ticker || ticker.trim().length === 0) {
    return NextResponse.json({ error: "Kode saham tidak boleh kosong." }, { status: 400 });
  }

  try {
    const data = await fetchFromProvider(ticker);

    if (!data) {
      return NextResponse.json(
        { error: `Ticker "${ticker.toUpperCase()}" tidak ditemukan. Periksa kembali kode saham Anda.` },
        { status: 404 }
      );
    }

    const result: StockRawData = {
      ticker: ticker.trim().toUpperCase(),
      lastUpdated: new Date().toISOString(),
      ...data,
    };

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mengambil data dari server. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
