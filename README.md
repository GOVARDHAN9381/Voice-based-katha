# BolKhata — Voice Khata for Kirana Shops 🛒🎙️

> **Speak one sentence. It becomes a ledger entry.**  
> No typing. No internet needed. Works in 10 Indian languages.

BolKhata (बोलखाता) is a voice-first bookkeeping app built for India's 12 million kirana (corner store) shopkeepers. Shopkeepers simply speak a sale or credit (udhaar) entry in their own language — Hinglish, Tenglish, Tanglish, or pure script — and it's saved to the khata instantly.

---

## 🚀 Live Demo

**[https://voice-based-katha.onrender.com](https://voice-based-katha.onrender.com)**  
*(Open in Chrome or Edge — required for Web Speech API)*

---

## ✨ Features

- 🎙️ **Voice first** — tap the mic and speak naturally
- 🌐 **10 Indian languages** — Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Bengali, Gujarati, Punjabi, English
- 🔀 **Code-mixed speech** — understands "Sharma ji ko 2 kilo chawal, one fifty udhaar" in a single sentence
- 📖 **Smart khata** — tracks udhaar (credit) and payments per customer with running balance
- 🔊 **Spoken replies in your language** — confirmation and balance read back in the selected language
- ✅ **Confirm before save** — speaks the entry back; say "haan" to confirm or "nahi" to cancel
- ↩️ **Undo** — voice or tap to remove the last entry
- 📊 **Daily sales total** — ask "aaj kitna bika?" in any language
- 🖐️ **Manual entry fallback** — fill by hand if mic fails twice
- 📴 **100% offline** — no internet, no backend, no API key needed
- 💾 **Data stays on device** — all entries stored in browser localStorage

---

## 🗣️ How It Works

### Core Flow
1. Tap the **mic button** and speak:  
   *"Sharma ji ko do kilo chawal, one fifty udhaar"*  
   *"రాముకు two kilos బియ్యం, నూట యాభై credit"*  
   *"ரமேஷ் க்கு 200 ரூபாய் கடன்"*

2. App **parses** customer name, item, amount, and transaction type (credit / cash)

3. App **speaks it back** in your selected language and shows a confirm card

4. Say **"haan" / "avunu" / "correct"** → entry saved, khata updated  
   Say **"nahi" / "kadhu"** → cancelled

5. **Balance queries**: *"Ramesh ka kitna baaki hai?"*, *"Ramu entha appu?"*

6. **Undo**: *"radd karo"*, *"undo"*, *"తీసేయి"*

---

## 🌍 Supported Languages

| Language | Script | Example phrase |
|---|---|---|
| Hindi | Devanagari / Roman | Sharma ji ko 150 udhaar |
| Telugu | Telugu | రాముకు నూట యాభై అప్పు |
| Tamil | Tamil | ரமேஷ் க்கு நூறு கடன் |
| Kannada | Kannada | Anil ge nooru saala |
| Malayalam | Malayalam | Meena ku nooru kadam |
| Marathi | Devanagari | Gupta la teen shambhar udhari |
| Bengali | Bengali | Rahim ke ek sho taka baki |
| Gujarati | Gujarati | Meena e teen sau aapya |
| Punjabi | Gurmukhi | Sharma nu dedh sau udhaar |
| English | Roman | Add 200 credit for Ramesh |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **UI** | Single-file HTML + CSS + JS (no framework, no build step) |
| **Speech-to-Text** | Browser Web Speech API (`SpeechRecognition`) |
| **Text-to-Speech** | Browser Speech Synthesis API (`speechSynthesis`) |
| **Parser** | Custom rules-based multilingual parser (offline) |
| **Storage** | Browser `localStorage` (no backend) |
| **Hosting** | Render (Node.js static server) |

---

## 📁 Project Structure

```
Voice-based-katha/
├── index.html          # Entire app — UI, parser, logic (single file)
├── server.js           # Minimal Node.js HTTP server for Render
├── package.json        # npm scripts (start + test)
├── render.yaml         # Render deploy config
├── scripts/
│   └── test_parser.js  # 34-case parser test suite
├── CHANGES.md          # Version changelog
└── README.md
```

---

## 🧪 Running Locally

No install needed for the app itself:

```bash
# Option 1 — just open in browser
open index.html   # Must use Chrome or Edge (Web Speech API)

# Option 2 — via Node server
node server.js
# → open http://localhost:10000
```

### Running Tests

```bash
npm test
# → Runs 34 parser test cases covering all 10 languages
# → Expected: 34/34 passed
```

---

## 🚢 Deploy on Render

1. Fork/push to GitHub
2. Go to [render.com](https://render.com) → **New → Web Service**
3. Connect your GitHub repo
4. Set:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Deploy — live in ~30 seconds

---

## 🔒 Privacy

- **No data leaves the device** — all khata entries stored in `localStorage`
- **No API keys** — fully offline, rules-based parser
- **No backend** — server only serves the static HTML file

---

## ⚠️ Limitations

- Web Speech API requires **Chrome or Edge** (not Firefox/Safari)
- Speech recognition quality depends on the browser's engine and mic
- Parser is rule-based — works best with clear amounts and known customer names
- `localStorage` is per-browser — no sync across devices (by design for offline use)

---

## 🏆 Built For

**Scalar Hackathon 2026**  
Team: GOVARDHAN9381  
Category: Vernacular Tech / Bharat-first products
