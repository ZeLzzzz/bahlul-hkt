# bahlullearner

Platform pembelajaran yang mengubah PDF menjadi roadmap interaktif. Upload dokumen, dapatkan jalur belajar terstruktur, dan pelajari setiap level dengan ringkasan dari AI.

## Cara Kerja

1. **Upload PDF** — dokumen apapun: buku teks, modul kuliah, artikel teknis
2. **Roadmap di-generate** — LLM menganalisis konten dan membuat 5–10 level belajar yang progresif
3. **Pelajari per level** — klik level untuk membaca ringkasan yang di-stream langsung dari AI
4. **Tandai selesai** — konfirmasi pemahaman untuk membuka level berikutnya

## Tech Stack

- **Framework:** Next.js 16 + React 19
- **Styling:** Tailwind CSS 4
- **Database:** SQLite via better-sqlite3
- **LLM:** Groq API (`openai/gpt-oss-20b`)
- **PDF Parser:** unpdf
- **Icons:** Heroicons

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Buat file `.env.local`

```env
GROQ_API_KEY=your_groq_api_key_here
```

Dapatkan API key di [console.groq.com](https://console.groq.com).

### 3. Jalankan

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Struktur Project

```
app/
  page.tsx                          # Halaman home — daftar roadmap
  roadmap/[id]/page.tsx             # Halaman roadmap — highway view
  api/
    roadmap/create/route.ts         # POST: upload PDF → generate roadmap
    roadmap/[id]/route.ts           # GET: fetch roadmap + levels
    roadmap/[id]/level/[levelId]/
      summary/route.ts              # POST: stream ringkasan level
      complete/route.ts             # POST: tandai level selesai
lib/
  db.ts                             # Database layer (SQLite)
  groq.ts                           # Groq client + prompt templates
  pdf.ts                            # PDF parsing
  types.ts                          # TypeScript interfaces
components/
  RoadmapCard.tsx                   # Card roadmap di home
  UploadButton.tsx                  # Tombol + trigger modal upload
  UploadModal.tsx                   # Modal upload PDF
  roadmap/
    RoadmapView.tsx                 # Container utama highway + modal
    RoadmapHighway.tsx              # SVG highway dengan level nodes
    LevelNode.tsx                   # Satu node level (selesai/aktif/terkunci)
    LevelModal.tsx                  # Modal ringkasan + tombol konfirmasi
```

## Fitur

- Multi-roadmap: setiap PDF menjadi roadmap tersendiri
- Streaming: ringkasan ditampilkan karakter per karakter saat di-generate
- Caching: ringkasan yang sudah di-generate disimpan, tidak perlu request ulang
- Progress tracking: level selesai hijau, terkunci abu-abu
- Banner selesai saat semua level sudah dikerjakan
