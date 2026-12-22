---
title: "Barcodes & Scan-to-Bill"
description: Letting any shop bill by scanning, with the phone already in the cashier's pocket.
product: Providhy ERP
role: Product Designer, also built the prototype
year: 2026
tools: Next.js, Ant Design, Figma, Jira
cover: /case-studies/barcode/scan-bar.jpg
preview: https://providhy-2-0.vercel.app
accent: "#12807e"
---

## At a glance

| | In short |
|---|---|
| **Problem** | Cashiers type or search for every item, and similar names lead to wrong picks |
| **What I made** | Barcodes, label printing, and scanning onto a sales invoice |
| **Main idea** | Use what the shop already has: a scanner, a laptop or a phone |
| **Status** | Working prototype, designed and built in 2 days |

## The problem

A cashier has a queue. For each item they type part of a name, read a list and hope they pick the right one. Four things make this harder in the shops we design for:

- Many products have **no barcode the shop controls.** Maker codes can be missing or repeated.
- Many shops **do not own a scanner.** They have a laptop and a phone.
- Food and medicine need the **right batch**, not just the right product.
- Prices change, so anything printed on a label can become wrong.

**Goal:** every item can carry a label, and any cashier can bill by scanning it.

## The flow

![A USB scanner, laptop camera and phone all follow the same rules](/case-studies/barcode/three-inputs.png)

```
Save product or batch   →  barcode is made
Print label             →  A4 sheet or thermal roll
Scan at the counter     →  line appears on the bill
Save and print          →  same as before
```

## Decision 1: Use the phone in their pocket

**Problem.** Asking a small shop to buy a scanner stops the feature before it starts.

**Choice.** The cashier picks "Use my phone as scanner", scans a QR with the normal camera, and a scan page opens. **No app and no login.** It pairs once per shift.

**Cost.** Phone cameras struggle with poor light and shiny wrapping. So there is a torch, a way to type the number, and support for USB scanners.

![The camera menu offers this laptop or the cashier's phone](/case-studies/barcode/scan-menu.jpg)

## Decision 2: The barcode stores nothing

**Problem.** If a label holds the name or price, every edit makes printed labels wrong.

**Choice.** The code is only a number. Name, batch and expiry are looked up after the scan. It starts with 2, a range kept for in-store use, so it does not clash with makers' codes.

I also **removed the price from the label.** A label with last month's price starts an argument at the counter.

![The label: name, shop code, bars and number, with no price](/case-studies/barcode/label-print.jpg)

## Decision 3: One item, one code to scan

**Problem.** Medicine with batches first had two codes: one for the product, one for the batch. Which one should the cashier scan?

**Choice.** Products with batches have **only batch barcodes.** The wrong scan is no longer possible.

**Cost.** Every new batch needs new labels.

## Decision 4: Stay quiet when it works

**Problem.** My first idea was a pop-up message for each scan. On a busy bill they pile up and cover the screen.

**Choice.** The row flashes green, and a short line beside the scan bar says what happened. Messages appear only when the cashier must act.

![The same label scanned twice makes one row of two](/case-studies/barcode/scan-annotated.jpg)

| What is scanned | What happens |
|---|---|
| New item | Adds a line with quantity 1 |
| Item already on the bill | Quantity goes up by 1 |
| Item with batches | The batch that expires first is chosen |
| Expired batch | Added, with a red "Expired" message |
| Inactive item | Not added, and the message says why |
| Unknown code | "Link to item" or "Create item" |

## What changed along the way

The first plan was sensible. Using the prototype showed simpler answers.

| First version | Final version | Why |
|---|---|---|
| Print dialog full of options | Pick a size, see the preview, print | The preview is the confirmation |
| Preview in a side drawer | Preview in the centre | A label is small, and a drawer made it hard to check |
| Barcode in its own section | Inside the first product card | It identifies the product, like the SKU |
| Price on the label | No price | Printed prices go out of date |
| Product and batch codes | Batch codes only | No more "which one do I scan?" |
| "Regenerate barcode" button | Paused | One click would break every printed label |

![The barcode sits with the product's other identity details](/case-studies/barcode/overview.jpg)

## What I left out

- **Regenerate.** I built it, then paused it. Nobody needed it yet, and it could do real damage.
- **Labels for weighed goods.** These need a different kind of code.
- **Scanning in purchases and transfers.** The scan logic can be reused, but billing came first.

## What I know, believe and still need to measure

| Know | Believe | Still to measure |
|---|---|---|
| Printing, camera scanning and phone pairing work | Scanning is faster than searching | Time to bill 10 items, typed and scanned |
| All three ways to scan share one set of rules | Fewer wrong items reach the bill | Corrected bills per week |
| It needs no new hardware | Cashiers will pair without help | How many pair on the first try |

## What I learned

- **Build it to feel it.** A static mockup would not have shown the pile of messages or the awkward drawer.
- **Remove the choice instead of explaining it.** Dropping one barcode did more than any help text.
- **Leaving something out is also shipping.** Pausing "Regenerate" protected every label already printed.
