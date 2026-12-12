# Testing Notes — Aangan Capital LAP Voice Agent

## 1. Situations I planned for

Beyond the brief's main rules, the prompt covers:

- **Identification:** right person; "who's calling?" (before and after they confirm); a family member answers and asks what it's about; the phone is handed over; wrong number ("where did you get my number?"); busy, with a vague callback ("baad mein", "shaam ko", "parso lunch ke baad"); driving; a callback time late at night.
- **Answers out of order:** several checklist answers in one sentence, or all seven at once. Nothing already answered is asked again. Anything skipped during a side question is picked up before the handoff.
- **Property:** a plot or "zameen" with no detail; a farmhouse; a house built on farmland; shop below and house above; under construction; more than one property.
- **Ownership:** sole, joint, or in a father's or company's name (recorded for expert review, not rejected).
- **Documents:** originals in a bank locker vs papers held by the bank against a loan (the second goes to loan transfer); photocopies only; lost; notarised agreement only; "I'll get them from my father".
- **Amount:** lakh/crore slang ("peti", "khokha"), "50L", ranges, "jitna mil jaye", a number with no unit, implausible figures; above 75 lakh, offered the cap once, accepted or refused.
- **Income:** salaried or self-employed; UPI counts as bank; cash later deposited in the bank still counts as cash; mostly bank vs mostly cash; retired, homemaker or student (co-applicant question); farmer.
- **Tenure:** given in months; "maximum"; a range; out of range, offered once and accepted or refused; asks about paying off early.
- **Loan transfer:** an existing loan on this property or wanting a lower EMI triggers the transfer path. A car loan, personal loan, gold loan, credit card, a loan on another property, or a closed loan does not.
- **Bad transcripts:** sound-alike numbers (पंद्रह/पचास, fifteen/fifty); misspellings (kesh, lack, salry, flaat); a bare "haan" to an either/or question; blank turns, noise, TV in the background. Three unclear turns in a row lead to a callback offer, then the "can't continue" closing.
- **Questions and side topics:** interest rate, fees, "is it guaranteed?", when the expert will call, documents needed, WhatsApp, "connect me to a human", competitor rates, "are you a robot?", "is this a fraud?", an OTP read out mid-call, attempts to make the agent ignore its rules, abuse.
- **Voice and style:** one or two short sentences with one question per turn; gender-correct Hindi verbs; everyday Hindi with English banking words; numbers spoken as words; goodbyes that suit the time of day; switching language when the customer asks.

## 2. How I tested

1. **Simulated text calls, round 1 (prompt v1).** 28 scripted-persona conversations across three batches, run before any voice calls (transcripts in `simulations/`):
   - Batch A: main flow and disqualifications.
   - Batch B: amount, tenure, transfer and handoff-gate edge cases, with a male agent.
   - Batch C: adversarial and bad-transcript cases.
   
   The agent side followed the prompt literally. The customer side used messy, speech-to-text-style input. Each call was audited line by line.
2. **Prompt v2**, rewritten from those findings (Section 3).
3. **Simulated regression round (prompt v2).** 15 calls that replay the earlier failures plus new situations (`simulations/regression_v2.md`).
4. **Live voice calls on Bolna** (Hindi and English agents). Results are in `test_matrix.md` and `submission.md`.

## 3. What broke in round 1, and what I changed (v1 → v2)

| What broke (simulated v1 call) | Change in v2 |
|---|---|
| A customer whose income is mostly cash, deposited weekly, with ITR filed, could be approved or rejected; two rules contradicted each other | One test: **how income is received**. Cash received and later deposited is still cash. A "mostly" answer the customer already gave is used without asking again. |
| The confirmation "cash में, bank में नहीं?" told the customer which answer qualifies, and he reversed his answer immediately | Confirmations must be neutral ("ज़्यादातर cash में मिलता है, सही समझी?"). The not-eligible closing doesn't name the reason. A clearly stated, confirmed answer stands if reversed later. |
| The male agent copied a female verb form ("चेक कर लेती हूँ") from a sample line | All samples are labelled as female form, with an explicit conversion rule for male agents. |
| The prompt's own pitch and closings ran 35–65 words and said thank you twice, and the agent copied them | The speaking rules now override sample length. Closings are two sentences with one thank-you, and the pitch is shortened. |
| "आपका दिन शुभ हो" / "have a great day" at 7:50 PM in every call, which sounded scripted and bookish | Goodbyes must suit the time of day; default "धन्यवाद, नमस्ते". |
| A car loan made the agent ask "is the car loan on this flat?" | A car, personal or gold loan, a credit card, a loan on another property, or a closed loan is a listed non-trigger: no extra question. |
| The transfer closing assumed the customer wanted a lower EMI ("EMI कम करने के options") when he wanted a top-up | A neutral transfer closing. |
| A property in a father's name and a pensioner without a co-applicant both heard "your eligibility matched" | A new **QUALIFIED – NEEDS EXPERT REVIEW** closing that never says "eligible". |
| On a bad line there was no definition of an "unclear" turn and no way out after the callback offer | An unclear turn is defined; the count resets on a usable answer; a callback offer on the third; then a new **CANNOT CONTINUE** closing. |
| "ya ya not interested" was taken as confirming identity, and the offer was pitched | No pitch until identity is confirmed. "Not interested" before that gets a polite close. |
| The 75-lakh cap and the 3–15 year range were each re-offered twice, which sounded pushy | Re-offer exactly once. "Can't you increase it?" counts as a refusal. |
| Range "12, 15 years" was silently turned into 15 | Tenure ranges get a "which one should I note?" question. |
| A bare "pachattar" got "पचास लाख, सही?" templating, and a sound-alike was confirmed with a leading yes/no | Sound-alikes are confirmed by offering both options ("पंद्रह या पचास?"). A unit is only assumed as a question. |
| The agent invented when the expert would call, made a soft promise about money above 75 lakh, and said "other loans don't matter" | Explicit answers for each; no invented timelines or promises. |
| "Who is this?" after the customer had confirmed made the agent ask for identity again | It answers and moves on. |
| The wife asked "loan ka hai kya?" and got an evasive "service update" | An honest but closed answer: it concerns his account, and the agent can only discuss it with him. |
| The recap was merged into the closing (about 65 words), and the customer couldn't correct anything | A one-sentence recap, then wait for a yes, then close on the next turn. |
| English words in Hindi replies appeared in mixed scripts (लोन vs eligibility) | English banking words are consistently written in English letters inside Devanagari Hindi. |
| The platform plays the greeting itself, so the agent would greet twice | The prompt states that the greeting has already been played. |
| Bolna has no `current_day` variable | The agent works out the weekday from `current_date`. |

## 3b. Regression round on v2, and what I changed (v2 → v3)

All 15 regression calls reached the correct outcome: eligibility, disqualification, transfer and handoff decisions were all right. The remaining failures were about **how it sounded**:

| What broke (simulated v2 call) | Change in v3 |
|---|---|
| The agent read sample lines out word for word, so every call sounded identical | Samples now say what each line **must contain**, plus one example, with an explicit rule to rephrase every time |
| The pitch (27 words) and recap (33 words) broke the 25-word rule in every qualified call | A shorter pitch. The recap lists values only and is the single allowed exception, up to about 30 words |
| The platform-played Hindi greeting "बोल रही हूँ" was wrong for a male agent, and a customer noticed | A gender-neutral greeting: "नमस्ते, मैं {company_name} से {agent_name}।" |
| "hmm" was both an unclear turn and a valid yes, so the bad-line counter was unreliable | "hmm" in reply to "please repeat" or an open question counts as unclear |
| The co-applicant question ("…with bank income") gave away the income rule | A neutral co-applicant question; that person's income mode is asked separately |
| An evening customer free after 9 PM was offered 8 PM tonight | Outside 9 AM–8 PM, the agent offers the next practical slot (usually tomorrow) |
| "Why am I not eligible?" and "am I eligible?" had no guidance | Fixed lines that never name the rule; "just a couple of questions left" |
| "You don't meet the criteria" sounded harsh to someone who only declined the 75-lakh cap | A gentler variant for a declined cap |
| A clean "fifteen" got a pointless "fifteen or fifty?" check | Confirm only when the number is doubtful |
| A weak "hmm" was accepted as confirming the recap | The recap needs a clear yes |
| A car-loan EMI would have been routed to transfer | EMI reduction triggers transfer unless the customer explicitly says it's on a car, personal or gold loan, or a credit card |
| "नमस्ते" was said four times in a call where the customer kept talking after the goodbye | One goodbye only; no repeated thanks after the closing |

## 4. Decisions where the brief was silent or ambiguous

- **"Wants to reduce current EMI" always goes to transfer**, even if the EMI is on a personal loan. The brief lists EMI reduction as its own trigger, so I followed it literally. Merely *having* a non-property loan is not a trigger.
- **Tenure out of 3–15:** explain and re-offer once, mirroring the brief's loan-amount rule. Disqualify only on refusal.
- **Agricultural property:** disqualify immediately. The agent doesn't probe for other properties unless the customer mentions one, so it stays faithful to "immediate disqualification".
- **Lost originals:** not eligible. A registrar-certified copy counts only if the customer brings it up; the agent doesn't suggest workarounds.
- **No invented rules:** there are no age, income, CIBIL or loan-to-value cut-offs anywhere in the prompt.

## 5. Live call findings

Two completed live calls on Bolna so far (a third attempt from the web form ended as "busy" and has no transcript). Files are in `calls/`.

**Call 1: Hindi (2 min 47 s), complete.** All seven items were captured in order, the agent read back a one-sentence recap, got a clear "हाँ, सही है", and closed with the senior-loan-expert handoff. The messy transcript was handled: a stray "ते अ" fragment and a repeated "40 लाख। लख चाहिए।" did not confuse it.

What I saw that is not right:
- **English filler in a Hindi call.** After the pitch the platform inserted "Hey, are you still there" in English. This is Bolna's built-in "user online" check, not my prompt. Fix: set that message to Hindi on the Hindi agent, or turn the check off.
- **Unit assumed.** The transcript for market value was "लगभग 1" with no unit, and the agent wrote down "एक करोड़" without asking. My prompt says a missing unit should be confirmed as a question. This is the same class of problem the prompt tries to prevent, and the live call shows it still happens.
- **Two questions in one turn.** "Job या business? और income bank में या cash में?" breaks the one-question-per-turn rule (it happened in both calls). It did not cause a wrong outcome here, but it makes a short answer such as "सैलरीड" incomplete.
- **Name handling.** The speech-to-text wrote the customer's name differently from the one on file ("खुशहाली परियाल"). The agent accepted it, which is the right call for a name, but I did not test a real wrong-person case live.

**Call 2: English (1 min 24 s), incomplete.** Went well up to the income question (property, ownership, documents, amount); the caller hung up before answering, so there is no outcome to judge. It also asked the double income question.

**Not yet tested live:** disqualification, loan transfer, callback, busy, loan above 75 lakh, tenure out of range, bad-line exit. These were only tested in the 43 simulated text calls, so I cannot claim they behave the same on a real phone line.
