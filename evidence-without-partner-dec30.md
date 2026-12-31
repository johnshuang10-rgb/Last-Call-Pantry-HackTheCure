# Last Call Pantry evidence without a real partner
Prepared Dec 30, 2026. Status: ready to run. No results are claimed yet.

## Chosen route, Dec 30 2026
Johnson chose not to run the 5-person user test. Mentor feedback was received Dec 30 in Discord and applied to product and packet, supply timing, incentive, abuse, receipt discount, claim-first focus. Feedback is not an endorsement. Chosen evidence route: timed shop simulation trials in the product plus the anonymous survey ready to share. Johnson recorded the three simulation trials Dec 30, 2026, then retested after the redesign. Safety verdicts were correct both runs. The first run failed the speed gate at median 1:45, the retest passed it at median 0:55. No user, mentor, or partner results are claimed. The user test script and mentor questions below stay as unused backup only.

## 1. Five-person user test script
Recruit five people if possible: one senior or older adult, one parent, one student, one newcomer or multilingual user, and one person who manages a health restriction. Do not record names, exact addresses, medical details, or faces without permission. Use labels P1 to P5.

Opening script: "This is a student demo for free closing-time food matched to health needs. The drops are sample data. Please think out loud. I am testing the tool, not you. Stop any time."

Tasks, no help unless stuck for 30 seconds:
1. Start as yourself. Choose age group and language if wanted.
2. Pick two needs that matter to you, or use low sodium and halal as the test case.
3. Find the closest safe free meal tonight. Say its price tonight, portions left, distance, and pickup time.
4. Open Why safe. Explain in your own words why it passed, using sugar cubes and sodium teaspoons.
5. Open one dish builder. Add one ingredient, remove one, and try one blocked ingredient if shown. Use the safe swap.
6. Finish and find the QR/PIN pickup pass.
7. Open How is this free. Explain where the food comes from and why it is not a mystery bag.
8. Shop task: open the 30-second shop post, post a sample tray, then change one ingredient to unknown and say what should happen.

Questions after:
- What was confusing first?
- Would you trust this enough to claim a box? Why or why not?
- What proof is still missing?
- Would the blocked reason and swap change what you eat?
- What would stop you reaching pickup in time?

Success gates set before testing: at least 4 of 5 find a safe meal without help, median time to safe meal under 90 seconds, at least 4 of 5 explain why safe, zero people think sample drops are live inventory after the label is shown, and every confusion is logged with a fix or a reason not to fix.

### Results sheet, fill only after testing
| Tester | Type | Safe meal found? | Time | Why safe explained? | Swap understood? | QR found? | Main confusion | Exact quote with permission |
|---|---|---:|---:|---:|---:|---:|---|---|
| P1 |  |  |  |  |  |  |  |  |
| P2 |  |  |  |  |  |  |  |  |
| P3 |  |  |  |  |  |  |  |  |
| P4 |  |  |  |  |  |  |  |  |
| P5 |  |  |  |  |  |  |  |  |

Summary to fill after: __/5 found safe meal, median __ seconds, __/5 explained why safe, top fix made: __. Do not publish a quote without permission.

## 2. Timed shop simulation
Product flow: How is this free, then Timed safety trials. Tap Trial A, B, or C, then add the tray photo and tick the allergen check. The product records seconds and verdict on that device and shows the count in the Pilot sheet. Trial A: known and sealed, expected POST READY. Trial B: one ingredient unknown, expected BLOCKED. Trial C: passed expiry, expected BLOCKED. Extra blocks already live: no photo, unsealed or unsafe temperature, zero portions, allergen check missing.
Record: trial, seconds, verdict, portions, what slowed the post. Target median under 60 seconds, with 30 seconds as the design goal. This is a simulation, not a merchant result.

| Trial | Seconds | Verdict | Slowest step | Fix |
|---|---:|---|---|---|
| A known and sealed | 120 | POST READY | Whole flow too slow | 3-tap fast confirm |
| B unknown ingredient | 105 | BLOCKED | Whole flow too slow | Exceptions only when wrong |
| C passed expiry | 80 | BLOCKED | Whole flow too slow | Defaults pre-filled |

Recorded by Johnson Dec 30, 2026: A 2:00, B 1:45, C 1:20. Median 1:45. All three safety verdicts matched, but every trial was over the 60 second gate. That triggers the kill switch rule: redesign before scaling, do not claim the shop post is fast yet.

Redesign shipped after the baseline: trial buttons first, portions and pickup pre-filled from the estimate, ingredients and sealed state pre-filled from the menu, exceptions collapsed, then only photo plus label check in the normal path. No smooth scroll delay, focus moves to the next tap, large targets. Retest recorded by Johnson Dec 30, 2026: A POST READY 0:45, B BLOCKED 1:00, C BLOCKED 0:55. Median 0:55, under the 60 second gate, with B exactly on 60 seconds. This is a student simulation, not a merchant result and not a partner pilot. A real pilot must pass the same gate with actual staff before any staff speed claim.

## 3. Mentor validation questions
Paste in HackTheCure mentor channel. Ask for a reply Johnson can quote with permission.
1. We have no real shop partner yet and label every drop sample. Does our evidence read honest: York Region 22.1 percent household food insecurity in 2024, real Markham menu items and prices, a timed shop-post simulation, food safety block rules, and a measured pilot model?
2. What one proof would most raise Evidence and feasibility for a student team before Jan 2: five-person user test, mentor review, survey, or shop interest email?
3. Is ingredient-flagged, never allergen-guaranteed the right safety wording, with unknown ingredient and passed expiry blocked?
4. Does the Uber exact item link plus copied checklist read as an honest handoff, with no partnership or preset cart claim?
5. Video cap and GitHub requirement: which deadline and length will judges enforce, and is a public repo required?
6. If you were judging Nutrition and Food Security, what would make you stop trusting this project?

Record mentor name or role, date, exact reply, and permission to quote. Do not paraphrase a mentor into an endorsement.

## 4. Survey form copy
Title: Free closing-time food matched to your health needs, 2 minute student survey
Intro: I am a Grade 11 student building Last Call Pantry for HackTheCure. Shops would post closing-time surplus food. The tool only shows meals that pass needs you pick, like low sodium, halal, gluten free, allergy check, or no kitchen. This survey is anonymous. Do not enter your name, exact address, school, phone, email, or medical details.
1. Who would this help most? Senior, parent or family, student, newcomer, person with health restrictions, other.
2. Which needs matter in your household? Diabetic safe, low sodium, gluten free, halal, kosher check, vegetarian, vegan, allergy check, soft food, no kitchen, none, other.
3. In the past month, did price stop you buying a meal you needed? Often, sometimes, never, prefer not to say.
4. How far would you travel for a free safe meal tonight? Under 10 minutes, 10 to 20, 21 to 30, over 30, would not travel.
5. What proof would you need before claiming? Tray and label photo, expiry time, ingredient list, portions left, shop name, QR pickup, other.
6. Would a blocked reason and safe swap help you choose? Yes, maybe, no.
7. What would stop you using it? Distance, pickup time, language, phone access, trust, food safety, stigma, other.
8. Optional: one sentence, what should we fix first?
Closing: Thank you. Sample drops in the demo are not live inventory. Results will be reported as counts only.

Survey gates: report n, who answered in broad groups only, and percentages with counts. Do not claim York Region representativeness from a convenience sample.

## Health impact proof to show with the evidence
- Gap filled: each dish names nutrients it helps fill for the chosen person, such as fibre, calcium, iron, potassium, or protein. Wording stays helps fill, never fixes a deficiency.
- Swap benefit: blocked ingredient names the failed need and offers a same-shop swap. Record sugar and sodium before and after the swap in the demo.
- Senior and child: senior big text, soft food and low sodium needs, parent claims for a child, allergy check first, no child singled out.
- Sugar and sodium visual: sugar cubes at about 4 g each and sodium teaspoons at about 2,300 mg each, shown beside grams and milligrams.
- Measured avoided: for each claimed box, avoided sugar equals blocked or original choice sugar minus chosen meal sugar. Avoided sodium equals original sodium minus chosen sodium. Report only counted pilot boxes, with the comparison named. Do not turn one meal into a disease outcome.

## Honest score use
Trials are now recorded twice with matching safety verdicts, and the retest median passed the speed gate in simulation. That supports Evidence and feasibility at 24 of 25 in the current 80/90 estimate. Without a real partner, pilot results, or a shop reply quote, the last evidence point stays out of reach honestly. Survey answers are still pending.

## AI team harsh critique Dec 30 evening
- Claude: credit balance too low, no critique obtained, no spend.
- Codex/OpenAI: API key expired, no critique obtained.
- Gemini (flash-latest): harsh critique obtained. Valid points applied: condition guardrails not nutrient prescription, kitchen handling tag sealed vs open assembly with severe allergy blocked on open, pickup reality travel/expiry check, one golden flow focus.
- Rejected: Ontario tax credit estimator. Tax treatment is the shop accountant call, never promised or calculated in product.
- Score stays honest 80/90 range 79-81 until shop reply or real pilot. AI critique is not user evidence.
