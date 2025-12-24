# Discord Music Bot 🎵

Bot Discord untuk memutar musik dari YouTube, Spotify, dan platform lainnya.

## Fitur

- Putar musik dari YouTube/Spotify
- Kontrol: play, pause, resume, skip, stop
- Antrian musik dengan shuffle
- Loop mode (track/queue)
- Volume control
- Progress bar

## Setup

1. **Install dependencies:**

```bash
npm install
```

2. **Buat file `.env`:**

```
DISCORD_TOKEN=your_bot_token_here
```

3. **Jalankan bot:**

```bash
npm start
```

## Commands

| Command                   | Deskripsi         |
| ------------------------- | ----------------- |
| `!play <judul/url>`       | Putar musik       |
| `!stop`                   | Hentikan musik    |
| `!skip`                   | Skip lagu         |
| `!pause`                  | Pause musik       |
| `!resume`                 | Lanjutkan musik   |
| `!queue`                  | Lihat antrian     |
| `!nowplaying`             | Lagu yang diputar |
| `!volume <0-100>`         | Atur volume       |
| `!loop <off/track/queue>` | Mode loop         |
| `!shuffle`                | Acak antrian      |
| `!clear`                  | Hapus antrian     |
| `!help`                   | Tampilkan bantuan |

## Cara Mendapatkan Bot Token

1. Buka [Discord Developer Portal](https://discord.com/developers/applications)
2. Klik "New Application"
3. Buka tab "Bot" → "Add Bot"
4. Copy token dan paste ke file `.env`
5. Aktifkan "Message Content Intent" di tab Bot
6. Invite bot ke server dengan permission: Send Messages, Connect, Speak
