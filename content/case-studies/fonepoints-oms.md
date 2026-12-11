---
title: Fonepoints OMS
description: Tracking Fonepoints reward orders from the merchant's shelf to the customer's door, with delivery proven by a voucher.
product: Fonepoints × Providhy
role: Product Designer, also built the prototype
year: 2026
tools: Notion, Next.js, Radian UI
cover: /case-studies/fonepoints-oms/cover.jpg
---

## Overview

Fonepoints is a loyalty app in Nepal. People earn points on digital payments and spend them on deals from partner shops, many of them delivered. I designed an **Order Management System (OMS)** that tracks each of those orders after it's placed: who prepares it, who delivers it, and whether it really arrived.

[View the prototype](https://fonepoints-oms.vercel.app/orders)

## The problem

- A redemption order **stopped at the Sales Order**. After that, nothing was tracked.
- Merchants had **no single place** to see what to prepare, who was delivering it, or if it reached the customer.
- Fonepoints support **couldn't tell where an order was stuck**, or fix its status safely.
- With no proof of delivery, **"I never got it" was hard to settle**.

## The goal

One order screen with **one clear status** that the merchant, support and Fonepoints all see. An order only counts as delivered when the **customer's voucher proves it**.

## The new flow

```
Customer redeems points → order arrives in OMS

Preparing → Ready for delivery → Delivering → Delivered
   merchant      merchant           merchant      rider scans the
   prepares      marks ready        assigns       customer's voucher
                                    a rider
                        (any stage can end in Failed)

Every step is logged and synced back to Fonepoints
```

![Order queue with status tabs and search](/case-studies/fonepoints-oms/queue.jpg)

## Research first

I studied how **10 platforms** handle orders, riders and support: Shopify, Daraz, Uber Eats, DoorDash, Zomato, Swiggy, Onfleet, Shipday, Pathao and Gorgias vs Zendesk. A few ideas came straight from them:

- **Daraz:** counter cards and one big button per stage, a pattern Nepali merchants already know
- **DoorDash:** search by any ID, and a short undo after "Mark ready"
- **Zomato:** late orders turn red
- **Swiggy:** the customer holds a code that the rider needs, which is the same idea as our voucher
- **Onfleet:** scan first, with "enter manually" as the fallback

One thing **none of them had: a limit on wrong code attempts**. That part I had to design from scratch.

## Key decisions

1. **The voucher is the proof.** Merchants can't mark an order Delivered by hand. It happens only when Fonepoints accepts the customer's voucher.
2. **One main button per stage.** The order page shows a stepper and only the next action that makes sense.
3. **A rider needs 3 details.** Name, phone and vehicle number are all required before an order can go out.
4. **5 tries, then locked.** The rider portal shows the tries left *before* the first attempt. After 5 wrong tries, the rider is told to contact support.
5. **The same error for any mismatch.** A wrong Order ID and a wrong voucher get the same message, so nobody can guess which orders exist.
6. **4 clear result screens:** Delivered, Already redeemed, Doesn't match (with tries left), and Blocked.
7. **No duplicate orders.** If Fonepoints sends the same order twice, OMS returns the existing one instead of making a new one.
8. **Support can override, but it's on record.** Changes need permission, and each one logs who, when, the old status and the new one.

![Order detail with status stepper and timeline](/case-studies/fonepoints-oms/order-detail.jpg)

![Rider portal after a wrong voucher: same message, 4 of 5 tries left](/case-studies/fonepoints-oms/rider.jpg)

## What I designed

- **Order queue:** status tabs, search by OMS ID, Fonepoints reference, customer or rider, and late orders highlighted
- **Order detail:** both IDs, a status stepper, the deal items with their points value, a rider card and an activity timeline
- **Mark ready and Assign rider** dialogs
- **Rider portal:** mobile-first, scan the QR or type the code, a tries-left meter and 4 result screens
- **Edge cases:** I wrote out 17, from duplicate orders and slow networks to a voucher being redeemed while the order failed to update

## Outcome

- A **working prototype** of the merchant portal and the rider portal, built on the real API contracts with a mock backend, so a real backend can be plugged in later
- A spec with **5 happy paths, 17 edge cases and acceptance criteria** the team could build and test against
- A short list of **open questions for Fonepoints**, such as who can unlock a blocked order and whether support may mark an order delivered without a voucher

## What I learned

When the riskiest step is a security one, **design it like a product**. Clear messages, a visible tries-left count and a way out to support keep it safe without making riders feel punished.
