# Portofolio RPG 16-Bit Pastel Pink — Berlyana Avriliyanti

Website portofolio personal interaktif bergaya **Retro Pixel Art / 16-bit RPG** dengan palet **Pink Pastel** yang bersih, responsif, dan terstruktur.

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```

## Kustomisasi Data Portofolio

Seluruh profil, keahlian, daftar proyek contoh (*Quest Log*), riwayat magang/pendidikan, serta kontak WhatsApp, Email, dan Media Sosial tersimpan terpusat di:

- `src/data/portfolioData.js`

## Kustomisasi PixelBot AI

- Secara default, **PixelBot** (`src/services/pixelBotService.js`) menggunakan logika respons cerdas bawaan berdasarkan profil Berlyana sehingga dapat langsung dipakai tanpa API key.
- Untuk menghubungkan ke Gemini API eksternal, salin `.env.example` menjadi `.env` dan isi `VITE_GEMINI_API_KEY`.
