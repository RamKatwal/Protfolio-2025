---
title: "Multi-Branch & Stock Transfer"
description: Moving stock between branches so nothing gets lost on the way.
product: Providhy ERP
role: Product Designer, also built the prototype
year: 2026
tools: Figma, Next.js, Jira
cover: /case-studies/multi-branch/both-sides.jpg
preview: https://providhy-2-0.vercel.app/inventory/stock-transfer
accent: "#12807e"
---

## At a glance

| | In short |
|---|---|
| **Problem** | When stock left one branch, the other side could not see it coming |
| **What I made** | The branch journey: buying branches, setting them up, moving stock, reporting |
| **Main idea** | Send, wait where the other side can see it, accept. The same in both directions |
| **Status** | Working prototype with demo data |

## The problem

Picture a pharmacy with a head office and two branches. Head Office sends 10 strips of paracetamol to Pokhara. Then three things go wrong:

- **Pokhara cannot see** that anything is on its way.
- When Pokhara sends stock back, **Head Office cannot see the return.**
- The report shows a total, but not **which documents** made it.

Between leaving and arriving, the goods were "in the air".

## The flow

![Four documents, one repeating rule](/case-studies/multi-branch/one-pattern.png)

## Decision 1: Put waiting stock where people already look

**Problem.** Nobody searches for something they do not know exists.

**Choice.** When Head Office approves a transfer, a receipt appears by itself in the branch's **Pending** tab. The branch does not create anything. It opens, checks and approves.

![Head Office sees everything it sent. Pokhara sees only its own work](/case-studies/multi-branch/both-sides.jpg)

## Decision 2: Fill in the receipt, never retype it

**Problem.** If a branch types what it received, small mistakes make two versions of the truth.

**Choice.** The receipt comes from the transfer, with items, quantities and rates already in place, and a link back to the original.

**Cost.** The branch approves the whole transfer in one step. If only part of it arrives, that must be handled separately.

![The receipt carries its source document, items and quantities](/case-studies/multi-branch/receipt.jpg)

## Decision 3: One pattern, two directions

**Problem.** A transfer and a return look like two features, with two sets of screens to learn.

**Choice.** I treated them as one rule running both ways. A return waits for Head Office just as a transfer waits for the branch.

| | Head Office to branch | Branch to Head Office |
|---|---|---|
| **Send** | Internal Transfer | Stock Return |
| **Wait** | Branch's Pending tab | Request to Head Office |
| **Accept** | Internal Transfer Receipt | Internal Transfer Return |

## Decision 4: Stock moves only on approval

**Problem.** A half-finished form should not change what the shelf says.

**Choice.** New documents start as drafts. Head Office stock goes down when the transfer is approved. A pending transfer can still be cancelled.

## Setting up branches

Each company's existing setup becomes its **Head Office**, at no extra cost. More branches are bought as one pool and given to any company.

![Branches for each company, managed in one place](/case-studies/multi-branch/branches.jpg)

## What I know, believe and still need to measure

| Know | Believe | Still to measure |
|---|---|---|
| Both sides can see every transfer | Fewer phone calls asking "did it arrive?" | Time from sent to accepted |
| Receipts are filled in automatically | Fewer mismatches between branches | Transfers corrected per month |
| Transfers and returns share one rule | Learning one teaches the other | Can a new user do a return without help? |

## What I learned

- **Design the rule before the screens.** Once "send, wait, accept" worked, most screens were small variations.
- **Visibility was the real feature.** The forms were easy. Showing the right thing to the right side was the work.
- **Always test the other side.** A transfer looks finished to the sender long before it is finished for the receiver.
