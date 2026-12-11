---
title: Multi-Company & New Onboarding
description: Letting one owner run many companies from one account.
product: Providhy ERP
role: Product Designer, also built the UI
year: 2026
tools: Figma, Next.js
cover: /case-studies/multi-company/admin-console.jpg
preview: https://multibranch-kohl.vercel.app/admin
---

## Overview

Providhy is an ERP for businesses in Nepal. Business groups wanted to run all their companies from one login. I redesigned signup and added a **Multi-Company** add-on, with an **Admin Console** where a group owner manages every company in one place.

## The problem

- Signup asked people to **pick a package before they had an account**, so the order felt wrong.
- **One account meant one company.** Groups had to sign up again for each company.
- Group owners had **no single place** to see, add, or pay for all their companies.

## The goal

A clear order: **Account → Plan & Pay → Company.** One choice at payment, the Multi-Company add-on, decides where the user goes next.

## The new flow

```
Create account → Verify email → Plan & Pay
                                    │
           ┌──── no add-on ─────────┴───── Multi-Company ────┐
           ▼                                                 ▼
     Company setup                              Admin Console
           │                                    (add companies)
           ▼                                                 │
     Company portal  ◄──────────── open company ─────────────┘
```

![Plan & Pay with the Multi-Company add-on](/case-studies/multi-company/plan-pay.png)

## Key decisions

1. **Pay before company setup.** What the user buys decides the next step: one company form, or the Admin Console.
2. **An add-on, not a new plan.** A toggle and a "No. of companies" stepper. The order summary updates live with VAT.
3. **Groups skip setup.** Multi-Company buyers go straight to the Admin Console and add companies there.
4. **Limits you can see.** Users add only as many companies as they paid for. A clear "limit reached" state offers to buy more.
5. **Smart login.** The same login form. A head company opens the Admin Console, everyone else opens their portal.
6. **Upgrade any time.** A single-company owner can turn on Multi-Company later from Billing, with prorated pricing.

## What I designed

- **Signup:** account details, email OTP, and Plan & Pay states (trial, add-ons, processing, success, failed)
- **Company setup:** one form with validation, empty, and error states, plus "Skip for now"
- **Admin Console:** companies in grid and list views, add/edit company, user management
- **Billing:** active, expiring, grace period, expired, and limit-reached states, plus an invoice drawer
- **Upgrade flow:** Billing → add Multi-Company → eSewa → Admin Console ready
- **Branches:** a branch list per company, an add-branch dialog, and limit states

![Billing in the Admin Console, with the branch limit reached](/case-studies/multi-company/billing.jpg)

## Outcome

- **About 50 Figma screens**, plus a **clickable prototype in code** that runs the whole flow on mock data
- Design and code stay in sync, and **code is the source of truth**
- Signup went from one path for everyone to **two clear paths: single owner and group owner**

## What I learned

Asking one question at the right moment, *one company or many?*, removed a whole step for groups. Building the UI myself also let me test every state for real before handoff.

## Next

- An "Agent" account type for accountants and auditors who manage many clients
- Archiving companies, and moving existing customers into a group
- Inviting users across companies
