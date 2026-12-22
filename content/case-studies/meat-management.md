---
title: Meat Management System
description: Helping a meat shop see what is left, what was lost, and what it really earned.
product: MMS, a web app for meat shops in Nepal
role: Product Designer, also built the prototype
year: 2026
tools: Figma, Next.js, Radian UI, Claude Code, Cursor
cover: /case-studies/meat-management/cover.jpg
preview: https://meat-management.vercel.app
accent: "#5b35e8"
---

## At a glance

| | In short |
|---|---|
| **Problem** | Meat loses weight, gets cut up and is sold by the kilo, so an owner can sell all day and not know what was earned |
| **What I made** | A working app covering buying, stock, counter, evening count and reports |
| **Main idea** | Show the day the way the shop lives it, and never guess a profit |
| **Status** | Working prototype with demo data. September to December 2026 |

## The problem

A shop buys 150 kg of live chicken. After cleaning, about 105 kg is meat. Some dries out, some is trimmed, some is eaten by staff. The rest is sold in cuts, each at its own price.

By evening, the owner has cash in the drawer and meat in the tray. Three questions are hard to answer:

1. **How much meat is really left?**
2. **How much was lost, and why?**
3. **Did I earn anything today?**

Counting pieces does not work here. Meat is bought, sold and lost by weight.

There is also pressure from outside. In November 2026, [Kathmandu Valley began enforcing meat inspection](https://kathmandupost.com/valley/2026/11/18/kathmandu-valley-begins-selling-meat-with-safety-stamps), so where meat came from matters more than before.

## Who I designed for

| Person | What they need | What they never see |
|---|---|---|
| **Owner** | Stock, losses, profit, prices | Nothing hidden |
| **Shop manager** | Buying, counting, correcting bills | Profit, unless the owner allows it |
| **Attendant** | A fast counter and a way to receive meat | Cost, purchase rate, profit, losses |

I worked from one strict assumption: **some staff may not read well, but they know numbers.** That shaped almost every screen.

## One day, one loop

![Buying, stock, selling, counting, giving a reason, and knowing the result](/case-studies/meat-management/daily-loop.png)

## Decision 1: Pick meat by picture, not by reading

**Problem.** My first Products page was a table: names, codes and dates. It was tidy, and useless to someone who reads slowly.

**Choice.** Every meat became a card with a drawing, a colour, the kilos left and its cuts with prices. The same drawing appears at the counter, in buying and in the evening count.

**Cost.** Fewer rows fit on a screen. For a shop with six meats, that is a fair trade.

![From a table to read to a card to recognise](/case-studies/meat-management/before-after-products.jpg)

New shops do not start from an empty table either. They tap the meats they sell, with Nepali names first, then check example prices.

![Setup starts with pictures and Nepali names](/case-studies/meat-management/setup-meats.jpg)

![Each price must be checked before setup can finish](/case-studies/meat-management/setup-prices.jpg)

## Decision 2: One bill at the counter

**Problem.** The first counter showed the scale, cuts, a new order and a queue of six orders at once. Everything was useful to someone, but not to the person holding the knife.

**Choice.** I cut it to one path: **meat, cut, weight, add, complete.** The queue moved to its own page.

**Cost.** Busy shops that take orders ahead need one more tap to reach the queue.

![The queue left the counter, and the bill stayed](/case-studies/meat-management/before-after-counter.jpg)

![Each step answers the next question the customer asks](/case-studies/meat-management/counter-annotated.jpg)

If a cut has no price, it cannot be sold. The app never treats a missing price as zero.

## Decision 3: Buy the way the market sells

**Problem.** Shops do not always buy meat by the kilo of meat. They may buy live birds by weight, or a goat at a price for the whole animal.

**Choice.** One "Add stock" form with three ways to pay: **Meat kg, Live kg or Per head.** Whichever is used, only the meat that can be sold goes into stock.

If the animal has not been cut yet, the owner can save now and **weigh after cutting.**

**Cost.** Two weights on one line can confuse people, so the form shows the result straight away: the real cost per kilo of meat.

![150 kg live at NPR 250 becomes 105 kg of meat at NPR 357 per kg](/case-studies/meat-management/add-stock-live.jpg)

## Decision 4: Count at closing, with a reason

**Problem.** The app can work out how much meat should be left. The tray often disagrees.

**Choice.** An evening count. Staff weigh each meat and type one number. If it does not match, they tap a reason. A gap of 50 g or less asks nothing.

"Don't know" is a real option. A forced guess would put bad data in the report.

**Cost.** It adds a job at the end of a long day. If nobody does it, losses stay hidden.

![Only real gaps ask a question](/case-studies/meat-management/count-annotated.jpg)

## Decision 5: Never guess the profit

This is the decision I care about most.

**Problem.** My first report took this month's sales and subtracted everything bought this month. In the demo it showed a **loss of NPR 7,278.** That could simply mean the shop had bought meat for next week.

**Choice.** Each sale now uses the oldest meat first and carries that meat's real cost.

![A 3 kg sale can come from two purchases with different costs](/case-studies/meat-management/fifo-trace.png)

If some meat was sold with no purchase recorded, the app **hides the total, says why, and links to the fix.** Here, 30.650 kg has no purchase behind it, so there is no total profit. The meats with complete records still show theirs.

**Cost.** Owners will sometimes see a blank where they expected a number. I think an honest blank beats a confident wrong answer.

![A wrong number became a clear reason](/case-studies/meat-management/before-after-profit.jpg)

## Home: from totals to answers

The first Home had four total cards and made-up figures. The new one is written as sentences an owner might say: "You keep NPR 21 of every NPR 100." "Sell mutton and buff first."

![Totals became answers](/case-studies/meat-management/before-after-home.jpg)

"Usual" compares today with the same weekday in past weeks, not with yesterday. A Saturday should not make Sunday look bad.

## On a phone

Owners check from home, and attendants may have only a phone. Numbers open the app's own keypad, with the unit fixed beside them. A second decimal point cannot be typed.

![Stock, selling and number entry on a phone](/case-studies/meat-management/phone-screens.jpg)

## What I left out

- **Stock for each cut.** Shops buy a goat, not eight legs. Stock is kept per meat, and cuts only set the price.
- **Customer credit (udharo).** I expect it to be the first request. It needs its own design.
- **Tax billing.** The app is not a VAT billing system yet.
- **Three reports.** Supplier costs, staff checks and data health are built but switched off. Five reports are enough to start.

## What I know, believe and still need to measure

| Know | Believe | Still to measure |
|---|---|---|
| The full loop works in the prototype | Pictures help staff who read slowly | Can a new attendant bill three items without help? |
| Profit is hidden when data is missing | Owners will trust an honest blank | Do owners fix the missing purchase, or ignore it? |
| The counter has one path | It is faster than the first version | Time per bill, before and after |
| The count accepts "Don't know" | Shops will count every evening | Days counted in the first month |

## What I learned

- **Draw the work before the screens.** My first version followed records: orders, then batches. The better one follows the shop's day.
- **A tidy table can still be the wrong answer.** It looked professional, but it was made for me, not for the shop.
- **Saying "not known yet" is a design decision.** It took more work than showing a number.

## Next

1. Watch real attendants use the counter, and fix cut names with shopkeepers.
2. Add customer credit.
3. Add a closing cash check beside the stock count.
