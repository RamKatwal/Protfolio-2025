---
title: Multi-Branch & Stock Transfer
description: Letting one company run many branches, and move stock between them without losing track.
product: Providhy ERP
role: Product Designer, also built the UI
year: 2026
tools: Figma, Next.js, Jira
cover: /case-studies/multi-branch/branches.jpg
preview: https://multibranch-kohl.vercel.app/admin
---

## Overview

After [Multi-Company](/case-studies/multi-company), the next step was **branches inside one company**, like a pharmacy with 3 outlets. I designed the whole branch journey, from buying branches and setting them up to moving stock between them and reporting on it.

## The problem

- Providhy could run many companies, but **not many branches inside one company**.
- When Head Office sent stock, **the branch couldn't see what was waiting** for it.
- When a branch sent stock back, **Head Office couldn't see the return at all**. The goods were "in the air".
- Transfer reports **couldn't be filtered by branch** and didn't show which documents made up a number.

## The goal

One branch model that works from **buying → setup → daily stock movement → reports**. Every document should show up on the side that has to act on it.

## The new flow

```
Buy branches → Add branches → Switch branch

   HEAD OFFICE                        BRANCH
1. Send stock      ── sends ──►  Pending from Head Office
                                 2. Receive stock
                                 3. Return stock ──┐
Pending from branches  ◄───────────────────────────┘
4. Receive return

Reports: filter by branch → expand a product → see its documents
```

![Stock transfers between Head Office and a branch](/case-studies/multi-branch/stock-transfer.jpg)

## Key decisions

1. **Head Office is free.** Each company's current setup becomes its Head Office. Extra branches are bought as one pool and assigned to any company.
2. **One pattern, two directions.** "Send → shows as pending → receive" works the same both ways. I designed it once and reused it.
3. **Pending tab with a count badge.** Users don't search for what to receive. It waits for them.
4. **Receive from a reference, never by hand.** The form fills itself in. Users only type "Receive now", which can't be more than what's pending.
5. **Partial is OK.** Receive 6 of 10 and the other 4 stay pending. The sender sees "Partially received 6/10".
6. **Stock moves only on approval,** so drafts never change inventory.
7. **Returns always start at the branch,** with a required reason: excess, damaged, expired, wrong item, or other.
8. **The branch filter means "the other side".** So the report answers "what did we send to Pokhara?"

![Pending from Head Office tab](/case-studies/multi-branch/pending.png)

![Receive form: Sent, Pending, Receive now](/case-studies/multi-branch/receive-form.png)

## What I designed

- **Pricing:** a Multi-Branch add-on with a branch stepper in signup and billing
- **Admin Console:** branch list per company, add/edit dialog with an auto-suggested code, Head Office badge, limit and empty states
- **In the app:** a company and branch switcher, and "Head Office only" states
- **Stock transfer:** 4 document types, Pending tabs on both sides, receive and return forms with quantity limits, progress statuses, and void rules
- **Reports:** 4 transfer reports with a branch filter and product rows that expand into their documents
- **Groundwork:** a Location field on invoices and products, plus location-based stock reports

![Transfer report with an expanded product row](/case-studies/multi-branch/report.png)

## Outcome

- A **full branch journey**, from purchase to reports, as a **clickable prototype in code** with matching Figma screens
- Every transfer is **visible to both sides**, so nothing is "in the air" anymore
- Edge cases are handled: receiving or returning too much, voiding a document that others depend on, the wrong role opening a page, and companies without the add-on

## What I learned

Design the flow as a **reusable pattern first**. Once "send, pending, receive" worked, most screens became small variations of it.
