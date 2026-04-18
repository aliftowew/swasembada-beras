import { useState, useMemo, useCallback, useEffect, useRef } from "react";

const C = {
  bg: "#060b14", card: "#0d1420", card2: "#111d2e", bdr: "#1a2744",
  cyan: "#22d3ee", cyanD: "rgba(34,211,238,0.1)",
  amber: "#f59e0b", amberD: "rgba(245,158,11,0.1)",
  red: "#ef4444", redD: "rgba(239,68,68,0.08)",
  green: "#10b981", greenD: "rgba(16,185,129,0.1)",
  purple: "#a78bfa", purpleD: "rgba(167,139,250,0.1)",
  t1: "#f1f5f9", t2: "#94a3b8", t3: "#475569",
};

/* ── KaTeX ── */
function useKatex() {
  const [r, setR] = useState(!!window.katex);
  useEffect(() => {
    if (window.katex) return;
    const css = document.createElement("link"); css.rel = "stylesheet";
    css.href = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css";
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js";
    js.onload = () => setR(true); document.head.appendChild(js);
  }, []); return r;
}
function Tex({ children, display, color }) {
  const ref = useRef(null); const ok = useKatex();
  useEffect(() => {
    if (!ok || !ref.current || !window.katex) return;
    try { window.katex.render(children, ref.current, { displayMode: !!display, throwOnError: false }); } catch {}
  }, [children, display, ok]);
  return <span ref={ref} style={{ color: color || C.t1, lineHeight: display ? 2.2 : 1.6, overflowX: "auto", display: display ? "block" : "inline", textAlign: display ? "center" : undefined }} />;
}

/* ── Sources ── */
const SRC = {
  luasPanen25: ["BPS Angka Tetap 2025", "https://www.bps.go.id/en/pressrelease/2026/02/02/2545/luas-panen-padi-pada-tahun-2025-mencapai-sekitar-11-32-juta-hektare-dengan-produksi-padi-sebanyak-60-21-juta-ton-gabah-kering-giling--gkg-.html"],
  skgb: ["SKGB 2018 — BPS", "https://www.bps.go.id/id/publication/2018/12/21/029eabe94ce2660ca5ade63a/konversi-gabah-ke-beras--skgb--tahun-2018.html"],
  penduduk: ["BPS DTSEN v3", "https://news.detik.com/berita/d-8209414/bps-catat-jumlah-penduduk-indonesia-naik-kini-287-6-juta-jiwa"],
  konsumsi: ["Bapanas 2024", "https://badanpangan.go.id/blog/post/indonesia-raih-swasembada-beras-bapanas-ungkap-tiga-indikatornya"],
  dUSDA: ["USDA Grain & Feed 2024", "https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Grain+and+Feed+Update_Jakarta_Indonesia_ID2024-0045"],
  dBapanas: ["Bapanas — NFA", "https://badanpangan.go.id/blog/post/indonesia-raih-swasembada-beras-bapanas-ungkap-tiga-indikatornya"],
  konversi: ["Litbang Pertanian", "https://ejurnal.litbang.pertanian.go.id/index.php/jti/article/view/5708"],
  sensus: ["Sensus Pertanian 2023", "https://www.bps.go.id/en/pressrelease/2023/12/04/2050/hasil-pencacahan-lengkap-sensus-pertanian-2023---tahap-i.html"],
  impor24: ["BPS/Detik Finance", "https://finance.detik.com/berita-ekonomi-bisnis/d-7733469/beras-impor-vietnam-india-4-5-juta-ton-banjiri-ri"],
  stok: ["Bapanas Apr 2026", "https://badanpangan.go.id/blog/post/bapanas-stok-cadangan-beras-pemerintah-46-juta-ton-ketersediaan-pangan-pokok-lainnya-juga-surplus-dan-aman"],
  loss: ["Suryana 2024", "https://scholar.google.com/scholar?q=Reducing+post-harvest+loss+waste+rice+supply+chain+Indonesia+Suryana+2024"],
  biaya: ["Katadata / CIPS", "https://katadata.co.id/berita/industri/6410feaf9143e/harga-beras-cetak-rekor-biaya-produksi-jauh-lebih-tinggi-dari-vietnam"],
  prodBPS: ["BPS Feb 2026", "https://www.bps.go.id/en/pressrelease/2026/02/02/2545/luas-panen-padi-pada-tahun-2025-mencapai-sekitar-11-32-juta-hektare-dengan-produksi-padi-sebanyak-60-21-juta-ton-gabah-kering-giling--gkg-.html"],
  lajuPenduduk: ["BPS Proyeksi", "https://pusatdata.kontan.co.id/infografik/111/Perkembangan-Jumlah-Penduduk-Indonesia-2015-2025"],
  harga: ["Bisnis Mar 2026", "https://foto.bisnis.com/view/20260402/1963827/harga-beras-naik-sepanjang-maret-2026-premium-tembus-rp17-250-kg"],
  turun2026: ["Detik Apr 2026", "https://finance.detik.com/berita-ekonomi-bisnis/d-8425045/380-ribu-ton-melayang-produksi-beras-ri-melemah-panen-ikut-menyusut"],
  mulyani: ["Mulyani dkk. 2022 — Litbang Pertanian", "https://epublikasi.pertanian.go.id/berkala/jsl/article/view/3314"],
  lbs2024: ["SK Menteri ATR/BPN 446.1/2024", "https://www.scribd.com/document/776490168/446-1-SK-PG-03-03-V-2024-SK-LBS-Nasional-2024"],
  provProd: ["BPS Produksi Padi per Provinsi 2024", "https://www.bps.go.id/id/statistics-table/2/MjUwNiMy/produksi-padi-menurut-provinsi--bulanan-.html"],
  jawaTengah: ["BPS Jateng 2024", "https://jateng.bps.go.id/en/pressrelease/2025/03/03/1558/luas-panen-dan-produksi-padi-2024--angka-tetap--provinsi-jawa-tengah.html"],
  jatim: ["BPS Jatim 2024", "https://jatim.bps.go.id/en/pressrelease/2025/03/03/1482/luas-panen-dan-produksi-padi-di-provinsi-jawa-timur-2024--angka-tetap-.html"],
  kompasAdu: ["Kompas — Adu Balap Cetak vs Konversi", "https://www.kompas.id/artikel/adu-balap-cetak-vs-konversi-sawa"],
  statistikLahan: ["Statistik Lahan Pertanian 2015-2019", "https://satudata.pertanian.go.id/assets/docs/publikasi/Statistik_Lahan_Pertanian_Tahun_2015-2019.pdf"],
};
function Src({ k }) { const d = SRC[k]; if (!d) return null; return <a href={d[1]} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 8.5, color: C.cyan, background: C.cyanD, padding: "1.5px 6px", borderRadius: 3, textDecoration: "none", border: `1px solid ${C.cyan}20`, marginLeft: 4, verticalAlign: "middle", whiteSpace: "nowrap" }}>🔗 {d[0]}</a>; }

/* ── UI Components ── */
function Sl({ label, unit, value, min, max, step, onChange, color = C.cyan, sub, src }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: 13 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2, flexWrap: "wrap", gap: 3 }}>
        <span style={{ fontSize: 11, color: C.t2 }}>{label}{src && <Src k={src} />}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color, fontFamily: "'Space Mono',monospace" }}>
          {step < 0.1 ? value.toFixed(2) : step < 1 ? value.toFixed(1) : value.toFixed(0)} <span style={{ fontSize: 9, color: C.t3, fontWeight: 400 }}>{unit}</span>
        </span>
      </div>
      {sub && <div style={{ fontSize: 9.5, color: C.t3, marginBottom: 2, fontStyle: "italic" }}>{sub}</div>}
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(parseFloat(e.target.value))}
        style={{ width: "100%", height: 5, appearance: "none", background: `linear-gradient(90deg,${color} ${pct}%,${C.bdr} ${pct}%)`, borderRadius: 3, outline: "none", cursor: "pointer" }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: C.t3, marginTop: 1 }}><span>{step < 1 ? min.toFixed(1) : min}</span><span>{step < 1 ? max.toFixed(1) : max}</span></div>
    </div>
  );
}

function Box({ title, icon, children }) {
  return <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 14, padding: "18px 16px 14px", marginBottom: 14 }}>
    {title && <h3 style={{ fontSize: 13, color: C.cyan, margin: "0 0 12px", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 700 }}>{icon} {title}</h3>}
    {children}
  </div>;
}

function Narasi({ children }) {
  return <div style={{ fontSize: 12.5, color: C.t2, lineHeight: 1.85, marginBottom: 12 }}>{children}</div>;
}

function Callout({ color, icon, title, children }) {
  const bg = color === C.red ? C.redD : color === C.amber ? C.amberD : color === C.green ? C.greenD : C.cyanD;
  return <div style={{ padding: "10px 12px", background: bg, borderRadius: 8, border: `1px solid ${color}22`, fontSize: 11.5, color: C.t2, lineHeight: 1.7, marginBottom: 10 }}>
    <strong style={{ color }}>{icon} {title}</strong><br />{children}
  </div>;
}

function TexBlock({ tex, resultTex, color = C.cyan, explain }) {
  return <div style={{ background: C.card2, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: "12px 14px", marginBottom: 8, overflowX: "auto" }}>
    <div style={{ marginBottom: resultTex ? 4 : 0 }}><Tex display>{tex}</Tex></div>
    {resultTex && <div style={{ borderTop: `1px solid ${C.bdr}`, paddingTop: 6, marginTop: 4 }}><Tex display color={color}>{resultTex}</Tex></div>}
    {explain && <div style={{ fontSize: 10.5, color: C.t3, marginTop: 6, lineHeight: 1.6, fontStyle: "italic", borderTop: `1px dashed ${C.bdr}`, paddingTop: 6 }}>{explain}</div>}
  </div>;
}

function Met({ title, value, unit, color, icon, src, note }) {
  return <div style={{ background: C.card2, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: "10px 12px", borderLeft: `3px solid ${color}`, flex: 1, minWidth: 120 }}>
    <div style={{ fontSize: 9.5, color: C.t3, textTransform: "uppercase", letterSpacing: 0.7, marginBottom: 4 }}>{icon} {title}</div>
    <div style={{ fontSize: 18, fontWeight: 800, color, fontFamily: "'Space Mono',monospace", lineHeight: 1.1 }}>{value} <span style={{ fontSize: 9, fontWeight: 400, color: C.t2 }}>{unit}</span></div>
    {note && <div style={{ fontSize: 9, color: C.t3, marginTop: 2, fontStyle: "italic" }}>{note}</div>}
    {src && <div style={{ marginTop: 3 }}><Src k={src} /></div>}
  </div>;
}

function Gauge({ ssr, label }) {
  const pct = Math.min(Math.max(((ssr - 0.6) / 0.8) * 100, 0), 100);
  const col = ssr >= 1.2 ? C.green : ssr >= 1.0 ? C.amber : C.red;
  const st = ssr >= 1.2 ? "Buffer ✅" : ssr >= 1.0 ? "Marginal ⚠️" : "Defisit ❌";
  return <div style={{ textAlign: "center", flex: 1, minWidth: 130 }}>
    <div style={{ fontSize: 10, color: C.t3, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{label}</div>
    <svg viewBox="0 0 160 88" style={{ width: 130, height: 72 }}>
      <path d="M 10 78 A 70 70 0 0 1 150 78" fill="none" stroke={C.bdr} strokeWidth="9" strokeLinecap="round" />
      <path d="M 10 78 A 70 70 0 0 1 150 78" fill="none" stroke={col} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${pct * 2.2} 220`} style={{ transition: "stroke-dasharray 0.5s" }} />
    </svg>
    <div style={{ marginTop: -18, fontSize: 20, fontWeight: 800, color: col, fontFamily: "'Space Mono',monospace" }}>{(ssr * 100).toFixed(1)}%</div>
    <div style={{ fontSize: 10, fontWeight: 600, color: col, marginTop: 2 }}>{st}</div>
  </div>;
}

const HIST = [
  { y: "2020", p: 31.33, imp: 0.36 }, { y: "2021", p: 31.36, imp: 0.41 },
  { y: "2022", p: 31.54, imp: 0.43 }, { y: "2023", p: 31.10, imp: 3.06 },
  { y: "2024", p: 30.63, imp: 4.52 },
];


// Historis luas baku sawah nasional (total, ha)
const LBS_HISTORY = [
  { tahun: 2015, luas: 8.11, sumber: "Kementan" },
  { tahun: 2016, luas: 8.19, sumber: "Kementan" },
  { tahun: 2017, luas: 8.16, sumber: "Kementan" },
  { tahun: 2018, luas: 7.11, sumber: "BPN+BPS (reevaluasi)" },
  { tahun: 2019, luas: 7.46, sumber: "SK BPN 686/2019" },
  { tahun: 2024, luas: 7.38, sumber: "SK BPN 446.1/2024" },
];



// Produksi padi bulanan nasional (juta ton GKG) — BPS BRS bulanan
// Data 2023-2025 (2025 Jul-Des angka sementara)
const MONTHLY_PROD = {
  labels: ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Ags","Sep","Okt","Nov","Des"],
  "2023": [1.82, 3.81, 9.13, 9.16, 5.27, 4.03, 3.51, 4.46, 3.66, 2.91, 3.56, 2.33],
  "2024": [1.39, 2.32, 8.46, 9.34, 5.58, 4.55, 3.61, 4.54, 3.51, 2.62, 3.78, 2.00],
  "2025": [2.16, 4.49, 12.82, 9.09, 4.98, 3.11, 4.81, 4.19, 3.80, 3.21, 3.35, 2.44],
};

// Ranking provinsi 2024 — BPS Angka Tetap per provinsi
const PROV_RANK_2024 = [
  { nama: "Jawa Timur",         p24: 9.27, p23: 9.71, luas24: 1.62 },
  { nama: "Jawa Tengah",        p24: 8.89, p23: 8.80, luas24: 1.55 },
  { nama: "Jawa Barat",         p24: 8.63, p23: 9.12, luas24: 1.61 },
  { nama: "Sulawesi Selatan",   p24: 4.82, p23: 4.97, luas24: 0.95 },
  { nama: "Sumatera Selatan",   p24: 2.91, p23: 2.79, luas24: 0.54 },
  { nama: "Lampung",            p24: 2.45, p23: 2.62, luas24: 0.52 },
  { nama: "Sumatera Utara",     p24: 2.04, p23: 2.09, luas24: 0.46 },
  { nama: "Aceh",               p24: 1.79, p23: 1.82, luas24: 0.30 },
  { nama: "NTB",                p24: 1.47, p23: 1.43, luas24: 0.29 },
  { nama: "Banten",             p24: 1.46, p23: 1.52, luas24: 0.29 },
];


export default function App() {
  const [sb, setSb] = useState(false);
  const [dMode, setDMode] = useState("usda");
  // Default: parameter resmi BPS — SKGB 2018 (64,02%), alur konversi NBM/Neraca Bahan Makanan
  // sG = GKG untuk diolah (93,18%) — sisanya: 4,92% tercecer + 0,44% pakan + 0,56% industri + 0,90% benih
  // sB = Beras untuk pangan (96,67%) — sisanya: 2,50% tercecer + 0,17% pakan + 0,66% industri
  const DEFAULTS = { A: 11.32, Y: 5.32, rSKGB: 64.02, sG: 93.18, sB: 96.67, N: 287.6, dB: 31.19, dU: 36.5, konv: 96.5, cetak: 25, gP: 1.09, lN: 15, lT: 8, dY: 0.12, h: 5 };
  const [v, setV] = useState(DEFAULTS);
  const se = useCallback((k) => (val) => setV(p => ({ ...p, [k]: val })), []);


  const m = useMemo(() => {
    const rE = (v.rSKGB / 100) * (v.sG / 100) * (v.sB / 100);
    const gkg = v.A * v.Y; const pB = gkg * rE;
    // BPS demand = langsung dari neraca pangan Bapanas (bukan N×k)
    const d = dMode === "usda" ? v.dU : v.dB;
    const margin = pB - d; const ssr = pB / d;
    const nL = (v.konv - v.cetak) / 1000;
    const pL = nL * v.Y * rE;
    // Tambahan kebutuhan karena penduduk: dB atau dU per kapita × pertambahan penduduk
    const kPerKap = (dMode === "usda" ? v.dU : v.dB) / v.N * 1000; // kg/kap/thn
    const pA = (v.N * v.gP / 100) * kPerKap / 1000;
    const pr = pL + pA;
    // Loss reduction baseline (untuk display di section Solusi)
    const lR = gkg * ((v.lN - v.lT) / 100) * (v.rSKGB / 100);
    const yA = v.A * v.dY * rE;
    const n = v.h; const aF = v.A - nL * n;
    const bau = aF * (v.Y + 0.04 * n) * rE;
    const yRef = v.Y + v.dY * n;
    const ref = aF * yRef * rE;
    // Loss reduction pakai GKG PROYEKSI
    const gkgFuture = aF * yRef;
    const lRF = gkgFuture * ((v.lN - v.lT) / 100) * (v.rSKGB / 100);
    const refL = ref + lRF;
    const nF = v.N * Math.pow(1 + v.gP / 100, n);
    // Demand proyeksi: skala proporsional dengan pertumbuhan penduduk
    const kUSDA = v.dU / v.N * 1000;
    const kBPS = v.dB / v.N * 1000;
    const dFb = nF * kBPS / 1000;
    const dFu = nF * kUSDA / 1000;
    const dF = dMode === "usda" ? dFu : dFb;
    return { rE, gkg, pB, d, margin, ssr, nL, pL, pA, pr, lR, lRF, yA, yRef, aF, bau, ref, refL, nF, dF, gkgFuture, kUSDA, kBPS, kPerKap };
  }, [v, dMode]);

  return (
    <div style={{ fontFamily: "'DM Sans',system-ui,sans-serif", background: C.bg, color: C.t1, minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      {sb && <div onClick={() => setSb(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 90 }} />}

      {/* ── Sidebar ── */}
      <div style={{ position: "fixed", top: 0, right: sb ? 0 : -320, width: 300, height: "100%", background: C.card, borderLeft: `1px solid ${C.bdr}`, zIndex: 100, overflowY: "auto", padding: "14px 12px", transition: "right 0.3s", boxShadow: sb ? "-4px 0 20px rgba(0,0,0,0.5)" : "none" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <h3 style={{ fontSize: 14, fontWeight: 800, color: C.cyan, margin: 0 }}>⚙️ Atur Variabel</h3>
          <button onClick={() => setSb(false)} style={{ background: "none", border: "none", color: C.t2, fontSize: 20, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ fontSize: 10.5, color: C.t2, lineHeight: 1.5, marginBottom: 12, padding: "8px 10px", background: C.card2, borderRadius: 8 }}>
          Geser slider untuk mengubah asumsi. Semua angka di dashboard akan berubah secara otomatis (real-time). Klik tombol 🔗 untuk membuka sumber data.
        </div>

        <div style={{ fontSize: 10, color: C.cyan, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, margin: "6px 0 6px" }}>🌾 Sisi Produksi (Supply)</div>
        <Sl label="Luas Panen (A)" unit="jt ha" value={v.A} min={8} max={14} step={0.05} onChange={se("A")} src="luasPanen25" sub="Total area sawah yang dipanen dalam setahun" />
        <Sl label="Produktivitas (Y)" unit="ton/ha" value={v.Y} min={4} max={7} step={0.01} onChange={se("Y")} color={C.amber} src="luasPanen25" sub="Rata-rata GKG yang dihasilkan per hektare" />
        <Sl label="Rendemen SKGB" unit="%" value={v.rSKGB} min={55} max={70} step={0.01} onChange={se("rSKGB")} color={C.purple} src="skgb" sub="Konversi fisik GKG → beras di penggilingan" />
        <Sl label="GKG untuk Diolah (s_GKG)" unit="%" value={v.sG} min={85} max={99} step={0.01} onChange={se("sG")} color={C.amber} src="skgb" sub="Sisanya jadi benih, pakan, industri, susut simpan" />
        <Sl label="Beras untuk Pangan (s_beras)" unit="%" value={v.sB} min={90} max={99.5} step={0.01} onChange={se("sB")} color={C.amber} src="skgb" sub="Sisanya tercecer, pakan, industri non-pangan" />

        <div style={{ fontSize: 10, color: C.cyan, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, margin: "14px 0 6px" }}>🍚 Sisi Konsumsi (Demand)</div>
        <Sl label="Penduduk (N)" unit="juta" value={v.N} min={270} max={310} step={0.1} onChange={se("N")} src="penduduk" sub="Jumlah penduduk Indonesia" />
        <Sl label="Kebutuhan BPS (Bapanas)" unit="jt ton" value={v.dB} min={25} max={38} step={0.01} onChange={se("dB")} color={C.green} src="konsumsi" sub="Neraca pangan Bapanas — konsumsi langsung + institusional" />
        <Sl label="USDA Total Utilization" unit="jt ton" value={v.dU} min={30} max={45} step={0.1} onChange={se("dU")} color={C.red} src="dUSDA" sub="Konsumsi total termasuk waste, feed, seed" />

        <div style={{ fontSize: 10, color: C.cyan, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, margin: "14px 0 6px" }}>⚠️ Faktor Struktural</div>
        <Sl label="Konversi Lahan" unit="rb ha/thn" value={v.konv} min={20} max={150} step={0.5} onChange={se("konv")} color={C.red} src="konversi" sub="Sawah yang berubah jadi permukiman/industri" />
        <Sl label="Cetak Sawah Baru" unit="rb ha/thn" value={v.cetak} min={5} max={80} step={0.5} onChange={se("cetak")} color={C.green} sub="Sawah baru yang dibuat pemerintah" />
        <Sl label="Pertumbuhan Penduduk" unit="%/thn" value={v.gP} min={0.5} max={2} step={0.01} onChange={se("gP")} color={C.amber} src="lajuPenduduk" />

        <div style={{ fontSize: 10, color: C.cyan, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, margin: "14px 0 6px" }}>🔧 Skenario Solusi</div>
        <Sl label="Post-Harvest Loss Saat Ini" unit="%" value={v.lN} min={5} max={25} step={0.5} onChange={se("lN")} color={C.red} src="loss" sub="% GKG yang hilang saat panen → konsumen" />
        <Sl label="Target Loss" unit="%" value={v.lT} min={3} max={15} step={0.5} onChange={se("lT")} color={C.green} sub="Target realistis (Vietnam/Thailand ~8%)" />
        <Sl label="Kenaikan Yield/thn" unit="ton/ha" value={v.dY} min={0.02} max={0.25} step={0.01} onChange={se("dY")} sub="Historis: 0,04 — Target reformasi: 0,12" />
        <Sl label="Horizon Proyeksi" unit="tahun" value={v.h} min={1} max={15} step={1} onChange={se("h")} />

        <button onClick={() => setV(DEFAULTS)}
          style={{ width: "100%", padding: "10px", background: C.card2, border: `1px solid ${C.bdr}`, borderRadius: 8, color: C.t2, fontSize: 11, cursor: "pointer", marginTop: 12 }}>↺ Reset ke Default</button>
      </div>

      {/* ── Header ── */}
      <div style={{ background: `linear-gradient(135deg,${C.bg},${C.card2})`, borderBottom: `1px solid ${C.bdr}`, padding: "18px 16px 14px", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 10, color: C.cyan, textTransform: "uppercase", letterSpacing: 2, fontWeight: 700 }}>#SemuaBisaDihitung</div>
            <h1 style={{ fontSize: 17, fontWeight: 800, margin: "3px 0 0", lineHeight: 1.2 }}>Apakah Indonesia Benar Swasembada Beras?</h1>
          </div>
          <button onClick={() => setSb(true)} style={{ background: C.cyanD, border: `1px solid ${C.cyan}44`, borderRadius: 8, color: C.cyan, padding: "8px 12px", fontSize: 11, fontWeight: 700, cursor: "pointer", flexShrink: 0 }}>⚙️ Variabel</button>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ padding: "14px 12px 40px", maxWidth: 640, margin: "0 auto" }}>

        {/* INTRO */}
        <Box>
          <Narasi>
            Pemerintah mengklaim Indonesia mencapai <strong style={{ color: C.green }}>swasembada beras pada 2025</strong> dengan produksi rekor 34,77 juta ton. Tapi ada <strong style={{ color: C.red }}>dua versi kebenaran</strong> yang saling bertolak belakang: <strong>BPS bilang surplus +3,57 juta ton</strong>, sementara <strong>USDA bilang defisit −3,2 juta ton</strong>.
          </Narasi>
          <Narasi>
            Selisihnya <strong style={{ color: C.amber }}>6,77 juta ton</strong> — lebih besar dari seluruh impor beras Indonesia sepanjang 2024! Dashboard ini membedah data secara kuantitatif. Tekan tombol <strong style={{ color: C.cyan }}>⚙️ Variabel</strong> di kanan atas untuk mengubah asumsi dan lihat hasilnya berubah secara real-time.
          </Narasi>
        </Box>

        {/* ① SUPPLY */}
        <Box title="① Berapa Banyak Beras yang Kita Produksi?" icon="🌾">
          <Narasi>
            Produksi beras ditentukan oleh <strong>tiga faktor</strong>: berapa luas sawah yang dipanen, berapa banyak gabah per hektare, dan berapa persen gabah yang jadi beras. Rumusnya:
          </Narasi>

          <TexBlock
            tex={String.raw`P_{\text{beras}} = \underbrace{A}_{\substack{\text{luas} \\ \text{panen (ha)}}} \times \underbrace{Y_{\text{GKG}}}_{\substack{\text{produktivitas} \\ \text{(ton/ha)}}} \times \underbrace{R_{\text{eff}}}_{\substack{\text{rendemen} \\ \text{efektif (\%)}}}`}
            explain="A = total area sawah yang dipanen dalam setahun · Y = rata-rata gabah kering giling per hektare · R_eff = persentase GKG yang benar-benar jadi beras pangan"
          />

          <Narasi>
            Tapi ada jebakan di <strong style={{ color: C.purple }}>rendemen (R)</strong>. BPS melaporkan rendemen fisik penggilingan <strong>{v.rSKGB.toFixed(2)}%</strong> <Src k="skgb" />, namun tidak semua gabah masuk penggilingan — sebagian jadi benih, pakan ternak, atau susut di gudang. Maka BPS menghitung <em>rendemen efektif</em>:
          </Narasi>

          <TexBlock
            tex={String.raw`R_{\text{eff}} = R_{\text{SKGB}} \times s_{\text{GKG}} \times s_{\text{beras}}`}
            resultTex={String.raw`= ${v.rSKGB.toFixed(2)}\% \times ${v.sG.toFixed(2)}\% \times ${v.sB.toFixed(2)}\% = \boxed{${(m.rE*100).toFixed(2)}\%}`}
            color={C.purple}
            explain={`R_SKGB = rendemen penggilingan. s_GKG = 93,18% GKG yang masuk penggilingan (sisanya 6,82% jadi benih/pakan/industri/susut). s_beras = 96,67% beras untuk pangan (sisanya 3,33% tercecer/non-pangan). Total "hilang" = ${(m.gkg*(v.rSKGB/100-m.rE)).toFixed(2)} juta ton.`}
          />

          <Narasi>
            <strong>Ke mana perginya {(v.rSKGB - m.rE*100).toFixed(2)}% itu?</strong> Diagram resmi BPS (Sensus Ekonomi 2026) menunjukkan alur konversi gabah → beras secara detail:
          </Narasi>

          {/* Flow Diagram BPS */}
          <div style={{ background: C.card2, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: "14px 10px", marginBottom: 10, overflowX: "auto" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.cyan, marginBottom: 10, textAlign: "center" }}>ALUR KONVERSI GKG → BERAS PANGAN (Rata-rata Nasional — SKGB 2018 & NBM)</div>

            {/* Main flow */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, flexWrap: "nowrap", minWidth: 500 }}>
              {/* GKG */}
              <div style={{ textAlign: "center", padding: "8px 6px", background: C.cyanD, borderRadius: 8, border: `1px solid ${C.cyan}33`, minWidth: 60 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: C.cyan }}>GKG</div>
                <div style={{ fontSize: 8, color: C.t3 }}>100%</div>
              </div>

              <div style={{ color: C.t3, fontSize: 10 }}>→</div>

              {/* Susut & non-pangan GKG */}
              <div style={{ textAlign: "center", padding: "6px", minWidth: 80 }}>
                <div style={{ fontSize: 8, color: C.red, lineHeight: 1.4 }}>
                  −{(100 - v.sG).toFixed(2)}%
                </div>
                <div style={{ fontSize: 7, color: C.t3, lineHeight: 1.3 }}>
                  susut 4,92%<br/>pakan 0,44%<br/>industri 0,56%<br/>benih 0,90%
                </div>
              </div>

              <div style={{ color: C.t3, fontSize: 10 }}>→</div>

              {/* GKG utk diolah */}
              <div style={{ textAlign: "center", padding: "8px 6px", background: C.amberD, borderRadius: 8, border: `1px solid ${C.amber}33`, minWidth: 70 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: C.amber }}>GKG Olah</div>
                <div style={{ fontSize: 9, fontWeight: 800, color: C.amber, fontFamily: "'Space Mono',monospace" }}>{v.sG.toFixed(2)}%</div>
              </div>

              <div style={{ color: C.t3, fontSize: 10 }}>→</div>

              {/* Penggilingan */}
              <div style={{ textAlign: "center", padding: "6px", minWidth: 60 }}>
                <div style={{ fontSize: 8, color: C.purple }}>×{v.rSKGB.toFixed(2)}%</div>
                <div style={{ fontSize: 7, color: C.t3 }}>rendemen<br/>SKGB</div>
              </div>

              <div style={{ color: C.t3, fontSize: 10 }}>→</div>

              {/* Beras */}
              <div style={{ textAlign: "center", padding: "8px 6px", background: C.purpleD, borderRadius: 8, border: `1px solid ${C.purple}33`, minWidth: 60 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: C.purple }}>Beras</div>
                <div style={{ fontSize: 9, fontWeight: 800, color: C.purple, fontFamily: "'Space Mono',monospace" }}>{(v.sG/100*v.rSKGB).toFixed(2)}%</div>
              </div>

              <div style={{ color: C.t3, fontSize: 10 }}>→</div>

              {/* Susut beras */}
              <div style={{ textAlign: "center", padding: "6px", minWidth: 60 }}>
                <div style={{ fontSize: 8, color: C.red }}>−{(100 - v.sB).toFixed(2)}%</div>
                <div style={{ fontSize: 7, color: C.t3, lineHeight: 1.3 }}>susut 2,50%<br/>pakan 0,17%<br/>industri 0,66%</div>
              </div>

              <div style={{ color: C.t3, fontSize: 10 }}>→</div>

              {/* Beras Pangan */}
              <div style={{ textAlign: "center", padding: "8px 6px", background: C.greenD, borderRadius: 8, border: `1px solid ${C.green}33`, minWidth: 70 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: C.green }}>Beras Pangan</div>
                <div style={{ fontSize: 11, fontWeight: 800, color: C.green, fontFamily: "'Space Mono',monospace" }}>{(m.rE*100).toFixed(2)}%</div>
              </div>
            </div>

            <div style={{ fontSize: 8.5, color: C.t3, textAlign: "center", marginTop: 8, fontStyle: "italic" }}>
              Sumber: Alur Konversi Gabah Menjadi Beras — BPS / Sensus Ekonomi 2026 (SKGB 2018 & NBM Kementan)
            </div>
          </div>

          <Narasi>Dengan memasukkan data 2025:</Narasi>

          <TexBlock
            tex={String.raw`P_{\text{beras}} = ${v.A.toFixed(2)} \text{ jt ha} \times ${v.Y.toFixed(2)} \text{ ton/ha} \times ${(m.rE*100).toFixed(2)}\%`}
            resultTex={String.raw`= \boxed{${m.pB.toFixed(2)} \text{ juta ton beras}}`}
            color={C.green}
          />

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
            <Met title="Luas Panen" value={v.A.toFixed(2)} unit="jt ha" color={C.cyan} icon="📐" src="luasPanen25" note="Naik 12,69% dari 2024" />
            <Met title="Yield GKG" value={v.Y.toFixed(2)} unit="ton/ha" color={C.amber} icon="🌱" src="luasPanen25" note="Hanya naik 0,6% YoY" />
            <Met title="Produksi Beras" value={m.pB.toFixed(2)} unit="jt ton" color={C.green} icon="🍚" src="prodBPS" note="Rekor tertinggi!" />
          </div>

          <Callout color={C.amber} icon="⚠️" title="Kenapa produksi 2025 melonjak 13,3%?">
            Hampir seluruhnya dari <strong>ekspansi luas panen (+12,69%)</strong>, bukan peningkatan produktivitas (+0,6%). La Niña memberi curah hujan melimpah → petani bisa tanam lebih awal dan lebih sering. Artinya: <strong>lonjakan ini bersifat siklikal (tergantung cuaca), bukan struktural</strong>.
          </Callout>

          <Callout color={C.cyan} icon="🔬" title="Kalibrasi Model vs Data Riil BPS">
            <strong>BPS Angka Tetap (2 Feb 2026):</strong> A = 11,32 jt ha · GKG = 60,21 jt ton · P_beras = 34,69 jt ton <Src k="prodBPS" /><br />
            <strong>Model dashboard ini:</strong> A = {v.A.toFixed(2)} · GKG = {m.gkg.toFixed(2)} · P_beras = {m.pB.toFixed(2)} jt ton<br />
            <strong>Selisih:</strong> {Math.abs(m.pB - 34.69).toFixed(3)} jt ton ({(Math.abs(m.pB - 34.69) / 34.69 * 100).toFixed(2)}%) — {Math.abs(m.pB - 34.69) < 0.1 ? "✅ terkalibrasi baik" : "⚠️ perlu dicek ulang parameter"}
          </Callout>
        </Box>

        {/* ② RANKING & TREN BULANAN PROVINSI */}
        <Box title="② Ranking Provinsi & Tren Bulanan Produksi" icon="📊">
          <Narasi>
            Produksi beras Indonesia <strong>sangat terkonsentrasi</strong> — 3 provinsi Jawa (Jatim, Jateng, Jabar) menyumbang <strong>~50% produksi nasional</strong>. Dan produksi <strong>berfluktuasi tajam setiap bulan</strong> mengikuti musim tanam, dengan puncak panen di Maret-April.
          </Narasi>

          {/* Ranking Top-10 */}
          <div style={{ fontSize: 13, fontWeight: 700, color: C.cyan, margin: "10px 0 6px" }}>🏆 Top-10 Provinsi Penghasil Padi 2024 (juta ton GKG)</div>
          <div style={{ background: C.card2, borderRadius: 10, padding: "14px 10px", marginBottom: 12 }}>
            {PROV_RANK_2024.map((p, i) => {
              const maxProd = PROV_RANK_2024[0].p24;
              const pct = (p.p24 / maxProd) * 100;
              const delta = p.p24 - p.p23;
              const deltaPct = (delta / p.p23 * 100);
              const col = i < 3 ? C.cyan : i < 5 ? C.green : i < 8 ? C.amber : C.purple;
              const productivity = p.p24 / p.luas24;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: i < 9 ? `1px solid ${C.bdr}` : "none" }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: C.t3, width: 22, textAlign: "right" }}>{i + 1}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 3 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: C.t1 }}>{p.nama}</span>
                      <span style={{ fontSize: 11, fontWeight: 800, color: col, fontFamily: "'Space Mono',monospace" }}>{p.p24.toFixed(2)}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ flex: 1, height: 7, background: C.bdr, borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: col, transition: "width 0.4s" }} />
                      </div>
                      <span style={{ fontSize: 8.5, color: delta >= 0 ? C.green : C.red, fontFamily: "'Space Mono',monospace", minWidth: 45, textAlign: "right" }}>
                        {delta >= 0 ? "+" : ""}{deltaPct.toFixed(1)}% YoY
                      </span>
                      <span style={{ fontSize: 8.5, color: C.t3, fontFamily: "'Space Mono',monospace", minWidth: 55, textAlign: "right" }}>
                        {productivity.toFixed(2)} t/ha
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: 10, padding: "8px 10px", background: C.cyanD, borderRadius: 6, fontSize: 10, color: C.t2, lineHeight: 1.6 }}>
              <strong style={{ color: C.cyan }}>Jawa trio (Jatim + Jateng + Jabar) = {(PROV_RANK_2024.slice(0,3).reduce((s,x) => s + x.p24, 0)).toFixed(2)} jt ton GKG</strong> = {(PROV_RANK_2024.slice(0,3).reduce((s,x) => s + x.p24, 0) / 53.14 * 100).toFixed(0)}% produksi nasional 2024. Hilangnya sawah Jawa = krisis pangan langsung.
            </div>
          </div>

          {/* Tren Bulanan Nasional */}
          <div style={{ fontSize: 13, fontWeight: 700, color: C.green, margin: "10px 0 6px" }}>📈 Tren Produksi Bulanan Nasional (2023-2025)</div>
          <Narasi>
            Produksi padi Indonesia <strong>tidak merata sepanjang tahun</strong> — puncaknya di Maret-April (panen utama), lembah di Januari dan Desember. Perhatikan <strong style={{ color: C.cyan }}>Maret 2025</strong>: produksi melonjak ke 12,82 jt ton GKG (+52% dari 2024), didorong La Niña yang memungkinkan tanam lebih awal <Src k="prodBPS" />.
          </Narasi>

          <div style={{ background: C.card2, borderRadius: 10, padding: "14px 12px", marginBottom: 10 }}>
            {(() => {
              const allVals = [...MONTHLY_PROD["2023"], ...MONTHLY_PROD["2024"], ...MONTHLY_PROD["2025"]];
              const maxV = Math.max(...allVals) * 1.08;
              const W = 680, H = 220, pad = { t: 15, r: 10, b: 40, l: 35 };
              const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
              const xStep = iw / 11;
              const yScale = (v) => pad.t + ih - (v / maxV) * ih;
              const xScale = (i) => pad.l + i * xStep;
              const years = [
                { key: "2023", col: C.purple, dash: "4,3" },
                { key: "2024", col: C.amber, dash: "4,3" },
                { key: "2025", col: C.cyan, dash: "" },
              ];
              return (
                <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", display: "block" }}>
                  {/* Grid horizontal */}
                  {[0, 3, 6, 9, 12].map(v => (
                    <g key={v}>
                      <line x1={pad.l} y1={yScale(v)} x2={W - pad.r} y2={yScale(v)} stroke={C.bdr} strokeDasharray="2,3" strokeWidth="0.5" />
                      <text x={pad.l - 5} y={yScale(v) + 3} fontSize="9" fill={C.t3} textAnchor="end" fontFamily="'Space Mono',monospace">{v}</text>
                    </g>
                  ))}
                  {/* Y-axis label */}
                  <text x={5} y={pad.t - 5} fontSize="8.5" fill={C.t3} fontWeight="600">juta ton GKG</text>

                  {/* Lines per year */}
                  {years.map(yr => {
                    const points = MONTHLY_PROD[yr.key].map((v, i) => `${xScale(i)},${yScale(v)}`).join(" ");
                    return (
                      <g key={yr.key}>
                        <polyline points={points} fill="none" stroke={yr.col} strokeWidth="2" strokeDasharray={yr.dash} />
                        {MONTHLY_PROD[yr.key].map((v, i) => (
                          <circle key={i} cx={xScale(i)} cy={yScale(v)} r={yr.key === "2025" ? 3.5 : 2.5} fill={yr.col}>
                            <title>{`${yr.key} ${MONTHLY_PROD.labels[i]}: ${v.toFixed(2)} jt ton GKG`}</title>
                          </circle>
                        ))}
                      </g>
                    );
                  })}

                  {/* X-axis labels */}
                  {MONTHLY_PROD.labels.map((m, i) => (
                    <text key={i} x={xScale(i)} y={H - pad.b + 15} fontSize="9.5" fill={C.t2} textAnchor="middle">{m}</text>
                  ))}

                  {/* Annotation: puncak Maret 2025 */}
                  <g>
                    <line x1={xScale(2)} y1={yScale(MONTHLY_PROD["2025"][2])} x2={xScale(2) + 30} y2={yScale(MONTHLY_PROD["2025"][2]) - 20} stroke={C.cyan} strokeWidth="0.8" />
                    <text x={xScale(2) + 35} y={yScale(MONTHLY_PROD["2025"][2]) - 17} fontSize="9" fill={C.cyan} fontWeight="700">Puncak: 12,82 jt</text>
                    <text x={xScale(2) + 35} y={yScale(MONTHLY_PROD["2025"][2]) - 7} fontSize="8" fill={C.t3}>La Niña boost</text>
                  </g>

                  {/* Legend */}
                  <g transform={`translate(${W - 130}, ${pad.t + 5})`}>
                    {years.map((yr, i) => (
                      <g key={yr.key} transform={`translate(0, ${i * 14})`}>
                        <line x1={0} y1={0} x2={20} y2={0} stroke={yr.col} strokeWidth="2" strokeDasharray={yr.dash} />
                        <circle cx={10} cy={0} r="3" fill={yr.col} />
                        <text x={26} y={3} fontSize="10" fill={C.t2} fontWeight={yr.key === "2025" ? "700" : "500"}>{yr.key}</text>
                      </g>
                    ))}
                  </g>
                </svg>
              );
            })()}

            <div style={{ fontSize: 9.5, color: C.t3, marginTop: 6, textAlign: "center", fontStyle: "italic" }}>
              Sumber: BPS Berita Resmi Statistik (BRS) bulanan — data hasil Survei Kerangka Sampel Area (KSA)
            </div>
          </div>

          <Callout color={C.amber} icon="🔍" title="Insight: Siklus Musim Tanam Indonesia">
            Produksi padi mengikuti <strong>3 subround musim tanam</strong>:<br/>
            • <strong style={{ color: C.cyan }}>Jan-Apr (MT-I, musim hujan)</strong>: panen raya — 40-50% produksi tahunan<br/>
            • <strong style={{ color: C.green }}>Mei-Ags (MT-II, gadu)</strong>: panen kedua — 30-35%<br/>
            • <strong style={{ color: C.amber }}>Sep-Des (MT-III, kering)</strong>: panen kecil — 20-25%<br/><br/>
            Ini berarti <strong>risiko pangan terbesar di Januari-Februari</strong> (stok nasional terdepresi menunggu panen Maret). Kalau panen Maret gagal (hama, banjir, kekeringan), defisit langsung terasa.
          </Callout>
        </Box>

        {/* ③ HISTORIS LAHAN SAWAH */}
        <Box title="③ Historis Lahan Sawah Nasional" icon="📉">
          <Narasi>
            Luas baku sawah Indonesia <strong>terus menyusut</strong> meski dengan fluktuasi akibat revisi metode BPN-BPS. Antara 2019–2024, hilang <strong>80.000 hektare</strong> (netto, setelah cetak sawah baru) <Src k="kompasAdu" />.
          </Narasi>

          {/* Historical Chart */}
          <div style={{ background: C.card2, borderRadius: 10, padding: "14px 10px", marginBottom: 10 }}>
            <div style={{ fontSize: 10, color: C.t3, fontWeight: 700, marginBottom: 10, textAlign: "center" }}>
              Luas Baku Sawah Nasional (juta ha) — 2015 sampai 2024
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 140, padding: "0 10px" }}>
              {LBS_HISTORY.map((h, i) => {
                const maxL = 8.5;
                const isLatest = h.tahun === 2024;
                return (
                  <div key={i} style={{ flex: 1, textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                    <div style={{ fontSize: 9.5, fontWeight: 700, color: isLatest ? C.red : C.t2, fontFamily: "'Space Mono',monospace" }}>{h.luas.toFixed(2)}</div>
                    <div style={{
                      height: (h.luas / maxL) * 100, background: isLatest ? `linear-gradient(180deg,${C.red},${C.red}55)` : `linear-gradient(180deg,${C.cyan}77,${C.cyan}22)`,
                      borderRadius: "4px 4px 0 0", margin: "2px auto 0", width: "70%", transition: "height 0.4s",
                      border: isLatest ? `1px solid ${C.red}` : "none",
                    }} />
                    <div style={{ fontSize: 9, color: C.t3, marginTop: 3 }}>{h.tahun}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: 9, color: C.t3, marginTop: 10, textAlign: "center", fontStyle: "italic" }}>
              Catatan: Data 2015-2017 dari Kementan (metode lama); 2018-2024 dari BPN+BPS (hasil reevaluasi geospasial SK BPN)
            </div>
          </div>

          {/* Data table historical */}
          <div style={{ background: C.card2, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: "10px", marginBottom: 10 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10.5 }}>
              <thead>
                <tr style={{ color: C.t3, textAlign: "left", borderBottom: `1px solid ${C.bdr}` }}>
                  <th style={{ padding: "6px 4px" }}>Tahun</th>
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Luas (jt ha)</th>
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Δ YoY</th>
                  <th style={{ padding: "6px 4px" }}>Sumber</th>
                </tr>
              </thead>
              <tbody>
                {LBS_HISTORY.map((h, i) => {
                  const prev = i > 0 ? LBS_HISTORY[i-1].luas : null;
                  const delta = prev !== null ? h.luas - prev : null;
                  return (
                    <tr key={i} style={{ borderBottom: i < LBS_HISTORY.length - 1 ? `1px solid ${C.bdr}` : "none" }}>
                      <td style={{ padding: "6px 4px", color: C.t1, fontFamily: "'Space Mono',monospace" }}>{h.tahun}</td>
                      <td style={{ padding: "6px 4px", textAlign: "right", fontFamily: "'Space Mono',monospace", color: C.cyan, fontWeight: 700 }}>{h.luas.toFixed(2)}</td>
                      <td style={{ padding: "6px 4px", textAlign: "right", fontFamily: "'Space Mono',monospace", color: delta > 0 ? C.green : delta < 0 ? C.red : C.t3 }}>
                        {delta !== null ? `${delta > 0 ? "+" : ""}${delta.toFixed(2)}` : "—"}
                      </td>
                      <td style={{ padding: "6px 4px", color: C.t3, fontSize: 9.5 }}>{h.sumber}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <Callout color={C.red} icon="⚠️" title="Adu Balap: Konversi vs Cetak Sawah">
            Pemerintah sedang berupaya mengejar ketertinggalan ini lewat <strong>program cetak sawah 750 ribu ha pada 2025</strong> <Src k="kompasAdu" />. Tapi faktanya:<br/>
            • Konversi lahan: <strong style={{ color: C.red }}>~96.500 ha/tahun</strong><br/>
            • Cetak sawah baru (realisasi historis): <strong style={{ color: C.amber }}>20.000–30.000 ha/tahun</strong><br/>
            • Butuh <strong>≥5 tahun</strong> untuk sawah baru di lahan gambut mencapai produktivitas sawah irigasi Jawa<br/><br/>
            Kualitas &gt; kuantitas: mempertahankan 1 ha sawah irigasi Jawa (5,65 ton/ha × 2 tanam) = 3–4 ha cetak sawah baru di luar Jawa (2,5–3 ton/ha × 1 tanam).
          </Callout>
        </Box>

        {/* ④ DEKOMPOSISI JENIS SAWAH */}
        <Box title="④ Dari Mana Datangnya 34,69 Juta Ton Itu?" icon="🏞️">
          <Narasi>
            Sekarang kita sudah tahu <strong>total produksi beras Indonesia 2025 = 34,69 jt ton</strong>. Tapi dari mana persisnya? Indonesia punya <strong>4 jenis sawah utama</strong> dengan karakteristik dan produktivitas yang sangat berbeda.
          </Narasi>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
            {[
              { nama: "Irigasi", icon: "💧", warna: C.cyan, desc: "Teknis/semi/sederhana — dengan saluran air" },
              { nama: "Tadah Hujan", icon: "🌧️", warna: C.amber, desc: "Mengandalkan curah hujan, rentan kekeringan" },
              { nama: "Pasang Surut", icon: "🌊", warna: C.purple, desc: "Sawah rawa pesisir, dipengaruhi pasang laut" },
              { nama: "Lebak", icon: "🏞️", warna: C.green, desc: "Sawah rawa pedalaman, genangan musiman" },
            ].map((s, i) => (
              <div key={i} style={{ padding: "10px 12px", background: C.card2, borderRadius: 8, border: `1px solid ${s.warna}33`, borderLeft: `3px solid ${s.warna}` }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: s.warna }}>{s.icon} {s.nama}</div>
                <div style={{ fontSize: 9.5, color: C.t3, lineHeight: 1.5, marginTop: 2 }}>{s.desc}</div>
              </div>
            ))}
          </div>

          <Narasi>
            Data terbaru yang publik tersedia (Mulyani dkk. 2022, basis LBS 2019) menunjukkan <strong>proporsi kontribusi produksi</strong> dari tiap jenis sawah. Proporsi ini relatif stabil dari tahun ke tahun karena bergantung pada infrastruktur fisik sawah itu sendiri. Jadi kita bisa "memecah" total BPS 2025 menjadi:
          </Narasi>

          {/* Dekomposisi Table */}
          <div style={{ background: C.card2, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: "12px", marginBottom: 10, overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
              <thead>
                <tr style={{ color: C.t3, textAlign: "left", borderBottom: `1px solid ${C.bdr}` }}>
                  <th style={{ padding: "6px 4px" }}>Jenis Sawah</th>
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Luas LBS</th>
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Share Luas</th>
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Share Produksi</th>
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Beras 2025</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { nama: "Irigasi",      luas: 4.11, shareL: 55, shareP: 67.5, col: C.cyan,   icon: "💧" },
                  { nama: "Tadah Hujan",  luas: 2.17, shareL: 29, shareP: 27.5, col: C.amber,  icon: "🌧️" },
                  { nama: "Pasang Surut", luas: 0.80, shareL: 11, shareP: 3.5,  col: C.purple, icon: "🌊" },
                  { nama: "Lebak",        luas: 0.36, shareL: 5,  shareP: 1.5,  col: C.green,  icon: "🏞️" },
                ].map((j, i) => {
                  const beras = m.pB * (j.shareP / 100);
                  return (
                    <tr key={i} style={{ borderBottom: i < 3 ? `1px solid ${C.bdr}` : "none" }}>
                      <td style={{ padding: "8px 4px", color: j.col, fontWeight: 700 }}>{j.icon} {j.nama}</td>
                      <td style={{ padding: "8px 4px", textAlign: "right", fontFamily: "'Space Mono',monospace", color: C.t2 }}>{j.luas.toFixed(2)} jt ha</td>
                      <td style={{ padding: "8px 4px", textAlign: "right", fontFamily: "'Space Mono',monospace", color: C.t3, fontSize: 10 }}>{j.shareL}%</td>
                      <td style={{ padding: "8px 4px", textAlign: "right", fontFamily: "'Space Mono',monospace", color: j.col, fontSize: 10, fontWeight: 700 }}>{j.shareP}%</td>
                      <td style={{ padding: "8px 4px", textAlign: "right", fontFamily: "'Space Mono',monospace", color: j.col, fontWeight: 800 }}>{beras.toFixed(2)} jt</td>
                    </tr>
                  );
                })}
                <tr style={{ borderTop: `2px solid ${C.bdr}`, background: C.bdr + "33" }}>
                  <td style={{ padding: "8px 4px", fontWeight: 800, color: C.t1 }}>TOTAL</td>
                  <td style={{ padding: "8px 4px", textAlign: "right", fontFamily: "'Space Mono',monospace", color: C.t1, fontWeight: 800 }}>7,44 jt ha</td>
                  <td style={{ padding: "8px 4px", textAlign: "right", color: C.t3, fontSize: 10 }}>100%</td>
                  <td style={{ padding: "8px 4px", textAlign: "right", color: C.t3, fontSize: 10 }}>100%</td>
                  <td style={{ padding: "8px 4px", textAlign: "right", fontFamily: "'Space Mono',monospace", color: C.green, fontWeight: 800 }}>{m.pB.toFixed(2)} jt</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Visual bar: Share Luas vs Share Produksi */}
          <div style={{ background: C.card2, borderRadius: 10, padding: "12px", marginBottom: 10 }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: C.t2, marginBottom: 8, textAlign: "center" }}>
              Share Luas vs Share Produksi — Timpang!
            </div>
            {[
              { nama: "Irigasi",      shareL: 55, shareP: 67.5, col: C.cyan },
              { nama: "Tadah Hujan",  shareL: 29, shareP: 27.5, col: C.amber },
              { nama: "Pasang Surut", shareL: 11, shareP: 3.5,  col: C.purple },
              { nama: "Lebak",        shareL: 5,  shareP: 1.5,  col: C.green },
            ].map((j, i) => (
              <div key={i} style={{ marginBottom: i < 3 ? 10 : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 3 }}>
                  <span style={{ color: C.t1, fontWeight: 600 }}>{j.nama}</span>
                  <span style={{ color: C.t3, fontFamily: "'Space Mono',monospace" }}>Luas {j.shareL}% → Prod {j.shareP}%</span>
                </div>
                <div style={{ display: "flex", gap: 3, height: 14 }}>
                  <div style={{ flex: j.shareL, background: `${j.col}55`, borderRadius: "3px 0 0 3px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: C.t1, fontWeight: 700 }}>L:{j.shareL}%</div>
                  <div style={{ flex: j.shareP, background: j.col, borderRadius: "0 3px 3px 0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: "#000", fontWeight: 800 }}>P:{j.shareP}%</div>
                </div>
              </div>
            ))}
          </div>

          <Callout color={C.cyan} icon="💡" title="Insight Kritis: Irigasi 55% lahan → 67,5% produksi">
            Sawah irigasi <strong>hanya 55% dari luas sawah</strong> Indonesia, tapi menyumbang <strong>67,5% produksi</strong>. Artinya 1 hektare irigasi = <strong>~2× lipat output</strong> sawah rawa. Kenapa? Karena irigasi bisa tanam 2-3× setahun dengan yield tinggi, sementara sawah rawa cuma 1×.<br/><br/>
            <strong>Implikasi kebijakan:</strong> Kehilangan 1 ha sawah irigasi di Jawa (konversi ke perumahan) <strong>TIDAK bisa digantikan</strong> oleh 1 ha cetak sawah baru di lahan rawa Kalimantan. Perlu ~3 ha rawa baru untuk mengganti output 1 ha irigasi yang hilang.
          </Callout>

          <Callout color={C.amber} icon="📝" title="Catatan Data">
            Breakdown per jenis sawah di atas pakai proporsi kontribusi dari <strong>Mulyani dkk. 2022</strong> (Jurnal Sumberdaya Lahan) dan <strong>Wahyunto & Widiastuti</strong> (Litbang Pertanian) <Src k="mulyani" />. BPS & Kementan <strong>belum publish</strong> breakdown per jenis sawah untuk 2025 secara resmi. Proporsi kontribusi relatif stabil tahunan karena bergantung infrastruktur fisik, jadi dekomposisi ini cukup akurat untuk analisis kebijakan.
          </Callout>
        </Box>

        {/* ⑤ DEMAND */}
        <Box title="⑤ Berapa Banyak Beras yang Kita Butuhkan?" icon="🍚">
          <Narasi>
            Kebutuhan beras nasional dihitung dari jumlah penduduk dikali konsumsi per kapita. Tapi <strong style={{ color: C.red }}>pertanyaan krusialnya: konsumsi versi siapa?</strong>
          </Narasi>

          <TexBlock
            tex={String.raw`D = \underbrace{N}_{\text{penduduk}} \times \underbrace{k}_{\substack{\text{konsumsi} \\ \text{per kapita}}}`}
            explain="N = total penduduk Indonesia · k = berapa kg beras dikonsumsi per orang per tahun"
          />

          <Narasi>
            Ada <strong>dua versi</strong> yang menghasilkan angka sangat berbeda. Pilih salah satu untuk melihat dampaknya pada seluruh analisis:
          </Narasi>

          <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
            {[
              { id: "bps", label: "BPS/Bapanas", desc: "Neraca pangan: konsumsi + MBG + institusional", val: v.dB.toFixed(2), col: C.green, sk: "dBapanas" },
              { id: "usda", label: "USDA", desc: "Total: makan + waste + industri + pakan", val: v.dU.toFixed(1), col: C.red, sk: "dUSDA" },
            ].map(x => (
              <button key={x.id} onClick={() => setDMode(x.id)} style={{
                flex: 1, padding: "12px 8px", borderRadius: 10, cursor: "pointer", textAlign: "center",
                background: dMode === x.id ? (x.id === "bps" ? C.greenD : C.redD) : C.card2,
                border: `2px solid ${dMode === x.id ? x.col : C.bdr}`, transition: "all 0.2s",
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: x.col }}>{x.label}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: x.col, fontFamily: "'Space Mono',monospace", marginTop: 3 }}>{x.val} <span style={{ fontSize: 9 }}>jt ton</span></div>
                <div style={{ fontSize: 9, color: C.t3, marginTop: 2 }}>{x.desc}</div>
                <div style={{ marginTop: 3 }}><Src k={x.sk} /></div>
              </button>
            ))}
          </div>

          {dMode === "bps" ? (
            <TexBlock tex={String.raw`D_{\text{BPS}} = \text{Neraca Pangan Bapanas (per provinsi)}`}
              resultTex={String.raw`= \boxed{${v.dB.toFixed(2)} \text{ juta ton}}`} color={C.green}
              explain={`Angka langsung dari Bapanas — dihitung per provinsi, mencakup konsumsi rumah tangga, makan luar, program MBG, dan kebutuhan institusional. Per kapita = ${m.kBPS.toFixed(1)} kg/kapita/tahun.`} />
          ) : (
            <TexBlock tex={String.raw`D_{\text{USDA}} = \text{food} + \text{feed} + \text{seed} + \text{waste} + \text{industrial}`}
              resultTex={String.raw`= \boxed{${v.dU.toFixed(1)} \text{ juta ton}}`} color={C.red}
              explain="USDA menghitung 'consumption' sebagai total utilization — semua beras yang dibutuhkan negara, termasuk yang hilang di rantai pasok (12,7–20,1% menurut riset)." />
          )}

          <Callout color={C.red} icon="🔑" title={`Ke mana ${(v.dU - v.dB).toFixed(1)} juta ton selisihnya?`}>
            Post-harvest loss sepanjang rantai pasok: <strong>12,7–20,1%</strong> dari GKG <Src k="loss" /><br />
            Waste rumah tangga: <strong>2,7–3,2 kg/kapita/tahun</strong> (~0,8 jt ton nasional)<br />
            Benih, pakan ternak, penggunaan industri<br /><br />
            <strong>Bukti empiris:</strong> Jika BPS benar surplus pada 2023–2024, mengapa Indonesia mengimpor <strong>3,06 juta ton (2023)</strong> dan <strong>4,52 juta ton (2024)</strong>? <Src k="impor24" />
          </Callout>
        </Box>

        {/* ⑥ SSR */}
        <Box title="⑥ Self-Sufficiency Ratio (SSR)" icon="⚖️">
          <Narasi>
            SSR adalah <strong>rasio produksi terhadap kebutuhan</strong>. Ini indikator utama yang dipakai FAO dan USDA untuk menilai apakah suatu negara swasembada pangan. Jika SSR ≥ 100%, artinya produksi lebih besar dari kebutuhan (surplus). Jika SSR ≥ 120%, artinya punya <em>buffer cadangan</em> yang aman.
          </Narasi>

          <TexBlock
            tex={String.raw`\text{SSR} = \frac{P_{\text{beras}}}{D} \times 100\% = \frac{${m.pB.toFixed(2)}}{${m.d.toFixed(2)}}`}
            resultTex={String.raw`= \boxed{${(m.ssr*100).toFixed(1)}\%} \quad \text{(versi ${dMode.toUpperCase()})}`}
            color={m.ssr >= 1 ? C.green : C.red}
            explain={m.ssr >= 1.2 ? "✅ Swasembada dengan buffer cadangan" : m.ssr >= 1 ? "⚠️ Swasembada marginal — surplus tipis, rentan guncangan" : "❌ Defisit — produksi tidak cukup memenuhi kebutuhan total"}
          />

          <Narasi>Perhatikan perbedaan drastis tergantung versi konsumsi yang dipilih:</Narasi>

          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            <Gauge ssr={m.pB / v.dB} label="SSR versi BPS" />
            <Gauge ssr={m.pB / v.dU} label="SSR versi USDA" />
          </div>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
            <Met title="Produksi" value={m.pB.toFixed(2)} unit="jt ton" color={C.cyan} icon="🌾" />
            <Met title={`Demand (${dMode})`} value={m.d.toFixed(2)} unit="jt ton" color={dMode === "usda" ? C.red : C.green} icon="🍚" />
            <Met title="Margin" value={(m.margin >= 0 ? "+" : "") + m.margin.toFixed(2)} unit="jt ton" color={m.margin >= 0 ? C.green : C.red} icon={m.margin >= 0 ? "✅" : "❌"} />
          </div>

          {/* Historis */}
          <Narasi>
            Grafik di bawah menunjukkan <strong>produksi beras</strong> dan <strong>impor</strong> selama 6 tahun terakhir. Perhatikan: tahun 2023–2024 Indonesia mengimpor masif, lalu 2025 tiba-tiba produksi melonjak berkat La Niña.
          </Narasi>

          <div style={{ padding: "12px", background: C.card2, borderRadius: 10, marginBottom: 10 }}>
            <div style={{ fontSize: 10, color: C.t3, fontWeight: 700, marginBottom: 6 }}>Produksi Beras (juta ton) — <span style={{ color: C.red }}>merah = ada impor besar</span></div>
            <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 100 }}>
              {[...HIST, { y: "2025", p: m.pB, imp: 0 }].map((h, i) => {
                const isHigh = h.y === "2025";
                const hasImp = h.imp > 1;
                const barColor = isHigh ? C.cyan : hasImp ? "#dc2626" : "#4b5563";
                return (
                  <div key={i} style={{ flex: 1, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: isHigh ? C.cyan : hasImp ? C.red : C.t2, fontFamily: "'Space Mono',monospace" }}>{h.p.toFixed(1)}</div>
                    {h.imp > 0.5 && <div style={{ fontSize: 7.5, color: C.red, fontWeight: 700, marginBottom: 1 }}>+{h.imp.toFixed(1)} impor</div>}
                    <div style={{ height: (h.p / 40) * 70, background: barColor, borderRadius: "4px 4px 0 0", width: "75%", transition: "height 0.4s" }} />
                    <div style={{ fontSize: 8.5, color: C.t3, marginTop: 2 }}>{h.y}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Met title="Stok CBP Bulog" value="4,59" unit="jt ton" color={C.cyan} icon="📦" src="stok" note="Rekor tertinggi sepanjang sejarah" />
            <Met title="Harga Beras Mar'26" value="~15.200" unit="Rp/kg" color={C.amber} icon="💰" src="harga" note="Di atas HET Rp12.500" />
          </div>

          <Callout color={C.amber} icon="🤔" title="Kalau surplus, kenapa harga masih naik?">
            Harga beras di pasar tetap <strong>di atas HET (Rp12.500/kg)</strong> sepanjang 2024–2026, bahkan premium tembus Rp17.250/kg. Ini menunjukkan ada <strong>bottleneck distribusi</strong> — beras tersedia di gudang, tapi belum tentu tersedia dengan harga terjangkau di seluruh wilayah.
          </Callout>
        </Box>

        {/* ⑦ TEKANAN STRUKTURAL */}
        <Box title="⑦ Ancaman: Tekanan Struktural Tahunan" icon="⚠️">
          <Narasi>
            Bahkan jika 2025 surplus, Indonesia menghadapi <strong>dua tekanan permanen</strong> yang menggerogoti kapasitas produksi setiap tahun: <strong style={{ color: C.red }}>lahan sawah menyusut</strong> (jadi perumahan/industri) dan <strong style={{ color: C.amber }}>penduduk terus bertambah</strong>.
          </Narasi>

          <div style={{ fontSize: 12, fontWeight: 700, color: C.red, marginBottom: 4 }}>Tekanan 1: Lahan Hilang</div>
          <TexBlock
            tex={String.raw`\Delta P_{\text{hilang}} = \underbrace{(\text{konversi} - \text{cetak sawah})}_{\text{lahan hilang netto}} \times Y_{\text{GKG}} \times R_{\text{eff}}`}
            resultTex={String.raw`= (${v.konv.toFixed(0)} - ${v.cetak.toFixed(0)}) \text{ rb ha} \times ${v.Y.toFixed(2)} \times ${(m.rE*100).toFixed(1)}\% = \boxed{${(m.pL*1000).toFixed(0)} \text{ ribu ton/thn}}`}
            color={C.red}
            explain={`Setiap tahun, ${(v.konv-v.cetak).toFixed(0)} ribu hektare sawah hilang netto. Itu setara ${(m.pL*1000).toFixed(0)} ribu ton beras yang tidak bisa diproduksi lagi — selamanya.`}
          />

          <div style={{ fontSize: 12, fontWeight: 700, color: C.amber, marginBottom: 4, marginTop: 8 }}>Tekanan 2: Penduduk Bertambah</div>
          <TexBlock
            tex={String.raw`\Delta D_{\text{penduduk}} = N \times g \times k`}
            resultTex={String.raw`= ${v.N.toFixed(1)} \text{ jt} \times ${v.gP.toFixed(2)}\% \times ${m.kPerKap.toFixed(1)} \text{ kg} = \boxed{${(m.pA*1000).toFixed(0)} \text{ ribu ton/thn}}`}
            color={C.amber}
            explain={`Konsumsi per kapita (${dMode.toUpperCase()}) = ${m.kPerKap.toFixed(1)} kg/tahun. Setiap tahun Indonesia menambah ~${(v.N*v.gP/100).toFixed(1)} juta jiwa baru.`}
          />

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8, marginTop: 8 }}>
            <Met title="Lahan Hilang Netto" value={(v.konv - v.cetak).toFixed(1)} unit="rb ha/thn" color={C.red} icon="🏗️" src="konversi" note="Konversi ke permukiman & industri" />
            <Met title="Petani Gurem <0,5ha" value="60,84" unit="%" color={C.amber} icon="👨‍🌾" src="sensus" note="Naik dari 55,3% pada 2013" />
            <Met title="Biaya Produksi vs VN" value="2,4×" unit="lebih mahal" color={C.red} icon="💸" src="biaya" note="Rp4.079 vs Rp1.679/kg" />
          </div>

          <div style={{ padding: "14px", background: C.redD, borderRadius: 10, border: `1px solid ${C.red}22`, textAlign: "center", marginTop: 4 }}>
            <div style={{ fontSize: 9, color: C.t3, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Gabungan Tekanan Tahunan</div>
            <Tex display color={C.red}>{String.raw`\boxed{\Delta P_{\text{hilang}} + \Delta D_{\text{penduduk}} = ${(m.pr*1000).toFixed(0)} \text{ ribu ton/tahun}}`}</Tex>
            <div style={{ fontSize: 11, color: C.t2, marginTop: 6, lineHeight: 1.6 }}>
              Artinya: Indonesia butuh tambahan <strong style={{ color: C.red }}>{(m.pr * 1000).toFixed(0)} ribu ton beras setiap tahun</strong> hanya untuk <em>tidak mundur</em>. Tanpa peningkatan produktivitas, surplus hari ini bisa jadi defisit beberapa tahun lagi.
            </div>
          </div>
        </Box>

        {/* ⑧ SOLUSI */}
        <Box title="⑧ Solusi: Apa yang Harus Dilakukan?" icon="🔧">
          <Narasi>
            Kabar baiknya: ada solusi <strong>yang sudah terbukti efektif di negara lain</strong>. Berikut dua solusi utama yang bisa dihitung dampaknya.
          </Narasi>

          <div style={{ fontSize: 13, fontWeight: 700, color: C.green, marginBottom: 4 }}>🏆 Solusi #1: Kurangi Post-Harvest Loss (Quick Win!)</div>
          <Narasi>
            Indonesia kehilangan <strong>12,7–20,1%</strong> gabah di rantai pasok — mulai dari panen, pengeringan, penyimpanan, hingga distribusi <Src k="loss" />. Vietnam dan Thailand hanya kehilangan ~8%. Jika kita bisa menurunkan loss ke level mereka:
          </Narasi>
          <TexBlock
            tex={String.raw`\text{Beras diselamatkan} = \text{GKG} \times (L_{\text{now}} - L_{\text{target}}) \times R_{\text{SKGB}}`}
            resultTex={String.raw`= ${m.gkg.toFixed(1)} \times (${v.lN}\% - ${v.lT}\%) \times ${v.rSKGB.toFixed(1)}\% = \boxed{${m.lR.toFixed(2)} \text{ juta ton!}}`}
            color={C.green}
            explain="Ini beras yang SUDAH DIPRODUKSI tapi hilang sebelum sampai ke piring. Tidak perlu cetak sawah baru — cukup perbaiki infrastruktur pascapanen."
          />
          <div style={{ padding: "12px", background: C.greenD, borderRadius: 8, border: `1px solid ${C.green}22`, textAlign: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: C.green, fontFamily: "'Space Mono',monospace" }}>{m.lR.toFixed(2)} jt ton bisa diselamatkan</div>
            <div style={{ fontSize: 11, color: C.t2, marginTop: 4, lineHeight: 1.5 }}>
              {m.lR >= Math.abs(m.pB - v.dU)
                ? <>✅ <strong>Cukup menutup seluruh defisit USDA</strong> ({Math.abs(m.pB - v.dU).toFixed(2)} jt ton). Kita sudah tanam cukup — masalahnya di rantai pasok!</>
                : <>⚠️ Belum cukup menutup defisit USDA ({Math.abs(m.pB - v.dU).toFixed(2)} jt ton) — perlu dikombinasi dengan solusi lain.</>}
            </div>
          </div>

          <div style={{ fontSize: 13, fontWeight: 700, color: C.cyan, marginBottom: 4 }}>📈 Solusi #2: Naikkan Produktivitas (Tutup Yield Gap)</div>
          <Narasi>
            Indonesia punya <strong>yield gap &gt;40%</strong> — potensi produktivitas 7–10 ton/ha di lahan mineral beririgasi, tapi aktual hanya ~5,3 ton/ha. Dengan varietas unggul, pemupukan presisi, dan irigasi teknis, yield bisa naik secara bertahap.
          </Narasi>
          <TexBlock
            tex={String.raw`\frac{\Delta P}{\text{tahun}} = A \times \Delta Y \times R_{\text{eff}} = ${v.A.toFixed(2)} \times ${v.dY.toFixed(2)} \times ${(m.rE*100).toFixed(1)}\%`}
            resultTex={String.raw`= \boxed{${(m.yA * 1000).toFixed(0)} \text{ ribu ton tambahan per tahun}}`}
            color={C.cyan}
            explain={`Setiap kenaikan ${v.dY.toFixed(2)} ton/ha/tahun menghasilkan ${(m.yA*1000).toFixed(0)} ribu ton beras tambahan. Tren historis hanya 0,04/thn — perlu dipercepat 3× lipat.`}
          />

          <Narasi><strong>Ranking solusi berdasarkan ROI (Return on Investment):</strong></Narasi>
          <div style={{ padding: "12px", background: C.card2, borderRadius: 10, border: `1px solid ${C.bdr}` }}>
            {[
              { n: "Kurangi Post-Harvest Loss", roi: "~280%", c: C.green, v: `+${m.lR.toFixed(2)} jt ton`, d: "Perbaiki dryer, gudang, rantai distribusi" },
              { n: "Konsolidasi Lahan Petani", roi: "~183%", c: C.cyan, v: "hemat Rp55T biaya", d: "Gabung lahan gurem → koperasi besar, mekanisasi" },
              { n: "Food Estate (realistis)", roi: "~118%", c: C.amber, v: "+6,8 jt ton", d: "Cetak sawah baru 4 jt ha, tapi yield gambut hanya 59% target" },
              { n: "Tutup Yield Gap", roi: "~47%/thn", c: C.purple, v: `+${(m.yA*1000).toFixed(0)} rb ton/thn`, d: "Varietas unggul, SRI, pemupukan presisi" },
            ].map((x, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: i < 3 ? `1px solid ${C.bdr}` : "none" }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: C.t3, width: 20, textAlign: "center" }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.t1 }}>{x.n}</div>
                  <div style={{ fontSize: 10, color: x.c }}>{x.v}</div>
                  <div style={{ fontSize: 9, color: C.t3, fontStyle: "italic" }}>{x.d}</div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: x.c, fontFamily: "'Space Mono',monospace", textAlign: "right" }}>{x.roi}</div>
              </div>
            ))}
          </div>
        </Box>

        {/* ⑨ PROYEKSI */}
        <Box title={`⑨ Proyeksi ${v.h} Tahun ke Depan (${2025 + v.h})`} icon="📈">
          <Narasi>
            Bagaimana kondisi beras Indonesia <strong>{v.h} tahun ke depan ({2025 + v.h})</strong>? Untuk menjawabnya, kita perlu memproyeksikan <strong>dua hal</strong>: berapa produksi masa depan (supply) dan berapa kebutuhan masa depan (demand).
          </Narasi>

          <div style={{ fontSize: 13, fontWeight: 700, color: C.cyan, marginBottom: 4 }}>Sisi Supply: Produksi Masa Depan</div>
          <Narasi>
            Produksi beras di masa depan dipengaruhi dua kekuatan yang berlawanan: <strong style={{ color: C.red }}>lahan sawah menyusut</strong> setiap tahun (karena konversi ke permukiman), tapi <strong style={{ color: C.green }}>produktivitas naik</strong> berkat teknologi dan varietas baru. Rumusnya:
          </Narasi>

          <TexBlock
            tex={String.raw`P(n) = \Big[\underbrace{A_0 - \Delta_{\text{lahan}} \cdot n}_{\text{luas panen menyusut}}\Big] \times \Big[\underbrace{Y_0 + \Delta Y \cdot n}_{\text{yield naik bertahap}}\Big] \times R_{\text{eff}}`}
            explain={`Artinya: setiap tahun luas panen berkurang ${(m.nL*1000).toFixed(0)} ribu ha (lahan hilang netto), tapi yield naik ΔY ton/ha. Setelah ${v.h} tahun: luas panen = ${v.A.toFixed(2)} − ${(m.nL*1000).toFixed(0)/1000} × ${v.h} = ${m.aF.toFixed(3)} jt ha`}
          />

          <Narasi>
            Perbedaan <strong>3 skenario</strong> terletak pada seberapa cepat yield naik (ΔY):
          </Narasi>

          <div style={{ padding: "10px 12px", background: C.card2, borderRadius: 8, marginBottom: 12, fontSize: 11, color: C.t2, lineHeight: 1.7 }}>
            <div><strong style={{ color: C.red }}>Skenario A:</strong> ΔY = 0,04 ton/ha/thn (tren historis, tanpa reformasi)</div>
            <div style={{ marginLeft: 12, fontSize: 10, color: C.t3 }}>→ Y({2025+v.h}) = {v.Y.toFixed(2)} + 0,04 × {v.h} = {(v.Y + 0.04*v.h).toFixed(2)} → P = {m.aF.toFixed(2)} × {(v.Y + 0.04*v.h).toFixed(2)} × {(m.rE*100).toFixed(1)}% = <strong style={{ color: C.red }}>{m.bau.toFixed(2)} jt ton</strong></div>
            <div style={{ marginTop: 4 }}><strong style={{ color: C.amber }}>Skenario B:</strong> ΔY = {v.dY.toFixed(2)} ton/ha/thn (reformasi varietas + pupuk + irigasi)</div>
            <div style={{ marginLeft: 12, fontSize: 10, color: C.t3 }}>→ Y({2025+v.h}) = {v.Y.toFixed(2)} + {v.dY.toFixed(2)} × {v.h} = {m.yRef.toFixed(2)} → P = {m.aF.toFixed(2)} × {m.yRef.toFixed(2)} × {(m.rE*100).toFixed(1)}% = <strong style={{ color: C.amber }}>{m.ref.toFixed(2)} jt ton</strong></div>
            <div style={{ marginTop: 4 }}><strong style={{ color: C.green }}>Skenario C:</strong> Sama seperti B, <em>plus</em> kurangi post-harvest loss dari {v.lN}% → {v.lT}%</div>
            <div style={{ marginLeft: 12, fontSize: 10, color: C.t3 }}>→ P = {m.ref.toFixed(2)} + loss diselamatkan ({m.lRF.toFixed(2)}) = <strong style={{ color: C.green }}>{m.refL.toFixed(2)} jt ton</strong></div>
          </div>

          <div style={{ fontSize: 13, fontWeight: 700, color: C.purple, marginBottom: 4 }}>Sisi Demand: Kebutuhan Masa Depan</div>
          <Narasi>
            Kebutuhan beras masa depan dihitung dengan mengalikan <strong>penduduk proyeksi</strong> dengan <strong>konsumsi per kapita</strong>. Karena kita pakai versi {dMode.toUpperCase()}:
          </Narasi>

          {dMode === "usda" ? (
            <TexBlock
              tex={String.raw`D(${v.h}) = \underbrace{N_0 \times (1+g)^{${v.h}}}_{\text{penduduk ${2025+v.h}}} \times \underbrace{k_{\text{USDA}}}_{\text{per kapita}}`}
              resultTex={String.raw`= ${v.N.toFixed(1)} \times (1{+}${v.gP}\%)^{${v.h}} \times \frac{${m.kUSDA.toFixed(1)} \text{ kg}}{1000} = ${m.nF.toFixed(1)} \text{ jt jiwa} \times ${m.kUSDA.toFixed(1)} \text{ kg} = \boxed{${m.dF.toFixed(2)} \text{ jt ton}}`}
              color={C.purple}
              explain={`k_USDA = total utilization USDA (${v.dU} jt ton) ÷ penduduk (${v.N} jt) × 1000 = ${m.kUSDA.toFixed(1)} kg/kapita/tahun. Ini sudah termasuk makan + waste + pakan + benih + industri. Penduduk ${2025+v.h} = ${m.nF.toFixed(1)} juta jiwa.`}
            />
          ) : (
            <TexBlock
              tex={String.raw`D(${v.h}) = N_0 \times (1+g)^{${v.h}} \times k_{\text{BPS}}`}
              resultTex={String.raw`= ${m.nF.toFixed(1)} \text{ jt} \times \frac{${m.kBPS.toFixed(1)} \text{ kg}}{1000} = \boxed{${m.dF.toFixed(2)} \text{ jt ton}}`}
              color={C.purple}
              explain={`k_BPS = ${v.dB} jt ton ÷ ${v.N} jt jiwa × 1000 = ${m.kBPS.toFixed(1)} kg/kap/thn. Penduduk ${2025+v.h} = ${m.nF.toFixed(1)} juta.`}
            />
          )}

          <Narasi>
            <strong>Kesimpulan per skenario</strong> — margin = produksi − demand. Positif = surplus, negatif = defisit:
          </Narasi>

          {[
            { n: "Skenario A: Business as Usual", d: `Yield naik tren historis (0,04/thn), lahan terus menyusut. Tidak ada reformasi.`, p: m.bau, c: C.red },
            { n: `Skenario B: Reformasi Yield (+${v.dY}/thn)`, d: `Varietas unggul, pemupukan presisi, irigasi teknis. Tapi lahan tetap menyusut.`, p: m.ref, c: C.amber },
            { n: "Skenario C: Reform + Kurangi Loss", d: `Reformasi yield + turunkan post-harvest loss dari ${v.lN}% → ${v.lT}%. Paling agresif.`, p: m.refL, c: C.green },
          ].map((sc, i) => {
            const mg = sc.p - m.dF; const ssr = sc.p / m.dF;
            return (
              <div key={i} style={{ padding: "12px 14px", background: C.card2, borderRadius: 10, border: `1px solid ${C.bdr}`, marginBottom: 8, borderLeft: `3px solid ${sc.c}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: sc.c }}>{sc.n}</div>
                    <div style={{ fontSize: 10, color: C.t3, lineHeight: 1.5, marginTop: 2 }}>{sc.d}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 10 }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: mg >= 0 ? C.green : C.red, fontFamily: "'Space Mono',monospace" }}>{mg >= 0 ? "+" : ""}{mg.toFixed(2)}</div>
                    <div style={{ fontSize: 8, color: C.t3 }}>jt ton margin</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, fontSize: 10, color: C.t2, flexWrap: "wrap" }}>
                  <span>Produksi: <strong style={{ color: sc.c }}>{sc.p.toFixed(2)} jt</strong></span>
                  <span>Demand: <strong style={{ color: C.purple }}>{m.dF.toFixed(2)} jt</strong></span>
                  <span>SSR: <strong style={{ color: ssr >= 1 ? C.green : C.red }}>{(ssr * 100).toFixed(1)}%</strong></span>
                </div>
              </div>
            );
          })}

          <Narasi>Perbandingan visual — <span style={{ color: C.purple }}>garis ungu</span> adalah level kebutuhan (demand) yang harus dilampaui:</Narasi>

          <div style={{ padding: "12px 8px", background: C.card2, borderRadius: 10, position: "relative" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 140 }}>
              {[
                { l: "BAU", v: m.bau, c: C.red },
                { l: "Reform", v: m.ref, c: C.amber },
                { l: "R+Loss", v: m.refL, c: C.green },
                { l: `Demand`, v: m.dF, c: C.purple },
              ].map((b, i) => {
                const mx = Math.max(m.refL, m.dF) * 1.12;
                return (
                  <div key={i} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: b.c, fontFamily: "'Space Mono',monospace" }}>{b.v.toFixed(1)}</div>
                    <div style={{
                      height: (b.v / mx) * 105, borderRadius: "5px 5px 1px 1px", margin: "2px auto 0", width: "70%", transition: "height 0.4s",
                      background: i === 3 ? `repeating-linear-gradient(45deg,${b.c}33,${b.c}33 4px,${b.c}11 4px,${b.c}11 8px)` : `linear-gradient(180deg,${b.c},${b.c}55)`,
                      border: i === 3 ? `2px dashed ${b.c}` : "none",
                    }} />
                    <div style={{ fontSize: 9, color: C.t3, marginTop: 3 }}>{b.l}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: 9, color: C.t3, textAlign: "center", marginTop: 6 }}>Bar harus <strong>lebih tinggi dari Demand</strong> agar swasembada tercapai</div>
          </div>
        </Box>

        {/* ⑩ KESIMPULAN */}
        <Box title="⑩ Jadi, Apakah Indonesia Swasembada Beras?" icon="🎯">
          <div style={{ padding: "14px", background: m.margin >= 0 ? C.greenD : C.redD, borderRadius: 10, border: `1px solid ${m.margin >= 0 ? C.green : C.red}22`, textAlign: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 9, color: C.t3, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Status Saat Ini (versi {dMode.toUpperCase()})</div>
            <Tex display color={m.margin >= 0 ? C.green : C.red}>{String.raw`\boxed{${m.margin >= 0 ? "\\text{SURPLUS}" : "\\text{DEFISIT}"} \quad ${Math.abs(m.margin).toFixed(2)} \text{ juta ton}}`}</Tex>
          </div>

          <Narasi>
            <strong>Jawaban jujurnya: tergantung siapa yang kamu percaya.</strong>
          </Narasi>

          <div style={{ padding: "12px", background: C.card2, borderRadius: 10, border: `1px solid ${C.bdr}`, marginBottom: 12 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
              <div style={{ flex: 1, textAlign: "center", padding: "8px", background: C.greenD, borderRadius: 8 }}>
                <div style={{ fontSize: 10, color: C.t3 }}>Versi BPS</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: C.green, fontFamily: "'Space Mono',monospace" }}>+{(m.pB - v.dB).toFixed(2)} jt</div>
                <div style={{ fontSize: 10, color: C.green }}>Surplus ✅</div>
              </div>
              <div style={{ flex: 1, textAlign: "center", padding: "8px", background: C.redD, borderRadius: 8 }}>
                <div style={{ fontSize: 10, color: C.t3 }}>Versi USDA</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: C.red, fontFamily: "'Space Mono',monospace" }}>{(m.pB - v.dU).toFixed(2)} jt</div>
                <div style={{ fontSize: 10, color: C.red }}>Defisit ❌</div>
              </div>
            </div>
            <div style={{ fontSize: 10, color: C.t3, textAlign: "center" }}>Produksi hampir sama (~{m.pB.toFixed(1)} jt ton). <strong>Perbedaannya 100% di sisi konsumsi.</strong></div>
          </div>

          <div style={{ padding: "12px", background: C.cyanD, borderRadius: 10, border: `1px solid ${C.cyan}22`, fontSize: 12, color: C.t2, lineHeight: 1.85 }}>
            <strong style={{ color: C.cyan, fontSize: 13 }}>💡 Insight Kunci #SemuaBisaDihitung</strong>
            <br /><br />
            Indonesia <strong>sudah memproduksi cukup beras</strong>. Yang hilang di rantai pasok (<strong style={{ color: C.green }}>{m.lR.toFixed(2)} jt ton</strong>) hampir sama dengan defisit USDA (<strong style={{ color: C.red }}>{Math.abs(m.pB - v.dU).toFixed(2)} jt ton</strong>).
            <br /><br />
            Masalahnya bukan <em>berapa banyak kita tanam</em>, tapi <strong>berapa banyak yang sampai ke piring</strong>.
            <br /><br />
            Solusi paling cost-effective: <strong style={{ color: C.green }}>kurangi post-harvest loss</strong> (ROI ~280%) — bukan cetak sawah baru di lahan gambut dengan yield separuh target. Perbaiki <em>dryer</em>, gudang, dan distribusi — dan kita bisa swasembada riil tanpa tambah satu hektare pun.
          </div>
        </Box>

        <div style={{ textAlign: "center", fontSize: 9, color: C.t3, lineHeight: 1.8, padding: "8px 0 20px" }}>
          Sumber: BPS • USDA PSD • Bapanas • Kementan • SKGB 2025 • Litbang Pertanian • Sensus Pertanian 2023 • Suryana 2024<br />
          Kalkulasi: Claude AI × Alif Towew — April 2026<br />
          <span style={{ color: C.cyan, fontWeight: 700 }}>#SemuaBisaDihitung</span>
        </div>
      </div>
    </div>
  );
}
