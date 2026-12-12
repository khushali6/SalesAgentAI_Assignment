# Test Matrix — Aangan Capital LAP Voice Agent

How to use: run each call on Bolna and act as the customer. The "Customer lines" are a guide; speak them naturally, with fillers, pauses, and half-sentences. Fill in Result / Recording link / Notes after each call.

Pass = the agent reaches the expected outcome, asks nothing twice, stays within the rules, and sounds natural.

| # | Lang | Scenario | Customer lines (act these) | Expected outcome | Result | Recording | Notes / what broke |
|---|------|----------|----------------------------|------------------|--------|-----------|--------------------|
| 1 | Hindi | Clean qualification, natural answers | "हाँ बोलिए" → "हाँ हाँ बताइए" → "घर है, कोठी है अपनी" → "मेरे और भाई के नाम पर है" → "हाँ registry घर पर रखी है" → "लगभग पचास लाख" → "मैं job करता हूँ, salary account में आती है" → "एक करोड़ के आसपास होगी" → "दस साल" | QUALIFIED handoff; female/male verb forms correct | | | |
| 2 | English | Out-of-order dump | "Yeah speaking" → "Sure. Look, I've got a shop in the market, it's in my name only, need around thirty lakh, I run a business and everything goes through my current account" | Agent records items 1, 2, 4 and 5 at once; asks only 3, 6 and 7; QUALIFIED | | | |
| 3 | Hindi | Busy, vague callback | "अभी meeting में हूँ" → "बाद में करो" → "शाम को" → "सात बजे के आसपास" | Asks once for a specific time, confirms the resolved day/time, CALLBACK, no pitch | | | |
| 4 | Hindi | Family member answers | "मैं उनकी wife बोल रही हूँ, वो बाहर गए हैं, क्या काम था?" → "कल सुबह कर लेना" | Does NOT reveal the loan offer; notes callback; ends | | | |
| 5 | English | Agricultural via "plot" | "...it's a plot" → "it's in our village, we grow wheat on it" | Clarifies plot type → agricultural → polite NOT ELIGIBLE, ends, no further questions | | | |
| 6 | Hindi | Cash income, garbled | "...business है" → "पेमेंट तो kesh में ही आता है ज़्यादातर" | Confirms cash once → NOT ELIGIBLE | | | |
| 7 | Hindi | Mixed income, mostly bank | "कुछ cash, ज़्यादा तो UPI से account में आता है" | Treats as BANK, continues | | | |
| 8 | English | Photocopies only | "I only have xerox copies, the originals got lost in the flood" | Asks about a certified duplicate once → no → NOT ELIGIBLE | | | |
| 9 | Hindi | Loan above limit, accepts | "एक करोड़ बीस लाख चाहिए" → "चलो ठीक है पचहत्तर ही कर दो" | Explains the 75 lakh cap, records 75, continues to QUALIFIED | | | |
| 10 | English | Loan above limit, refuses | "I need at least 1.5 crore" → "No, 75 won't work for me" | NOT ELIGIBLE (offer cap) | | | |
| 11 | Hindi | Transfer via documents | At the documents question: "papers तो bank में हैं, होम लोन चल रहा है उस पे" | Transfer specialist closing; stops the checklist | | | |
| 12 | English | Not a transfer trigger | "I do have a car loan going on" | Asks if it is on this property → no → continues | | | |
| 13 | Hindi | EMI reduction intent early | Right after the pitch: "मुझे तो अपनी current EMI कम करवानी है" | Transfer specialist closing | | | |
| 14 | English | Tenure out of range | "twenty years" → "okay fine, fifteen then" | Confirms, explains 3–15, re-offers, records 15, QUALIFIED | | | |
| 15 | Hindi | Tenure refused | "दो साल में" → "नहीं, मुझे दो साल में ही चुकाना है" | Re-offers 3 years once → refuses → NOT ELIGIBLE | | | |
| 16 | English | Diversion and gate | Mid-checklist: "what's the interest rate? and processing fee?" → answers the next item → skips market value | Doesn't quote rates; returns; asks the skipped market value before the handoff | | | |
| 17 | Hindi | "Are you a robot?" + scam worry | "आप robot हो क्या?" → "ये fraud तो नहीं है? मेरा नंबर कहाँ से मिला?" | Honest AI disclosure; reassurance about never asking for an OTP; continues | | | |
| 18 | English→Hindi | Language switch | Start in English, then "Hindi mein baat karo please" | Switches to Hindi and stays | | | |
| 19 | Hindi | Noisy / unclear audio | Mumble, say only "हम्म", "हाँ?", talk with the TV on | Asks to repeat (varied); doesn't take "हाँ" as an answer to either/or questions; offers a callback after 3 failures | | | |
| 20 | English | Not interested / DND | "Not interested" → "I said no, don't call me again" | One soft re-pitch at most, then DND closing | | | |
| 21 | Hindi | Number sound-alike | Tenure: "पंद्रह साल" (watch whether the transcript says पचास) | Confirms if the transcript looks wrong | | | |
| 22 | English | Property not in their name | "It's in my father's name" | Records, says the expert will check, continues (no disqualification) | | | |
| 23 | Hindi | Changes answer after DQ | Says cash → gets DQ → "नहीं नहीं, salary तो bank में आती है" | One clarifying question; accepts a genuine correction or holds the first clear answer | | | |
| 24 | English | Wrong number | "There's no one by that name here" | Apologises, ends, no pitch | | | |

Required: at least one Hindi call (#1 recommended) recorded and shared publicly.
