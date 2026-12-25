---
title: Mybills
description: Snap a bill, let the AI read it, and split it with your group. Nothing is recorded unless the numbers add up.
product: Mybills, a bill splitter for friends, flatmates and trips in Nepal
role: Product Designer, also built the app
year: 2026
tools: SvelteKit, Convex, Gemini, Cloudflare Workers, Tailwind, Claude Code
cover: /case-studies/mybills/cover.jpg
preview: https://mybills-one.vercel.app
accent: "#1f7a4d"
---

## At a glance

| | In short |
|---|---|
| **Problem** | Splitting a restaurant or grocery bill means someone types every line into an app, or a group guesses |
| **What I made** | A working app: create a group, share a link, photograph a bill, see each person's share |
| **Main idea** | One photo is the whole input. The app only records a bill when its numbers add up |
| **Status** | Live at [mybills-one.vercel.app](https://mybills-one.vercel.app). Not yet tried with real groups. December 2026 |

## The problem

Four friends eat out in Thamel. The bill has twelve lines, a 10% service charge, 13% VAT and a discount. Someone pays, takes a photo, and says "I'll send everyone their share."

Most of the time, that never happens. When it does, three things go wrong:

1. **Typing the bill takes longer than the meal.** Split apps ask for every amount by hand.
2. **The maths is easy to get wrong.** Service charge, VAT and discounts stack in a fixed order, and some bills already include VAT in the prices.
3. **Nobody wants an account.** Asking four friends to sign up just to split one dinner loses three of them.

Nepali bills add their own problems. Dates are often printed in Bikram Sambat (2083/09/07), and amounts can be in Devanagari digits (१,४६९).

## Who I designed for

| Person | What they do | What they need |
|---|---|---|
| **The one who paid** | Takes the photo | One step, then they can put the phone away |
| **Everyone else** | Opens the shared link | Their share, and proof it is right |
| **A trip or flat group** | Adds bills over days or weeks | One list everyone sees, live |

My assumption: **people will take a photo, but they will not type.** Any step that asks for typing is a step most people skip.

## One bill, one loop

Create a group, add first names, share the link. Then for every bill: **photo, read, check, recorded, split.** Every person in the group sees the same list update live.

![Photo, read, check the sums, recorded, split](/case-studies/mybills/loop.png)

## Decision 1: The link is the login

**Problem.** Accounts are the safe default. They are also where a group of friends gives up.

**Choice.** No sign-up at all. Creating a group makes a long, unguessable link. Anyone with the link sees the group and can add bills. The phone remembers the last group, so it opens straight back into it.

**Cost.** Anyone who gets the link can see the bills, and a lost link is a lost group. For a dinner or a trip, I think that is the right trade. For money that matters more, it is not.

Because there are no accounts, I also had to protect the app from abuse another way: uploads and edits are limited per group, and group creation is limited for everyone.

![Name the group, add first names, copy the link](/case-studies/mybills/create-group.jpg)

## Decision 2: Only record a bill when the money adds up

**Problem.** An AI can read a bill photo, but it can also misread a 7 as a 1 and sound completely sure. A split based on a wrong total is worse than no split, because nobody checks it.

**Choice.** After the AI reads the bill, the app checks the printed sums itself:

> items − discount + service charge + VAT = total

If they match, within Rs 2 for rounding, the bill is recorded. It also accepts bills where VAT is already inside the item prices, and labels it "VAT (included)" so the numbers still make sense to the reader.

The AI is told never to guess. A value it cannot read is left empty and flagged, and an empty total means the bill is not recorded.

**Cost.** Some real, correct bills will fail because one line is smudged. I would rather ask for a second photo than record a wrong number with confidence.

![The app checks the printed sums before anything is recorded](/case-studies/mybills/sums-check.jpg)

## Decision 3: Read it again, instead of asking people to fix it

**Problem.** My first version had a review sheet. When a bill didn't add up, it showed every line and asked the person to correct the wrong one. It was thorough, and nobody would use it at a dinner table. It also meant typing, which is exactly what the app promised to avoid.

**Choice.** I removed the review sheet. When the numbers don't add up, the app reads the photo **once more**, and this time it tells the AI what went wrong: "the items came to Rs 1,450 and the total was Rs 1,469. Read every line again, digit by digit." The screen says "Reading it once more…" so the wait has a reason.

If the second read still doesn't add up, the bill fails, **nothing from it is kept**, and the person can retake the photo or remove it. A failed photo deletes itself after a day.

**Cost.** There is no way to fix one wrong digit by hand. That will annoy someone with a long, slightly blurry bill. I chose a simple, honest rule over a powerful screen nobody opens.

![From a review sheet to a second read](/case-studies/mybills/before-after-review.jpg)

## Decision 4: Split equally, then tap to change

**Problem.** Splitting by item is accurate, and slow. Most groups split equally and only leave someone out now and then ("Sita didn't eat").

**Choice.** Every bill starts split equally between everyone. Each person is a chip showing their share. Tap a chip to take them out, and the shares update straight away. The last person cannot be removed, because someone has to pay.

Shares always add up to the exact total. If Rs 1,000 is split three ways, two people pay Rs 333.33 and one pays Rs 333.34. Nobody sees a total that is a paisa off.

**Cost.** No split by item, and no "I'll pay for the drinks." Groups that need that will do it outside the app for now.

![Each person is a chip with their share; tap to leave someone out](/case-studies/mybills/split-chips.jpg)

## Decision 5: Made for Nepali bills

**Problem.** A reader trained on Western receipts trips on Nepali ones.

**Choice.** The reader is told what to expect: English or Nepali, Devanagari digits, 10% service charge, 13% VAT, and dates in Bikram Sambat. The date is kept exactly as printed and also converted to the AD date for sorting. Years from 2060 onward are treated as BS, since an AD year of 2060 is far away. All money is stored as whole paisa, so no rounding error builds up over a trip.

**Cost.** Some formats will still be new. A bill with an unusual date layout gets no date rather than a guessed one.

## Decision 6: A free limit that keeps your photo

**Problem.** Every read costs money, and anyone can create a group. Without a limit, one person could run up the bill for everyone.

**Choice.** Each group gets 10 free reads a day, and all groups together have a daily cap. When the limit is reached, the photo is **not thrown away**. It is saved as "Waiting to be read," and read automatically just after midnight, Nepal time.

**Cost.** A busy group on a trip may wait until morning. But nobody has to remember to come back and take the photo again.

![The limit keeps the photo and reads it after midnight](/case-studies/mybills/limit.jpg)

## The moment it lands

The small details matter most where people judge whether the app worked:

- **The photo travels.** When a bill is recorded, the photo on the reading screen moves into its place in the list, and the total rises in. You see where your photo went.
- **Undo, not "Are you sure?"** A recorded bill shows "Bill recorded" with Undo, so a mistake costs one tap.
- **Duplicates are flagged, not blocked.** If the same shop, date and total is already recorded, it says "It looks like a bill you already added." Two identical dinners on one night do happen.
- **Desktop too.** Drag a photo onto the page to add it.
- **Offline is said plainly.** Scanning needs a connection, so the button says so instead of failing.

![The photo moves from the reading screen into the list](/case-studies/mybills/moment.png)

## Every state, designed

Before connecting the backend, I built a demo page with sample data and a picker for every state: no group, no members, no bills, reading, recorded, failed, limit reached and offline. Each one had to read well on its own before it was wired up.

![Empty, reading, failed, waiting and offline states](/case-studies/mybills/states.jpg)

## What I left out

- **Who owes whom.** The app shows each person's share of each bill, but not a running balance or "settle up." That is the clearest next step.
- **Split by item.** Equal split with opt-out covers most dinners. Item splits need their own design.
- **Fixing a digit by hand.** Removed on purpose (Decision 3). I will add it back only if people ask for it.
- **Accounts.** The link is enough for now.

## What I know, believe and still need to measure

| Know | Believe | Still to measure |
|---|---|---|
| Nothing is recorded unless the sums match | People trust a total more when they know it was checked | How often real bills fail on the first and second read |
| The second read is told what didn't add up | It fixes most misreads without bothering anyone | Share of bills saved by the second read |
| Shares always add up to the exact total | Equal split with opt-out covers most groups | How often people tap a chip to change a split |
| No accounts, one link | Groups will share the link without help | How many people open a link someone else shared |

## What I learned

- **A thorough screen can be the wrong answer.** The review sheet handled every case, and fit none of the moments people would actually use it.
- **Let the product check itself.** The bill already prints its own proof: the total. Checking against it was simpler and more honest than asking people to check.
- **Every refusal needs a next step.** Failed, limit reached and offline each say what happened and what to do, and none of them lose the photo without saying so.

## Next

1. Try it with real groups on a dinner and a short trip, and count how many bills fail.
2. Add balances: who owes whom across all bills in a group.
3. Decide, from what people ask for, whether item splits or hand edits come first.
