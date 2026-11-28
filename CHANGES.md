# BolKhata v2 — list of changes

## v2.1 — "Who owes whom" fix (user-reported)

**Reported bug:** a Telugu credit entry ("గ్యాస్టాన్ ku 200 అప్పు") was read back as `Saved — గ్యాస్టాన్ ku 200 అప్పు.` — with no direction it reads like the shopkeeper took money from the customer. The actual intent was: the customer took goods on credit, so the khata should record the customer **owing** ₹200 and update the balance.

**Fix — direction is now explicit everywhere:**

- **Read-back spells out who owes whom**, in all 10 languages, for both types. Telugu credit now reads: `Saved — గ్యాస్టాన్ ku 200 అప్పు (సరుకు అప్పుపై తీసుకున్నారు — మీకు బాకీ). Khata updated — గ్యాస్టాన్ owes ₹200.` Payment (Hindi): `Saved — Meena ne 300 diye (ने पैसे दिए — हिसाब घटेगा). Khata updated — …`. The spoken reply uses the same text, so the voice reply can never be misheard as the shopkeeper taking money.
- **Connector fix for payments:** credit keeps the dative (`Ramu ku appu` = appu *to* Ramu), payments now use the agent marker (`Meena **ne** 300 diye` = she *gave*; `ਦਿੱਤਾ/આપ્યા/दिले` likewise). Earlier, payments were read back with the dative — literally "money was given to Meena" — the exact "shopkeeper took money" misreading.
- **Confirm card:** the type badge carries the direction gloss ("సరుకు అప్పుపై తీసుకున్నారు — మీకు బాకీ" / "डब्बु इच्चारु — बाकी तग्गुतुंदि"), and **two big toggle buttons** (అప్పు ⇄ నగదు / credit ⇄ cash) let the shopkeeper flip the direction before writing the khata. The read-back then uses the corrected direction.
- **Khata view direction-true:** header shows **To collect ₹X · Received ₹Y** (వసూలు / వచ్చింది) instead of a bare "today total"; entries show signed `+₹200` (udhaar, red) / `−₹300` (paid, green); balances read "**బాకీ ₹200**" (owes) instead of a bare number, and cleared customers say so explicitly.
- **Parser hardening:** a weak phonetic-skeleton-only customer match ("Suresh" ≈ "Sharma") no longer passes as *matched* — it falls through to the case-marker pass and is handled as a new customer; 3 direction-lock test cases added (`Gyastaan ku 200 appu`, `Suresh ne paanch sau cash diya`, `Meena ne teen sau cash diye`). Suite now **34/34 pass** (was 31/31).
- Also fixed: a `{name}` placeholder leaked into the "khata clear" balance rows; the double full stop in the cleared-customer read-back.

Upgrade of the voice-first khata prototype for the hackathon submission. Baseline: the previous single-language demo prototype (the referenced `index.html` attachment did not come through the upload, so this list maps the full upgrade against the original spec's requirements; every item below is implemented and verified in the shipped `index.html`).

## 1. Recognition strategy (spec §1)
- `maxAlternatives = 5`; every alternative is parsed and scored (valid amount, known/plausible customer, recognised type/intent, engine confidence); the best-scoring one wins.
- Automatic retry chain when the best score is low: primary locale → **en-IN** → **hi-IN**, best result across all passes.
- Final transcript lands in an editable box ("tap to fix"); every edit re-runs the parser and refreshes the preview and the language chip.

## 2. Code-switch-aware parser (spec §2)
- **One merged language-agnostic lexicon** for credit/udhaar, payment-received, cash, yes, no, undo, balance query, sales query, units (kilo/kg/litre/packet/dozen/piece/gram) and rupee words, across English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Gujarati, Punjabi — native script **and** romanised spellings (`udhaar/udhar/udhari`, `kadan`, `appu`, `baaki/baki`, `kadam`, `saala`, `roka`, `sho`, `taka`, …).
- Fuzzy keyword matching: cross-script phonetic key (per-script romanisation + vowel-stripped skeleton with `sh→s`, `v→w`, …) plus edit distance, so spelling variants and ASR slips still match.
- Native digits in all Indian scripts normalised to 0–9 before parsing.
- Mixed-language number composer: `two sau`, `ek thousand`, `ఇరవై five`, `nooru fifty`, `paanch hundred`, `dedh sau` = 150, `dhai sau` = 250, `saade teen sau` = 350, `sava sau` = 125, `paune sau` = 75, `2k` = 2000, `lakh`, `hazaar`. Number words in English, Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali (plus Gujarati, Marathi, Punjabi basic sets).
- Case-suffix and honorific stripping: Tamil `-க்கு/-ukku`, Telugu `-కు/-కి`, Kannada `-ಗೆ`, Malayalam `-ന്/-nu`, Hindi `को/ने/का/की/के/से`, Bengali `-কে`, Marathi `-la`, Gujarati `-e`, plus `ji/bhai/anna/akka/amma/uncle…`.
- Customer fuzzy-matching against the khata with a two-big-buttons dialog when two names are close (`Ramesh`/`Rakesh`), plus a "Someone else" escape.
- New in this pass (found while testing): `dui` (Bengali) added; item/number/query tags made per-language so the chip reports the honest mix.

## 3. Optional AI normaliser (spec §3)
- Settings fields for API key / endpoint / model. Key stored **only in localStorage**, never in code; request goes only to the user-set endpoint.
- Exact system prompt from the spec; JSON response mapped onto the same result shape (`summary→sales`, `cash→payment`, customer resolved through the same fuzzy matcher).
- If the key is absent, the request fails, or the device is offline → the rule-based parser takes over silently. The engine chip ("Rules parser" / "AI parser") always shows which engine answered.

## 4. Language-mix chip (spec §4)
- Chip beside the transcript, e.g. **"Tamil + English"**, detected from Unicode script blocks plus per-language lexicon hits (script votes > lexicon votes > Latin tokens). Also shown per saved entry in the khata view.

## 5. Replies in the user's style (spec §5)
- Setting **"Mixed like me"** keeps the English/loanwords the user used: `Ramesh ko 200 udhaar — sahi hai?` → `Saved — Ramesh ko 200 udhaar.` Connector (`ko/ku/nu/ge/la/ke/ne`) chosen from the detected language.
- Setting **"Pure language"** switches all UI strings and spoken prompts to the selected language — full translations for all 10 languages (English fallback), including every error/status message.

## 6. Robustness (spec §6)
- Confirm before saving; spoken confirmations work while a card is open (`haan/sari/howdu` saves, `nahi/illa/vendam` cancels).
- Unusual-amount guard: > 10× median of past entries → "bahut badi rakam!" warning requiring a second confirm.
- Undo always: prominent button after save, per-entry × in the khata, and voice undo (`undo`, `radd karo`, `cancel`, `ரத்து`, `రద్దు`…).
- After 2 failed recognition attempts the manual form opens automatically, pre-filled with whatever was understood.
- Explicit handling for silence (try-again message), denied mic, unsupported browser (banner + demo still available) and offline (rules parser, AI skipped, status shown).
- Failed transcripts logged to localStorage with reason; viewable and clearable in Settings.
- **Bug fix:** read-back type now comes from an explicit `credit/payment` map on the saved entry — cash payments are never read back as "udhaar".

## 7. Demo mode (spec §7)
- **Demo (no mic)** button replays 5 mixed phrases — Hinglish, Tanglish, Tenglish (Telugu script), Manglish, and a payment — through the real pipeline: typed transcript, language chip, confirm, spoken read-back, khata update. Cancellable; instant under reduced-motion.
- 5 seeded customers: Sharma, Ramu, Ramesh, Meena, Gupta (Anil and Rahim are created on the fly by the demo/tests to show new-customer handling). Reset-demo-data button for judges.

## 8. UI (spec §8)
- Mobile-first single column, one big 124 px mic button, 48 px+ minimum touch targets everywhere, high-contrast palette in both themes.
- Dark mode (default follows system, toggle in header and settings), `aria-live` status region, `prefers-reduced-motion` support, focus-visible outlines, labelled controls.
- Three tabs: Speak / Khata (today's entries + balances + CSV export) / Settings (reply style, AI key, theme, export, reset, failure log, hidden Tests link).

## 9. Test harness (spec §9)
- Hidden **`#tests`** view (also linked in Settings) runs all 31 cases in-page with expected-vs-got and PASS/FAIL badges, plus "copy as markdown".
- `scripts/test_parser.js` runs the identical suite against the parser block extracted from the shipped `index.html` — **31/31 pass** (spec cases 1–10 + 21 additional cases including Kannada, Marathi, Gujarati, Punjabi, Bengali, mixed-script, full-script Tamil, `2k`, fraction words, word-order variation, undo and confirm intents).

## Docs & hygiene
- `README.md`: how it works, honest limitations, full test table, pitch assets (insight line, 40-second video script, "Built for how India really speaks" slide, "Why not Wispr Flow?" answer).
- Zero external libraries, zero network requests by default, no secrets committed — safe for a public GitHub repo and GitHub Pages.
