# Case Study: Barcodes and Scan-to-Bill in Providhy 2.0

> Raw notes for a portfolio case study. Everything below was designed and built in the Providhy 2.0 sandbox on branch `feature/barcode-phase-1`, 16–17 Dec 2026.

## 1. Overview

| | |
|---|---|
| **Product** | Providhy 2.0, a cloud ERP (inventory, sales, purchase, accounting) for small and mid-size businesses in Nepal |
| **Feature** | Barcode generation, label printing, and scan-to-bill on the Sales Invoice |
| **Jira** | PDT-2207 "Barcode Generation During Product Registration" (epic PDT-2219 Barcode and Labelling) |
| **My role** | Product designer: research, rules, UX flows, and a working, high-fidelity prototype in the coded sandbox (Next.js, Ant Design, Redux, mock data) |
| **Timeline** | 2 days, 29 commits |
| **Prototype** | https://providhy-2-0.vercel.app |
| **Size** | ~40 files, ~4,000 lines added |

## 2. The problem

- Shops bill by **typing or searching** every item. It is slow at the counter and causes wrong picks (similar names, wrong batch).
- Most products in Nepali shops have **no barcode we control**, or a manufacturer code that is missing or duplicated.
- Many shops **don't own a scanner**. They have a laptop running Providhy and a phone in their pocket.
- Batch-tracked goods (food, medicine) need the **right batch** on the bill, not just the right product.

**Goal:** every physical item can carry a Providhy label, and a cashier can bill by scanning, with a USB scanner, the laptop camera, or their own phone.

## 3. Key decisions (the rules)

1. **Every Goods product gets a barcode on save.** Services and fixed assets don't.
2. **Batch products get one barcode per batch.** Scanning a batch label gives product + batch. Later refined: **batch-wise products have no product barcode at all**, only batch barcodes, so a cashier can't scan the "wrong" (batchless) code.
3. **Format:** 13 digits = `2` + 11-digit tenant counter + EAN-13 mod-10 check digit (e.g. `2000000000017`). Printed as **Code 128**, stored as a string. The `2` prefix is the GS1 in-store range, so it never clashes with real manufacturer EANs.
4. **The barcode encodes nothing.** Name, SKU, batch number and expiry are looked up after the scan. Editing a product never invalidates printed labels.
5. **It never changes** unless explicitly regenerated. Numbers are never reused (the counter only goes up).
6. **Unique per tenant**, shared across branches.
7. **Text on labels** = product name + the ID the company chose in *Settings → Product Primary Unique Id* (Item Code / SKU / System ID), falling back to the system ID if empty.

## 4. Phase 1: generate, show, print, find

### Generation
Barcodes are created at every point a product or batch is born:
- Product create form (and inline "+ Create New" from invoices). The form shows one muted line: *"A barcode will be generated when you save."* No input to fill.
- New batch from Purchase Invoice ("+ Create Batch").
- New batch from Stock Adjustment (create and edit).
- **Backfill:** every existing seeded product already has one.

### Showing it
- **Product Overview:** barcode image + number sit inside the first info card (below Expiry Date). A view icon opens the Print Preview.
- **Batch Details table:** each batch has its barcode; row menu has *Print label*.
- Batch View shows the printed label itself, so what you see is what prints.

### Printing labels
- Two presets: **A4 sheet** (3 × 8 labels, 70 × 37 mm) and **Roll** (50 × 25 mm thermal).
- Label = name + display ID on one line, bars, number. Batch labels add **"Batch X · Exp date"** in the company's date format.
- Rendered as **SVG (JsBarcode)** and exported to **PDF**, so it stays sharp and prints the same on any printer.
- Entry points: product header *More Actions → Print label → size*, batch row menu, and products list bulk action.

### Finding by barcode
- Products list search: paste or scan a barcode + Enter opens the product directly (batch code opens the product with that batch).
- Bulk select → **Print labels** for many products at once.

## 5. Design iterations (what changed and why)

This is the most useful part for the case study: the first spec was reasonable, but using the prototype exposed simpler answers.

| # | First version | Final | Why |
|---|---|---|---|
| 1 | Print dialog with Preset, Copies, Show price switch, Batch picker, live preview | Pick a size from a menu → **Print Preview popup** with Download and Print | Matches how invoices already print in Providhy. Fewer decisions; the preview *is* the confirmation |
| 2 | Print Preview as a side drawer (invoice pattern) | **Centered popup** with a large label | A label is small; a drawer wasted space and made the label hard to check |
| 3 | Selling price on the label | **No price** | Prices change; printed labels would go stale and mislead customers. The barcode deliberately encodes nothing that changes, so the label shouldn't either |
| 4 | Barcode in its own Overview section | Moved: bottom → left column → **inside the first info card**, image + number only | It is product identity, like SKU, not a separate feature. Less visual weight |
| 5 | Copy button with toast | Inline icon / "Copied" state, then removed in favour of view icon | Toasts are noise for a tiny action |
| 6 | Regenerate barcode with warning modal | **Paused** (code kept, commented out) | Risky (kills printed labels) and no real need yet. Better to ship without it than ship a footgun |
| 7 | Product + batch barcodes for batch products | **Batch barcodes only** | Removes the ambiguous "which code do I scan?" case at the counter |
| 8 | Batch label without expiry, then batch number only | **"Batch X · Exp date"** in company date format | Expiry is what staff actually check on the shelf |
| 9 | Print label as a header button next to Edit | Inside **More Actions** with a size submenu | Keeps the header calm; printing is occasional, not primary |
| 10 | Expired-batch warning in print dialog | Dropped | Reprinting labels for an expired batch is a valid action (relabeling for returns, audits) |

## 6. Phase 2: Scan to bill on the Sales Invoice

### The flow
1. Laptop: Sales Invoice → camera menu → **Use my phone as scanner** → a QR code appears.
2. Phone: open the normal camera, point at the QR → a Providhy scan page opens. **No app, no login.**
3. Scan an item → the line appears on the laptop invoice. Scan again → qty becomes 2.
4. Scan an unknown manufacturer code → *New barcode* → **Link to item** → pick product → added, and found directly next time.
5. Finish payment, save and print on the laptop as usual.

### Three input methods, one function
- **Scan bar** above the items table: type/scan + Enter, or normal search.
- **USB/Bluetooth scanners:** global "keyburst" capture (keys < 50 ms apart ending in Enter) works without focusing the box, and never steals typing from Qty or Remarks.
- **Camera:** "Use this camera" (laptop webcam) or "Use my phone as scanner".

All three go through one `addScannedCode()` which reuses the invoice's existing row builder, so pricing, VAT and stock rules are never duplicated.

### Scan behaviour
| Scan | Result |
|---|---|
| New product | Adds a line, qty 1 |
| Product already on bill | Qty +1 |
| Batch code | Line with that batch; a different batch gets its own line |
| Product code of a batch product | Batch auto-picked by **FEFO** (first expiry, first out, skipping expired and empty) |
| Expired batch | Added, with a red "Expired {date}" message |
| Zero/negative stock | Added, with the existing stock warning |
| Inactive product | Not added, message shown |
| Unknown code | Not added → **Link to item** / **Create item** |

- Changed row **flashes green** and scrolls into view. **No toast per scan** (they pile up at the counter).
- Scans are queued so a scanner's burst mode never loses one.
- Scan bar is hidden when the invoice is created from an Order or Delivery Note.

### Phone scanner page (`/scan/[sessionId]`)
- Full-screen, works on 360 px phones. Rear camera, continuous scanning (`BarcodeDetector`, fallback `@zxing/browser`). EAN-13/8, UPC, Code 128, QR.
- Same code within 1.5 s ignored. Beep + vibrate + green flash per scan, list of results from the laptop, undo per line, torch, type-number fallback.
- Clear camera-permission copy: *"Providhy uses the camera only to read barcodes. Nothing is recorded."*
- **Pair once per shift:** pairing is remembered in the browser; every new Sales Invoice resumes it. When no invoice is open, the phone says so instead of dropping the connection.

### Manufacturer barcodes
Unknown codes can be linked to a product (duplicates blocked: *"Already used by Sunflower Oil 1L"*), logged in activity, shown on Overview as "Manufacturer barcode", and found by list search.

## 7. Technical architecture

- `src/lib/barcode.js`: UI-free helpers (`checkDigit`, `generateBarcode`, `isValidBarcode`, `findByBarcode`, `findByAnyBarcode`, `getDisplayId`). Phase 2 reused them unchanged.
- `src/mock/barcodeStore.js`, `productCatalog.js`: persistent mock catalog + tenant counter (localStorage), so products created in the sandbox get real, unique codes.
- `src/componentsv2/barcode/*`: `BarcodeSvg`, `LabelPdf`, `PrintLabelPreview`, `barcodeLabel.js` (presets, label CSS in mm).
- `src/componentsv2/scanner/*`: `ScanBar`, `CameraScanner`, `PhonePairModal`, `LinkItemModal`, `useKeyburstScanner`, `useScanPairing`.
- **Phone ↔ laptop relay:** `/api/scan` route (create, claim, send, poll, presence, end) backed by **Upstash Redis** with a one-time token check. If the relay isn't configured, `scanChannel.js` falls back to same-browser `BroadcastChannel`, so the demo always works.
- QR expires after 2 minutes, token is single-use, session ends on Disconnect / Save / idle.

## 8. Edge cases handled
- No SKU while Primary ID = SKU → falls back to system ID.
- Same batch number on two products → different barcodes (number isn't in the value).
- Negative or hold-only stock batches.
- Long or Nepali (Devanagari) names → truncated on one line, never wrap.
- Two phones on one QR → second rejected. Laptop tab closed → phone shows Disconnected.
- Camera busy, permission denied, non-https → specific messages with the type-number fallback.

## 9. Out of scope / next
- Regenerate barcode (built, paused).
- Scanning in Purchase, Stock Adjustment, Transfers, Delivery Note, Returns (scan core is reusable).
- Weighed-price barcodes, box/secondary-unit barcodes, serial numbers.
- Label template editor in Settings, print/regenerate permissions.
- Product import with barcodes (no import mock in sandbox).

## 10. Outcomes and learnings
- **Prototype in code, not just Figma.** Real printing, real camera, real phone pairing surfaced issues no static mock would (label size on screen, toast spam, the drawer being wrong for a small label).
- **Reuse existing patterns.** Label printing became "just like invoice preview"; scanning reuses the invoice row builder. Less to learn, less to break.
- **Design out ambiguity instead of explaining it.** Dropping price from labels and product barcodes from batch products removed whole classes of errors.
- **Meet users with what they have.** Phone-as-scanner (no app, no login) turns every shop into a scanning shop at zero hardware cost.
- **Ship less when it's risky.** Regenerate was paused rather than shipped half-safe.

## Appendix: commit timeline

**16 Dec, Phase 1**
- Barcode helpers, persistent product catalog, seeded barcodes
- Generate on product create and new batches
- Print label dialog (A4 + roll presets)
- Barcode on Overview, batch actions, header Print label / Regenerate
- Products list barcode search + bulk Print labels
- Iterations: Overview placement (×4), drop price, centered text, name + ID one line, Regenerate paused, batch-only barcodes for batch products, batch label content, print flow → invoice-style preview → centered popup

**17 Dec, polish + Phase 2**
- Barcode inside first Overview info card; view icon opens Print Preview
- Print label into More Actions with size submenu
- Batch labels show expiry in company date format
- Sales Invoice scan to bill: scan bar, USB capture, camera, phone pairing, Link to item
- Phone scanner pairs once per shift, relayed through `/api/scan` (Upstash Redis)
