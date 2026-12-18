---
title: Barcodes & Scan-to-Bill
description: Giving every item a label and letting cashiers bill by scanning, with a USB scanner, a laptop camera, or their own phone.
product: Providhy ERP
role: Product Designer, also built the prototype
year: 2026
tools: Next.js, Ant Design, Figma, Jira
cover: /case-studies/barcode/label-print.jpg
---

## Overview

After [Multi-Branch](/case-studies/multi-branch), shops needed a faster counter. I designed barcodes in Providhy from start to finish: generating them, printing labels, and **scanning items onto a Sales Invoice**. I built it as a working prototype in code in **2 days**.

## The problem

- Shops bill by **typing or searching** for every item. It's slow, and similar names lead to wrong picks.
- Most products in Nepali shops have **no barcode we control**. Manufacturer codes are often missing or duplicated.
- Many shops **don't own a scanner**. They have a laptop running Providhy and a phone in their pocket.
- Food and medicine need the **right batch** on the bill, not just the right product.

## The goal

Every physical item can carry a Providhy label. A cashier can bill by scanning with **whatever they already have**.

## The new flow

```
Save product / batch → barcode generated
        ↓
Print label (A4 sheet or thermal roll)
        ↓
Scan at the counter:
  USB scanner  ·  laptop camera  ·  phone (scan a QR, no app)
        ↓
Line added to the Sales Invoice → save and print as usual
```

![Print preview of a product label](/case-studies/barcode/label-print.jpg)

## Key decisions

1. **Every Goods product gets a barcode on save.** Nothing to fill in. Services and fixed assets don't get one.
2. **Batch products get one barcode per batch,** and no product barcode, so there's never a "which code do I scan?" moment.
3. **13 digits in the in-store range** (`2…`), so they never clash with real manufacturer barcodes.
4. **The barcode encodes nothing.** Name, batch and expiry are looked up after the scan, so editing a product never breaks printed labels.
5. **It never changes and is never reused.** It's unique per company and shared across branches.
6. **Label text uses the company's chosen ID** (Item Code, SKU or System ID).

## What I designed

**Phase 1: generate, show, print, find**
- Barcodes are created wherever a product or batch is born: product form, purchase invoice, stock adjustment, plus a backfill for existing products
- The barcode sits in the product Overview card, and each batch row has its own label
- **Label printing** in two sizes, A4 (3 × 8) and thermal roll (50 × 25 mm). The output is a sharp PDF, and batch labels show "Batch X · Exp date"
- In the products list, scanning a code opens the product directly, and you can bulk-print labels

![Barcode inside the product Overview card](/case-studies/barcode/overview.jpg)

**Phase 2: scan to bill**
- A **scan bar** on the Sales Invoice
- **USB scanners** work anywhere on the page without stealing typing from Qty or Remarks
- **Camera scanning**, using the laptop webcam or **the cashier's phone**: scan a QR and a scan page opens. No app, no login, and it **pairs once per shift**
- **Unknown manufacturer codes** can be linked to a product once and are found directly after that

![Scan bar on the Sales Invoice](/case-studies/barcode/scan-bar.jpg)

![Phone scanner page](/case-studies/barcode/phone-scanner.jpg)

| Scan | Result |
|---|---|
| New product | Adds a line, qty 1 |
| Product already on bill | Qty +1 |
| Batch product | Batch picked by **first expiry, first out** |
| Expired batch | Added, with a red "Expired" message |
| Inactive product | Not added, message shown |
| Unknown code | **Link to item** or **Create item** |

The changed row **flashes green** and scrolls into view. There's **no toast per scan**, because they pile up at a busy counter.

## Design iterations

Using the prototype showed me simpler answers than the first spec had.

| First version | Final | Why |
|---|---|---|
| Print dialog with many options | Pick a size → **print preview** | Matches how invoices already print. The preview *is* the confirmation |
| Preview in a side drawer | **Centered popup** | A label is small, and in a drawer it was hard to check |
| Price on the label | **No price** | Prices change, and printed labels would go stale |
| Barcode in its own section | **Inside the first info card** | It's product identity, like SKU |
| Product + batch barcodes | **Batch barcodes only** | Removes the ambiguous scan |
| Regenerate barcode | **Paused** | It would break printed labels, with no real need yet |

## Outcome

- A **working prototype** of the full journey, from label generation to scan-to-bill, with real printing, real camera scanning and real phone pairing
- **Any shop can scan at zero hardware cost,** using a phone they already own
- One scan function serves all three input methods and reuses the invoice's existing pricing, VAT and stock rules

## What I learned

- **Prototype in code.** Real printing and a real camera showed problems no static mockup would, like toast spam and the drawer being wrong for a small label.
- **Design out ambiguity instead of explaining it.** Dropping the price and the product barcodes for batch items removed whole classes of errors.
- **Ship less when it's risky.** Pausing Regenerate was better than shipping it half-safe.
