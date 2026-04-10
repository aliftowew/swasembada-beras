# 🌾 Swasembada Beras Indonesia — #SemuaBisaDihitung

Dashboard interaktif untuk menganalisis apakah Indonesia benar-benar swasembada beras, dengan data kuantitatif dari BPS, USDA, Bapanas, dan sumber resmi lainnya.

**Live:** [Coming soon]

## Features

- 📊 Kalkulasi real-time produksi beras (Supply) vs kebutuhan (Demand)
- ⚖️ Perbandingan SSR versi BPS vs USDA
- 🔧 Simulator solusi: post-harvest loss, yield improvement
- 📈 Proyeksi 3 skenario hingga 15 tahun ke depan
- 📐 Rumus LaTeX (KaTeX) untuk semua formula
- 🔗 Tombol sumber di setiap angka kunci
- ⚙️ Sidebar variabel yang bisa diatur user

## Deploy

### 1. Push ke GitHub

```bash
cd swasembada-beras
git init
git add .
git commit -m "🌾 Initial commit: dashboard swasembada beras"
git branch -M main
git remote add origin https://github.com/USERNAME/swasembada-beras.git
git push -u origin main
```

### 2. Deploy ke Vercel

1. Buka [vercel.com/new](https://vercel.com/new)
2. Import repo `swasembada-beras` dari GitHub
3. Framework Preset: **Vite**
4. Klik **Deploy**
5. Done! 🎉

Atau via CLI:

```bash
npm i -g vercel
vercel
```

### 3. Local Development

```bash
npm install
npm run dev
```

## Sumber Data

| Data | Sumber |
|------|--------|
| Produksi padi/beras | BPS Angka Tetap 2020–2025 |
| Rendemen GKG→Beras | SKGB 2025 — BPS |
| Konsumsi per kapita | Bapanas / BPS Susenas 2024 |
| Total utilization | USDA Grain & Feed Annual 2024 |
| Konversi lahan | Litbang Pertanian (Mulyani dkk.) |
| Petani gurem | Sensus Pertanian BPS 2023 |
| Post-harvest loss | Suryana 2024 — Bio Conferences |
| Biaya produksi | Katadata / CIPS |
| Stok Bulog | Bapanas, April 2026 |

## Credits

Kalkulasi & Analisis: **Claude AI × Alif Towew** — April 2026

---

*#SemuaBisaDihitung*
