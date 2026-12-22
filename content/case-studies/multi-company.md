---
title: "Multi-Company & New Onboarding"
description: One question at signup that lets an owner run one company or many.
product: Providhy ERP
role: Product Designer, also built the UI
year: 2026
tools: Figma, Next.js
cover: /case-studies/multi-company/admin-console-light.jpg
preview: https://multibranch-kohl.vercel.app/admin
accent: "#18181b"
---

## At a glance

| | In short |
|---|---|
| **Problem** | One account meant one company, so business groups signed up again and again |
| **What I made** | A new signup, an Admin Console, and billing for groups |
| **Main idea** | Ask "one company or many?" at the moment the owner pays |
| **Status** | Clickable prototype with demo data, about 50 Figma screens |

## The problem

Some owners run a trading firm, a shop and a logistics company. In Providhy, each needed its own account. For them:

- Signup asked for a **package before they had an account.**
- Every company meant **signing up again.**
- There was **no single place** to see, add or pay for everything.

## The flow

![One choice at payment leads to two clear paths](/case-studies/multi-company/two-paths.png)

## Decision 1: Pay before setting up a company

**Problem.** The old order asked people to choose a package before they knew where they were.

**Choice.** Account first, then plan and payment, then company. What the owner buys decides the next screen. The summary updates as they choose, with VAT included, so the total is never a surprise.

**Cost.** Asking for payment early can put people off. A 14-day free trial with no card is the default choice.

![The total updates with every choice, VAT included](/case-studies/multi-company/plan-pay.jpg)

## Decision 2: An add-on, not another plan

**Problem.** A separate "Group plan" would make everyone compare one more column, including owners with a single shop.

**Choice.** Multi-Company is something you add to a normal plan. People with one company can ignore it, and can turn it on later from Billing.

## Decision 3: Groups skip the company form

**Problem.** A group owner with five companies should not fill in a form designed for one.

**Choice.** They go straight to the **Admin Console** and add companies there. Each card shows its plan, status, users and branches, and one clear next step.

![Each company card shows its status and one next step](/case-studies/multi-company/admin-console-light.jpg)

## Decision 4: Show limits before people hit them

**Problem.** Finding out you cannot add a company after filling in the form is a bad surprise.

**Choice.** The limit is always visible. When it is reached, the same place offers to buy more.

## The states nobody sees in a demo

Billing is mostly about what happens when things go wrong.

| State | What the owner needs |
|---|---|
| Trial | How many days are left |
| Expiring | A reminder while there is still time |
| Grace period | Keep working, but know the date |
| Expired | What is locked, and how to continue |
| Limit reached | Buy more, right here |
| Payment failed | Try again without starting over |

## What I know, believe and still need to measure

| Know | Believe | Still to measure |
|---|---|---|
| The full flow runs in the prototype | Fewer people stop during signup | How many finish each step |
| Groups skip the single-company form | Owners understand add-ons better than plans | How many choose Multi-Company |
| One login reaches every company | Fewer duplicate accounts | Accounts per business group |

## What I learned

- **One question at the right time beats a longer form.**
- **Design the bad days too.** Expired, failed and full took more thought than the happy path.
- **Building it myself tested every state.** A static file lets you forget the awkward ones.

## Next

- An account type for accountants who look after many clients
- Moving existing customers into a group
- Inviting one person to several companies
