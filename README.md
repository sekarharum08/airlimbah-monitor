# 🌊 Dashboard Monitoring Air Limbah
### Berbasis ThingSpeak API + Node.js

---

## 📋 Deskripsi

Dashboard real-time untuk memantau parameter kualitas air limbah menggunakan data dari sensor IoT via ThingSpeak.

**Fitur:**
- ✅ Koneksi ke channel ThingSpeak manapun
- ✅ Kartu metrik real-time (pH, BOD, COD, TSS, Suhu, DO, dll)
- ✅ Grafik tren sensor (per field)
- ✅ Grafik batang perbandingan semua field
- ✅ Tabel data historis
- ✅ Auto-refresh setiap 30 detik
- ✅ Indikator status kualitas (Normal / Perhatian / Bahaya)
- ✅ Info lengkap channel

---

## ⚙️ Konfigurasi API

Edit file `.env`:

```env
PORT=3000
THINGSPEAK_READ_KEY=V5AP14XEIR1RG4EQ
THINGSPEAK_WRITE_KEY=402XMGOTA73VRW82
THINGSPEAK_CHANNEL_ID=ISI_CHANNEL_ID_ANDA
```

> **⚠️ Penting:** `THINGSPEAK_CHANNEL_ID` wajib diisi dengan ID channel Anda.
> Channel ID bisa ditemukan di URL ThingSpeak: `https://thingspeak.com/channels/{ID}`

---

## 🚀 Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan server
```bash
npm start
```

### 3. Buka browser
```
http://localhost:3000
```

### 4. Masukkan Channel ID
Isi Channel ID ThingSpeak Anda di kolom input pojok kanan atas, lalu klik **Hubungkan**.

---

## 🔌 Endpoint API

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/latest?channelId=X` | Data terbaru (1 entri) |
| GET | `/api/feeds?channelId=X&results=50` | Data historis |
| GET | `/api/field/1?channelId=X` | Data field spesifik |
| GET | `/api/channel-info?channelId=X` | Info channel |
| GET | `/api/status?channelId=X` | Status channel |

---

## 📊 Ambang Batas Kualitas Air Limbah

| Parameter | Normal | Perhatian | Bahaya |
|-----------|--------|-----------|--------|
| pH | 6.5 - 8.5 | 6.0 - 9.0 | < 6.0 atau > 9.0 |
| BOD | < 80 mg/L | 80-150 mg/L | > 150 mg/L |
| COD | < 150 mg/L | 150-300 mg/L | > 300 mg/L |
| TSS | < 150 mg/L | 150-300 mg/L | > 300 mg/L |
| DO | > 4 mg/L | 2-4 mg/L | < 2 mg/L |
| Suhu | 5 - 35°C | 35-40°C | > 40°C atau < 5°C |

---

## 🛠️ Struktur Proyek

```
wastewater-dashboard/
├── server.js          # Server Express + API endpoints
├── .env               # Konfigurasi (API Key, Port)
├── package.json       # Dependencies
├── README.md          # Dokumentasi ini
└── public/
    └── index.html     # Frontend dashboard
```

---

## 📡 ThingSpeak Info

- **Read API Key:** `V5AP14XEIR1RG4EQ`
- **Write API Key:** `402XMGOTA73VRW82`
- **Base URL:** `https://api.thingspeak.com`
