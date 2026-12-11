---
title: Fonepay Quickbill
description: A simple bill maker for small Fonepay merchants. Add items, get paid by QR or cash, share a proper bill.
product: Fonepay (mini app)
role: Product Designer, also built the prototype
year: 2026
tools: Notion, Expo, React Native
cover: /case-studies/fonepay-quickbill/cover.jpg
---

## Overview

Quickbill is a **mini app inside Fonepay** for small shops in Nepal: tea stalls, salons, bakeries, hardware stores. It does one thing: **Create bill → Get paid → Share**. I shaped the product, designed the flow and built a working prototype to test it.

[View the prototype](https://fonepay-bill.vercel.app/dashboard)

## The problem

- Small merchants already take payments with Fonepay QR, but **can't give the customer a proper bill** without buying a billing app or a printer.
- Totals and discounts are **worked out by hand at the counter**, often with customers waiting.
- Sales live in **paper notebooks or nowhere**, so the owner can't see how the day went.

## Who it's for

- **Micro merchants already on Fonepay**, where the owner is usually also the cashier
- Shops **below the e-billing threshold**: no legal need for a tax invoice, but they still want to look professional
- People who are **not very tech-savvy**, so every step has to be obvious

## The goal

Connect **making a sale** and **getting paid**, and wrap it in something that looks legitimate to the customer.

```
Add items → total calculates itself
        → Fonepay QR  or  Cash
        → proper-looking bill → share
        → saved to history automatically
```

![Dashboard with sales summary and recent bills](/case-studies/fonepay-quickbill/dashboard.jpg)

## Key decisions

1. **One big "Create sale" button.** The dashboard exists to start a sale. Sales totals and recent bills sit around it.
2. **The app does the maths.** Amount, subtotal, discount, net and **amount in words** update live. The merchant never uses a calculator.
3. **Frequent items as chips.** Regulars buy the same 4–5 things every week. One tap fills the name and the last price.
4. **Estimate first, Invoice after.** A preview labelled *Estimate* lets the merchant check before payment. The final bill is labelled *Invoice* and gets a number.
5. **QR and Cash are equals.** Fonepay QR is the default, but cash is one tap away. Both end in the same bill.
6. **Plan for failure.** The QR has Waiting, Paid and Failed states, with a clear "Reset QR" to try again.
7. **Prepare bills in advance.** A home baker can make the bill from a WhatsApp order and just show the QR at pickup. Back-dating is allowed, future dates are not.
8. **It's a receipt, not a tax invoice.** I kept the scope honest: no accounting, no VAT compliance.

![New sale with line items and live totals](/case-studies/fonepay-quickbill/new-sale.jpg)

![Fonepay QR sheet with payment status](/case-studies/fonepay-quickbill/qr.jpg)

## What I designed

- **Dashboard:** period summary (Today, This week, This month, custom) with change vs the last period and a Fonepay / Cash split
- **New sale:** line items, quick-pick items, quantity stepper, flat discount, date picker
- **Bill preview and final bill:** one shared bill layout with merchant details, item table and amount in words
- **Payment:** QR sheet with live status, and a cash path
- **Sharing:** the bill becomes a PDF and opens the phone's share sheet
- **History:** filter by payment mode and date, open any old bill and share it again
- **Settings:** light / dark mode and a choice of font

![Generated bill ready to share](/case-studies/fonepay-quickbill/bill.jpg)

## Reviewing my own work

After the build, I clicked through every screen in light and dark mode and logged **15 findings** with a severity each. The biggest ones:

- The dashboard opened on **Today**, which is almost always empty. It read as broken on launch.
- Some **empty states were dead ends**, with no way to clear a filter.
- **"Selected" looked different** in different places (red in some, dark in others).
- The bill needed a **"not a tax invoice" line**.

## Outcome

- A **working prototype** covering the full path, from sale to payment to a shared PDF bill
- A **screen spec for all 11 screens** and a findings backlog the team can work through
- A clear base for what comes next: verified sales data could later power **merchant insights** and even **small loans** for shops that banks can't see today

## What I learned

For very small businesses, **speed at the counter is the whole product**. Every extra tap shows up as a customer waiting.
