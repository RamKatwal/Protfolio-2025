---
title: Mybills
description: Snap a bill, let the AI read it, split it with your group, and see who owes whom.
product: Mybills, a bill splitter for friends, flatmates and trips in Nepal
role: Product Designer, also built the app
year: 2026
tools: SvelteKit, Convex, Gemini, Vercel, Tailwind, Claude Code
cover: /case-studies/mybills/cover.jpg
preview: https://mybills-one.vercel.app
accent: "#1f7a4d"
---

## At a glance

| | In short |
|---|---|
| **Problem** | Splitting a dinner bill means someone types every line into an app, or the group guesses |
| **What I made** | A live app: scan a bill, split it equally or dish by dish, and see who owes whom |
| **Main idea** | One photo is the input. Nothing is recorded unless the bill's own numbers add up |
| **Status** | Live at [mybills-one.vercel.app](https://mybills-one.vercel.app). Built in December 2026. Not yet tried with real groups |

## The problem

Four friends eat out in Thamel. The bill has six dishes, a 10% service charge, 13% VAT and maybe a discount. Someone pays, takes a photo, and says "I'll send everyone their share."

Usually that never happens. When it does, three things go wrong:

1. **Typing the bill takes longer than the meal.** Most split apps want every amount typed by hand.
2. **Equal is not always fair.** One person had a beer, another had two. People feel that, even over small amounts.
3. **Nobody remembers who paid last time.** After a week of shared bills, the group has no idea who is ahead.

Nepali bills add their own problems. Dates are often in Bikram Sambat (2083/09/07), and amounts can be in Devanagari digits (१,४६९).

## Who I designed for

| Person | What they do | What they need |
|---|---|---|
| **The one who paid** | Takes the photo | One step, then they can put the phone away |
| **Everyone else** | Opens the group | Their share, and proof it is right |
| **A trip or flat group** | Adds bills over days or weeks | One list, and one number: who owes whom |

My working assumption: **people will take a photo, but they will not type.** Every screen that asks for typing loses people.

## One bill, start to finish

![Scan, read, answer, split, balances, settle](/case-studies/mybills/loop.png)

## Decision 1: Private groups, with a name waiting for you

**Problem.** My first version had no accounts at all. Whoever had the group's link could see every bill. That was easy, but these are money records between friends, and a link gets forwarded.

**Choice.** Groups are now private. Everyone signs in with Google, and only members see the bills. To keep joining easy, the person who starts a group can add friends by first name straight away. Those names are seats waiting for someone.

When a friend opens the invite, the app asks **"Which one is you?"** and shows those names. An invite sent to one person opens with their name already chosen. If someone picks the wrong name, **"Not you?"** in the header fixes it.

**Cost.** Signing in is one more step, and Google blocks sign-in inside WhatsApp and Messenger browsers, which is exactly where invite links get opened. The app spots this and says "Open this page in your browser," with a button to copy the link.

![Create a private group, join as your own name, see who has joined](/case-studies/mybills/join.jpg)

Sometimes a friend joins as a new person instead of taking their seat. The owner can merge the two, but first the app shows **every shared bill and how its amounts will change**. Merging cannot be undone, so nothing happens without that preview.

![Fix a wrong pick, and see every change before merging](/case-studies/mybills/not-you.jpg)

## Decision 2: Only record a bill when the money adds up

**Problem.** An AI can read a bill photo, but it can also misread a 7 as a 1 and sound completely sure. A split built on a wrong total is worse than no split, because nobody checks it.

**Choice.** After the AI reads the bill, the app checks the printed sums itself:

> items − discount + service charge + VAT = total

If they match, within Rs 2 for rounding, the bill is recorded. Bills where VAT is already inside the prices also pass, and show as "VAT (included)."

The AI is told never to guess. A value it cannot read is left empty, and an empty total is never recorded.

**Cost.** Some correct bills will fail because one line is smudged. I would rather ask for a second photo than record a wrong number with confidence.

## Decision 3: Read it again, instead of asking people to fix it

**Problem.** My first design had a review sheet: when a bill didn't add up, it listed every line and asked the person to correct the wrong one. It was thorough, and nobody would use it at a dinner table.

**Choice.** When the numbers don't add up, the app reads the photo **once more**, and this time tells the AI what went wrong: "the items came to Rs 1,450 and the total was Rs 1,469. Read every line again, digit by digit." The screen says "Reading it once more…" so the wait has a reason.

If the second read still fails, **nothing from it is kept**. The person can retake the photo, or type the bill in by hand. When a bill does pass, the first thing shown is what was read, so anyone can check it against the paper.

**Cost.** A long, slightly blurry bill may take two tries. I chose a simple, honest rule over a powerful screen nobody opens.

![Checking the sums while it reads, showing what was read, and failing honestly](/case-studies/mybills/read-check.jpg)

## Decision 4: Use the wait

**Problem.** Reading a bill takes a few seconds. After that, every bill still needs three answers: who was there, who paid, and how to split it. Asking them afterwards adds three steps to every bill.

**Choice.** The questions sit under the photo **while it is being read**, already filled in: everyone was there, I paid, split equally. Most of the time the person just waits and taps nothing. If something is different, they change it before the reading has finished.

**Cost.** The reading screen is busier than a plain spinner. But the time was already being spent, and now the bill is finished when the reading is.

## Decision 5: Split equally, or dish by dish

**Problem.** Equal is fast, and often unfair. Splitting by item is fair, and usually means a spreadsheet.

**Choice.** Equal stays the default. For the bills where it matters, **Split by dish** shows each dish as a tile with a picture. Drag a dish onto a person, or tap it and give out portions: one momo plate each for Asha and Bibek, two beers for Chirag. A shared dish is split by portions.

A counter at the top shows what is left to give out. **"Split the rest equally"** finishes whatever nobody claimed, so no one has to place every drink. The last screen says it plainly: **"Adds up to Rs 5,000, same as the bill."**

**Cost.** It is more work than equal, so it stays one tap away instead of being the default.

![Give each dish to whoever had it, split shared dishes by portion, and always add up](/case-studies/mybills/split-by-dish.jpg)

Shares always add up to the exact total, down to the paisa. If Rs 1,000 is split three ways, one person pays Rs 333.34 and two pay Rs 333.33.

## Decision 6: Who paid, and who owes whom

**Problem.** A split tells you each person's share of one bill. It doesn't tell you whether you owe Bikash money after a week of dinners.

**Choice.** Every bill card shows two things: **who paid**, and **your share**. Until someone says who paid, the card asks "Who paid?" If you weren't there, it says "Not in." Opening a bill shows the total and your part side by side, then everyone's share and the items.

The **Balances** tab adds it all up across all your groups. It turns the totals into payments, with the biggest debt paying the biggest credit first, so **fewer people have to pay**. Only the person who added a bill can change it, so numbers don't move under someone's feet.

**Cost.** For now, one person pays each bill. Two people splitting the payment at the counter isn't recorded yet.

![Your share on every card, and every bill explained](/case-studies/mybills/bill-cards.jpg)

## Decision 7: A free limit that keeps your photo

**Problem.** Every read costs money, and anyone can start a group.

**Choice.** Each group gets 10 free reads a day. When the limit is reached, the photo is **not thrown away**. It waits, and is read automatically just after midnight, Nepal time. If the group can't wait, they can type the bill in instead.

**Cost.** A busy group on a trip may wait until morning. But nobody has to remember to come back and take the photo again.

## Made for Nepali bills

- Bills in English or Nepali, with Devanagari digits read as numbers.
- Dates kept exactly as printed, and also converted from Bikram Sambat to the AD date for sorting.
- Service charge and VAT handled in the order they are printed, including bills where VAT is already included.
- All money stored as whole paisa, so no rounding error builds up over a trip.

## Every state, designed

Before connecting the backend, I built a demo page with a switch for every state. That covers an empty group, no bills, reading, failed, limit reached, offline, joining, "Not you?" and merging. Each one had to read well on its own. The empty state offers **"Try a sample bill"** so a new group sees the whole flow before scanning anything.

![No one yet, no bills, offline, and limit reached](/case-studies/mybills/states.jpg)

## What I left out

- **More than one payer per bill.** One person pays for now.
- **Settling in the app.** Balances say who should pay whom. Paying happens outside the app, by eSewa, Khalti or cash.
- **Accounts other than Google.** Most people already have one. The in-app browser problem is the cost.

## What I know, believe and still need to measure

| Know | Believe | Still to measure |
|---|---|---|
| Nothing is recorded unless the sums match | People trust a total more when they know it was checked | How often real bills fail on the first and second read |
| The questions are answered during the read | Most bills need no taps after the photo | Share of bills where someone changes an answer |
| Split by dish always adds up to the bill | People use it for bills with drinks, and equal for the rest | How often split by dish is used, and on what bills |
| Friends can join as a name already added | Joining takes under a minute | How many invited friends finish joining |

## What I learned

- **A thorough screen can be the wrong answer.** The review sheet handled every case, and fit none of the moments people would actually use it.
- **Let the product check itself.** The bill prints its own proof: the total. Checking against it was simpler and more honest than asking people to check.
- **Easy to join and private are not opposites.** The first version picked easy. The second keeps most of the ease by having a name waiting for each friend.
- **Waiting time is design space.** The seconds spent reading became the time to answer the questions.

## Next

1. Try it with real groups on a dinner and a short trip, and count how many bills fail.
2. Let two people share paying one bill.
3. Add a "mark as settled" so balances can return to zero.
