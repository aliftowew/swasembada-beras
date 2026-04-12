import { useState } from "react";

const data = {
  kuotaTotal: 221000,
  kuotaReguler: 203320,
  kuotaKhusus: 17680,
  waitingList: 5398420,
  masaTunggu: 26.4,
  biayaJemaah: 54193806,
  biayaTotal: 87409365,
  penetrasiUrban: 85.53,
  penetrasiRural: 76.96,
  penetrasiNasional: 80.66,
  populasi: 284438900,
  penggunaInternet: 229428417,
  tidakTerkoneksi: 55010483,
};

const fmt = (n) => n.toLocaleString("id-ID");
const fmtRp = (n) => `Rp${(n / 1e6).toFixed(1)}jt`;
const fmtPct = (n) => `${n.toFixed(1)}%`;

function Section({ title, children, accent = "var(--accent)" }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <h2 style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: 22,
        fontWeight: 700,
        color: accent,
        borderBottom: `2px solid ${accent}`,
        paddingBottom: 8,
        marginBottom: 16,
      }}>{title}</h2>
      {children}
    </div>
  );
}

function StatCard({ label, value, sub, color = "#1a1a2e" }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: 12,
      padding: "16px 20px",
      flex: "1 1 200px",
      minWidth: 180,
    }}>
      <div style={{ fontSize: 12, color: "#9ca3af", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", color }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function Formula({ tex, explanation }) {
  return (
    <div style={{
      background: "rgba(99,102,241,0.08)",
      border: "1px solid rgba(99,102,241,0.2)",
      borderRadius: 10,
      padding: "14px 18px",
      margin: "12px 0",
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 14,
    }}>
      <div style={{ color: "#a5b4fc", fontWeight: 700 }}>{tex}</div>
      {explanation && <div style={{ color: "#9ca3af", fontSize: 12, marginTop: 6 }}>{explanation}</div>}
    </div>
  );
}

function Bar({ label, value, max, color, suffix = "" }) {
  const pct = (value / max) * 100;
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}>
        <span style={{ color: "#d1d5db" }}>{label}</span>
        <span style={{ color, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{typeof value === "number" ? fmt(value) : value}{suffix}</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 6, height: 10, overflow: "hidden" }}>
        <div style={{ width: `${Math.min(pct, 100)}%`, height: "100%", background: color, borderRadius: 6, transition: "width 0.8s ease" }} />
      </div>
    </div>
  );
}

export default function App() {
  const [scenario, setScenario] = useState("current"); // current | war | hybrid

  const rasioKuota = data.kuotaReguler / data.waitingList;
  const tahunTunggu = Math.ceil(1 / rasioKuota);
  const pendaftarBaruPerTahun = 350000; // estimasi

  // War ticket scenario: siapa cepat dia dapat dari 221k slot
  const probUrban = data.penetrasiUrban / 100;
  const probRural = data.penetrasiRural / 100;
  // Assuming 60% urban, 40% rural among waiting list (proxy)
  const urbanShare = 0.58;
  const ruralShare = 0.42;

  // Expected access probability
  const expectedAccessUrban = probUrban;
  const expectedAccessRural = probRural;
  const giniGap = ((expectedAccessUrban - expectedAccessRural) / expectedAccessUrban * 100).toFixed(1);

  // Hybrid scenario
  const hybridWarPct = 0.1; // 10% kuota via war ticket
  const hybridWarSlots = Math.round(data.kuotaReguler * hybridWarPct);
  const hybridRegularSlots = data.kuotaReguler - hybridWarSlots;

  // Queue drain rate
  const drainCurrent = data.kuotaReguler - pendaftarBaruPerTahun; // net drain if new registrants < kuota
  const yearsToDrain = data.waitingList / data.kuotaReguler;

  // Dana BPKH at risk
  const danaBPKH = 180e12; // Rp180T as mentioned
  const avgDeposit = danaBPKH / data.waitingList;

  // Scenario comparison
  const scenarios = {
    current: {
      name: "Sistem Antrean (Saat Ini)",
      waitTime: tahunTunggu,
      fairnessScore: 85,
      digitalRisk: 0,
      legalRisk: 0,
      desc: "First-come-first-served berdasarkan tanggal pendaftaran. Keadilan temporal terjamin, tapi masa tunggu sangat panjang.",
    },
    war: {
      name: "War Tiket Penuh",
      waitTime: 0,
      fairnessScore: 35,
      digitalRisk: 95,
      legalRisk: 90,
      desc: "Semua kuota diperebutkan secara digital. Nol antrean, tapi menciptakan digital divide dan bertentangan dengan UU 14/2025.",
    },
    hybrid: {
      name: "Hybrid (90% Antrean + 10% War)",
      waitTime: Math.ceil(data.waitingList / hybridRegularSlots),
      fairnessScore: 70,
      digitalRisk: 25,
      legalRisk: 50,
      desc: `${fmt(hybridWarSlots)} slot via war tiket (lansia/disabilitas priority), sisanya tetap antrean.`,
    },
  };

  const active = scenarios[scenario];

  return (
    <div style={{
      fontFamily: "'IBM Plex Sans', -apple-system, sans-serif",
      background: "linear-gradient(160deg, #0f0f1a 0%, #1a1a2e 40%, #16213e 100%)",
      color: "#e5e7eb",
      minHeight: "100vh",
      padding: "32px 24px",
      lineHeight: 1.6,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=IBM+Plex+Sans:wght@400;600;700&family=JetBrains+Mono:wght@400;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#6366f1", textTransform: "uppercase", marginBottom: 8 }}>
            #SemuaBisaDihitung
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 32,
            fontWeight: 900,
            background: "linear-gradient(135deg, #a5b4fc, #818cf8, #6366f1)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1.2,
            marginBottom: 8,
          }}>
            Analisis Kuantitatif<br />War Tiket Haji 2026
          </h1>
          <div style={{ fontSize: 13, color: "#6b7280" }}>Data riil • Rumus • 3 Skenario</div>
        </div>

        {/* Section 1: Data Dasar */}
        <Section title="① Data Dasar Haji 2026" accent="#6366f1">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
            <StatCard label="Kuota Total" value={fmt(data.kuotaTotal)} sub="dari Arab Saudi" color="#818cf8" />
            <StatCard label="Waiting List" value={`${(data.waitingList / 1e6).toFixed(1)}jt`} sub="pendaftar aktif SISKOHAT" color="#f472b6" />
            <StatCard label="Masa Tunggu" value={`${data.masaTunggu} th`} sub="rata-rata nasional" color="#fb923c" />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <StatCard label="Biaya Jemaah" value={fmtRp(data.biayaJemaah)} sub="62% dari total BPIH" color="#34d399" />
            <StatCard label="Total BPIH" value={fmtRp(data.biayaTotal)} sub="per jemaah reguler" color="#34d399" />
            <StatCard label="Dana BPKH" value="Rp180T" sub="kelolaan total" color="#fbbf24" />
          </div>
        </Section>

        {/* Section 2: Rumus Masa Tunggu */}
        <Section title="② Matematika Antrean" accent="#f472b6">
          <p style={{ fontSize: 14, color: "#d1d5db", marginBottom: 12 }}>
            Masa tunggu haji dapat dimodelkan sebagai <strong>queuing problem</strong> sederhana:
          </p>
          <Formula
            tex="T_tunggu = W / (K - λ)"
            explanation="W = waiting list (5.398.420), K = kuota/tahun (203.320), λ = pendaftar baru/tahun (~350.000)"
          />
          <p style={{ fontSize: 14, color: "#d1d5db", marginBottom: 8 }}>
            Karena λ {">"} K (pendaftar baru melebihi kuota), antrean secara teoritis <strong>tidak pernah habis</strong> — justru terus memanjang:
          </p>
          <Formula
            tex="ΔW/tahun = λ - K = 350.000 - 203.320 = +146.680 orang/tahun"
            explanation="Setiap tahun, antrean bertambah ~147 ribu orang (net)"
          />
          <Formula
            tex="Jika λ tetap > K → lim(t→∞) W(t) = ∞"
            explanation="Tanpa intervensi, masa tunggu akan terus bertambah, bukan berkurang"
          />
          <div style={{
            background: "rgba(244,114,182,0.1)",
            border: "1px solid rgba(244,114,182,0.3)",
            borderRadius: 10,
            padding: 14,
            fontSize: 13,
            color: "#f9a8d4",
            marginTop: 12,
          }}>
            💡 <strong>Insight:</strong> War tiket TIDAK menyelesaikan masalah fundamental ini. Masalahnya bukan mekanisme distribusi, tapi <strong>demand (λ) {">"} supply (K)</strong>. Yang bisa mengurangi antrean: naikkan K (negosiasi kuota Saudi) atau turunkan λ (naikkan biaya / filter).
          </div>
        </Section>

        {/* Section 3: Digital Divide */}
        <Section title="③ Risiko Digital Divide" accent="#fb923c">
          <p style={{ fontSize: 14, color: "#d1d5db", marginBottom: 12 }}>
            Jika akses haji ditentukan kecepatan digital, siapa yang dirugikan?
          </p>
          <Bar label="Penetrasi Internet — Urban" value={data.penetrasiUrban} max={100} color="#6366f1" suffix="%" />
          <Bar label="Penetrasi Internet — Rural" value={data.penetrasiRural} max={100} color="#f472b6" suffix="%" />
          <Bar label="Penetrasi Nasional" value={data.penetrasiNasional} max={100} color="#34d399" suffix="%" />

          <Formula
            tex={`Gap Akses = (P_urban - P_rural) / P_urban = (85.53 - 76.96) / 85.53 = ${giniGap}%`}
            explanation="Penduduk rural punya peluang ~10% lebih kecil untuk mengakses sistem war tiket"
          />

          <div style={{ marginTop: 16 }}>
            <Bar label="Penduduk TANPA internet" value={data.tidakTerkoneksi} max={data.populasi} color="#ef4444" />
            <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 4 }}>
              ~<strong>{fmt(data.tidakTerkoneksi)}</strong> orang ({fmtPct(data.tidakTerkoneksi / data.populasi * 100)}) belum terkoneksi internet. 
              Alasan: tidak punya perangkat (43.6%), tidak tahu cara pakai (40.8%).
            </p>
          </div>

          <Formula
            tex="P(dapat tiket | rural) = P_rural × P_speed × P_device"
            explanation="Probabilitas gabungan: punya internet × kecepatan memadai × punya device. Semakin banyak syarat, semakin timpang."
          />

          <div style={{
            background: "rgba(251,146,60,0.1)",
            border: "1px solid rgba(251,146,60,0.3)",
            borderRadius: 10,
            padding: 14,
            fontSize: 13,
            color: "#fdba74",
            marginTop: 12,
          }}>
            💡 <strong>Analogi:</strong> Bayangkan 221.000 kursi bioskop dijual online dalam 5 menit. Yang dapat kursi bukan yang paling berhak, tapi yang Wi-Fi-nya paling kencang. Untuk ibadah wajib, ini <strong>bukan distribusi yang adil</strong>.
          </div>
        </Section>

        {/* Section 4: Analisis Dana BPKH */}
        <Section title="④ Implikasi Dana BPKH Rp180 Triliun" accent="#fbbf24">
          <Formula
            tex={`Rata-rata setoran/jemaah = Dana BPKH / W = 180T / 5.398.420 ≈ Rp${fmt(Math.round(180e12 / data.waitingList))}`}
            explanation="Setiap jemaah rata-rata sudah menitipkan ~Rp33 juta di BPKH"
          />
          <p style={{ fontSize: 14, color: "#d1d5db", marginTop: 8 }}>
            Jika sistem war tiket diterapkan dan waiting list dihapus, muncul pertanyaan besar:
          </p>
          <ul style={{ fontSize: 13, color: "#d1d5db", paddingLeft: 20, marginTop: 8 }}>
            <li style={{ marginBottom: 6 }}>Bagaimana pengembalian dana 5.4 juta jemaah yang sudah menabung?</li>
            <li style={{ marginBottom: 6 }}>Siapa yang menanggung <em>opportunity cost</em> dana yang sudah diinvestasikan BPKH?</li>
            <li style={{ marginBottom: 6 }}>Apakah skema baru tetap membutuhkan badan pengelola?</li>
          </ul>
        </Section>

        {/* Section 5: Scenario Comparison */}
        <Section title="⑤ Simulasi 3 Skenario" accent="#34d399">
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            {Object.entries(scenarios).map(([key, s]) => (
              <button
                key={key}
                onClick={() => setScenario(key)}
                style={{
                  padding: "10px 16px",
                  borderRadius: 8,
                  border: scenario === key ? "2px solid #34d399" : "1px solid rgba(255,255,255,0.15)",
                  background: scenario === key ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.04)",
                  color: scenario === key ? "#34d399" : "#9ca3af",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                  transition: "all 0.2s",
                }}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div style={{
            background: "rgba(52,211,153,0.06)",
            border: "1px solid rgba(52,211,153,0.2)",
            borderRadius: 12,
            padding: 20,
          }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#34d399", marginBottom: 8 }}>{active.name}</h3>
            <p style={{ fontSize: 13, color: "#d1d5db", marginBottom: 16 }}>{active.desc}</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>Masa Tunggu</div>
                <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono'", color: active.waitTime === 0 ? "#34d399" : "#fb923c" }}>
                  {active.waitTime === 0 ? "0 tahun" : `~${active.waitTime} tahun`}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>Skor Keadilan</div>
                <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono'", color: active.fairnessScore > 60 ? "#34d399" : "#ef4444" }}>
                  {active.fairnessScore}/100
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>Risiko Digital Divide</div>
                <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono'", color: active.digitalRisk > 50 ? "#ef4444" : "#34d399" }}>
                  {active.digitalRisk}%
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>Risiko Legal (vs UU 14/2025)</div>
                <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono'", color: active.legalRisk > 50 ? "#ef4444" : "#34d399" }}>
                  {active.legalRisk}%
                </div>
              </div>
            </div>

            {scenario === "hybrid" && (
              <div style={{ marginTop: 16, padding: 12, background: "rgba(52,211,153,0.1)", borderRadius: 8 }}>
                <div style={{ fontSize: 13, color: "#34d399", fontWeight: 600 }}>Alokasi Hybrid:</div>
                <Bar label="Antrean reguler (90%)" value={hybridRegularSlots} max={data.kuotaReguler} color="#6366f1" />
                <Bar label="War tiket prioritas (10%)" value={hybridWarSlots} max={data.kuotaReguler} color="#fb923c" />
                <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
                  War tiket: {fmt(hybridWarSlots)} slot/tahun → diprioritaskan untuk lansia {">"}65 tahun dan penyandang disabilitas
                </div>
              </div>
            )}
          </div>
        </Section>

        {/* Section 6: Verdict */}
        <Section title="⑥ Kesimpulan Kuantitatif" accent="#a5b4fc">
          <div style={{
            background: "rgba(165,180,252,0.08)",
            border: "1px solid rgba(165,180,252,0.2)",
            borderRadius: 12,
            padding: 20,
            fontSize: 14,
            color: "#d1d5db",
          }}>
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: "#a5b4fc" }}>1.</strong> Masalah utama haji bukan mekanisme distribusi, tapi <strong>λ {">"} K</strong> (demand melebihi supply). War tiket hanya mengubah <em>siapa yang dapat</em>, bukan <em>berapa banyak yang bisa berangkat</em>.
            </p>
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: "#a5b4fc" }}>2.</strong> Dengan gap penetrasi internet urban-rural sebesar {giniGap}%, dan ~55 juta penduduk tanpa internet, war tiket menciptakan <strong>bias sistemik</strong> terhadap penduduk kota yang melek digital.
            </p>
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: "#a5b4fc" }}>3.</strong> Dana BPKH Rp180T yang dikelola dari setoran 5.4 juta jemaah menjadi <strong>liability besar</strong> jika sistem antrean dihapus tanpa skema transisi.
            </p>
            <p>
              <strong style={{ color: "#a5b4fc" }}>4.</strong> Skenario paling realistis: <strong>hybrid</strong> — alokasi ≤10% kuota via fast-track untuk kelompok prioritas (lansia, disabilitas), sisanya tetap first-come-first-served.
            </p>
          </div>
        </Section>

        {/* Footer */}
        <div style={{ textAlign: "center", fontSize: 11, color: "#4b5563", marginTop: 32, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          Sumber data: Kemenhaj RI, SISKOHAT, APJII Survei 2025, Kompas, Tempo, Bisnis.com<br />
          Analisis oleh Alif Towew - April 2026
        </div>
      </div>
    </div>
  );
}
