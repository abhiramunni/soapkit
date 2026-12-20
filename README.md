# SoapKit — Cold-Process Soap, Weighed Right

A single-file web app for home soap makers: pick an oil blend and SoapKit
weighs the exact lye (NaOH), water and scent in grams, scores how the bar
will feel, prices it per bar in rupees, and tracks every batch on a curing
rack until it is ready.

**Live:** https://abhiramunni.github.io/soapkit/

## What it does

- **Recipe bench** — 5 trusted presets (Gentle Everyday, Olive Castile,
  Coconut Classic, Shea Luxury, Neem Herbal) plus six oil sliders
  (coconut, olive, shea, sunflower, castor, neem). Blends that do not add
  to 100% are scaled automatically, with the true grams shown per oil.
- **Exact weighing** — lye from published SAP values, superfat 0–12%,
  lye concentration 25–40%, scent load 0–6%, bar size 60–150 g. Live
  mould visual, plain-language verdict and honest warnings (drying
  coconut, sticky castor, IFRA scent limits, fast trace).
- **How it feels** — hardness, cleansing, conditioning, bubbly and creamy
  lather scores weighted from the blend.
- **Scent shelf** — six blends that behave in cold process; one tap loads
  the scent and its percentage onto the bench.
- **Curing rack** — put a poured batch on the rack; SoapKit counts the
  six curing weeks and tells you the ready date. Sample batches included,
  removable without touching yours.
- **Safety checklist** — eight habits (goggles, lye into water, no
  aluminium...) that stay ticked on your device.
- **Cost per bar** — editable Indian ingredient prices (₹/kg).
- Copy the full recipe, two-tap erase, 3-step tour, cinematic bubble
  intro with tap-to-skip. Everything is stored only in your browser
  (localStorage) — no signup, no backend.

## Hand-checked example

Gentle Everyday, 800 g oils (coconut 30%, olive 40%, shea 15%,
sunflower 10%, castor 5%), 5% superfat, 33% lye concentration, 3% scent:

- Raw lye = 240×0.183 + 320×0.135 + 120×0.128 + 80×0.134 + 40×0.128
  = 118.32 g → with 5% superfat **112.4 g NaOH**
- Water = 112.4 × 67/33 = **228 g**
- Scent = **24 g**, batch **1,165 g**, **11 bars** of 100 g
- Cost at ₹450/kg oils, ₹3,000/kg scent, ₹120/kg lye ≈ **₹446**,
  about **₹40 a bar**

## Safety note

Lye is caustic. Wear goggles and gloves, always add lye to water (never
the reverse), never use aluminium, and cure bars about six weeks.
SoapKit uses standard published SAP values and indicative property
scores — always double-check a new recipe in a second calculator and
obey your fragrance supplier's IFRA limit before pouring.

## Tech

One self-contained `index.html` (plus two photos), vanilla JS, no build
step. QA: 53/53 headless jsdom assertions (`qa-test.js`), `node --check`
clean, zero uncaught errors.

Built as part of a daily helpful-app series. MIT licensed.
Accessibility: keyboard focus rings, tap-to-skip intro, reduced-motion respected.
