# HackFlow Khata: voice-first bookkeeping for India's kirana shops

Shopkeepers speak a sale or credit (udhaar) entry in their own language. The app extracts the customer, item, amount and payment type, reads the entry back, and saves it after a spoken "haan".

## Core flow (end to end)
1. Tap the mic and say: "Sharma ji ko 2 kilo chawal, 150 udhaar"
2. The app transcribes and extracts the fields
3. It speaks the entry back and the shopkeeper says "haan" or "nahi"
4. The entry is saved and the khata (customer balances) updates
5. Voice queries: "Aaj kitna bika?", "Ramesh ka kitna baaki hai?", "Meena ne 300 diye", "undo", "dukaan band"

## Handling noise and mixed languages
- Low speech confidence: asks the user to repeat, and after two failures opens a typed/manual form
- Hindi, Tamil and English code-switching in one sentence; digits are used for amounts
- Fuzzy name matching, and asks "Ramesh ya Rakesh?" when two names sound alike
- An amount 10x above a customer's usual entry triggers an extra confirmation
- Undo is always available; failed transcriptions are logged locally

## Run it
No build step and no secrets. Open `index.html` in **Chrome or Edge** (Web Speech API) and allow the microphone. Or host it with GitHub Pages: Settings → Pages → deploy from `main`.

## Tech
Single-file HTML/CSS/JS. Browser SpeechRecognition (STT) and speechSynthesis (TTS). Data stays in the browser's localStorage. Seeded with 5 demo customers.

## Limitations
Parsing is rule-based (digits, a few number words). Recognition quality depends on the browser's speech engine. The next step is an LLM-based parser and a WhatsApp reminder integration.
