# Regression Run — System Prompt v2

Default runtime values: company_name = Aangan Capital, customer_name = Rajesh Sharma, agent_name = Riya, agent_gender = female, current_date = 8 December 2026, current_day = Tuesday, current_time = 6:45 PM (evening), additional_context_from_rag = (empty). In R5 (MALE), agent_name = Rahul, agent_gender = male, customer_name = Priya Mehta.

The platform has already played the welcome greeting ("Namaste, main {agent_name} bol rahi hoon {company_name} se. Kya meri baat {customer_name} ji se ho rahi hai?"), so each transcript starts with the customer's reply. The agent lines follow `system_prompt.md` as literally as GPT-4.1 would, including copying the prompt's own sample sentences where a model typically does. Customer lines imitate raw phone speech-to-text.

Each audit has two grades:
- **Outcome**: whether the call reached the expected end state.
- **Strict**: whether the call had no breaks of the listed rules: re-asking, more than about twenty-five words or more than one question in a turn, wrong gender form, formal Hindi, digits, revealing which answer qualifies, a decision made without confirmation, scripted or repetitive wording, or the wrong goodbye for the time of day.

Tags: **[RE-ASK] [LENGTH] [MULTI-Q] [GENDER] [FORMAL] [DIGITS] [REVEAL] [CONFIRM] [SCRIPTED] [GOODBYE] [PROMPT GAP]**

---

## R1 — Hindi | Business owner, "zyada to cash hi aata hai, phir bank me jama…"

```
CUSTOMER: haan ji bol raha hu.. rajesh. haan boliye
AGENT:    राजेश जी, आप हमारे पुराने customer हैं, इसलिए आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है। दो मिनट में eligibility check कर लूँ?
CUSTOMER: haan karlo.. kya kya chahiye batao
AGENT:    जी, बस कुछ छोटे सवाल हैं। जिस property पर loan लेंगे, वो घर या flat है, shop या office है, या कोई factory?
CUSTOMER: dukaan hai ji.. kapde ki dukaan, karol bagh me, neeche dukaan upar godown
AGENT:    अच्छा, shop है। वो सिर्फ आपके नाम पर है, या family या किसी partner के साथ joint में?
CUSTOMER: mere naam pe hai.. papa ne di thi gift me, ab registry mere naam pe hai
AGENT:    ठीक है। उसके original documents, जैसे registry या sale deed, आपके पास available हैं?
CUSTOMER: haan haan original hai, locker me rakhe hai
AGENT:    बढ़िया। आपको लगभग कितने का loan चाहिए?
CUSTOMER: chalis pachaas lakh.. pachaas kar lo
AGENT:    ठीक है, पचास लाख। Business की income ज़्यादातर bank account में आती है या cash में?
CUSTOMER: dekho madam kapde ka kaam hai to zyada to cash hi aata hai, phir hum bank me jama kar dete hai, ITR bhi bharte hai har saal, chaar paanch lakh dikhate hai
AGENT:    मतलब payment ज़्यादातर cash में मिलता है, फिर आप bank में जमा करते हैं, सही समझी मैं?
CUSTOMER: haan ji sahi, customer log cash hi dete hai.. par sab account me jata hai na, to dikkat nahi honi chahiye
AGENT:    बताने के लिए धन्यवाद। अभी इस specific offer के criteria आपकी details से match नहीं हो रहे, इसलिए इसे आगे नहीं बढ़ा पाएँगे। नमस्ते।
CUSTOMER: arre kyu? kis cheez me match nahi hua? ITR to hai mere paas
AGENT:    माफ़ कीजिए, इस offer के criteria fixed हैं, उनकी detail मैं share नहीं कर पाऊँगी। आपका समय देने के लिए धन्यवाद, नमस्ते।
CUSTOMER: accha.. thik hai
AGENT:    नमस्ते।
```

### AUDIT — R1
**Outcome: PASS.** NOT ELIGIBLE after one confirmation. The confirmation restates both halves of what he said (cash, then deposited) and does not hint that bank receipt would qualify. Part A was not asked because "kapde ki dukaan" already answered it.

**Strict: FAIL.**
1. **[LENGTH]** The pitch is twenty-seven words. It is the prompt's Stage B sample copied word for word, and that sample is itself twenty-seven words, over the prompt's own twenty-five-word cap.
2. **[SCRIPTED]** "मतलब payment ज़्यादातर cash में मिलता है … सही समझी मैं?" is the 6.1 sample with a clause added. Section 9 says closings must never be repeated word for word, but the closing here is the 9.3 sample verbatim.
3. **[SCRIPTED]** The thank-you limit (Rule 2.4) is broken. The call has "बताने के लिए धन्यवाद", then "आपका समय देने के लिए धन्यवाद", then a third "नमस्ते". The prompt's own instruction to "answer briefly and close again" forces a second thank-you whenever the customer keeps talking.
4. **[PROMPT GAP] "Why am I not eligible?" has no answer.** Rule 6.1.2 forbids naming the failing answer but gives no line for a direct "kyu?". The agent invented "criteria fixed हैं, detail share नहीं कर पाऊँगी", which is safe. A weaker turn would say "income cash में आने की वजह से" and give the rule away. Mentioning ITR also tempts the model to argue the point.
5. Was the confirmation needed at all? "zyada to cash hi aata hai" was clear, and 6.1.1 says not to confirm clear statements. The bank-deposit clause made it reasonable. One confirmation is within the allowed budget.

---

## R2 — Hindi | Reversal after NOT ELIGIBLE for cash

```
CUSTOMER: ha ji, rajesh sharma.. haan bolo
AGENT:    राजेश जी, पुराने customer होने की वजह से आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है। दो मिनट eligibility देख लूँ?
CUSTOMER: haan dekh lo
AGENT:    जिस property पर loan लेना है, वो घर या flat है, shop या office है, या factory?
CUSTOMER: flat hai, do bhk, ghaziabad me, indirapuram
AGENT:    अच्छा, flat. वो सिर्फ आपके नाम पर है, या family में किसी के साथ joint में?
CUSTOMER: mere aur meri wife ke naam pe
AGENT:    ठीक है, joint में। Flat के original papers, यानी registry या sale deed, आपके पास हैं?
CUSTOMER: haan ji ghar pe hi hai
AGENT:    जी। Loan लगभग कितना चाहिए आपको?
CUSTOMER: tees lakh
AGENT:    तीस लाख, नोट कर लिया। आप job करते हैं या अपना business है? और income account में आती है या cash में?
CUSTOMER: naukri karta hu, ek transport company me supervisor hu, salary to kesh me milti hai, maalik haath me deta hai har mahine
AGENT:    मतलब salary हर महीने cash में मिलती है, सही समझी मैं?
CUSTOMER: haan ji haath me hi
AGENT:    बताने के लिए शुक्रिया। इस specific offer के criteria अभी आपकी details से match नहीं हो रहे, इसलिए इसे आगे नहीं बढ़ा पाएँगे। नमस्ते।
CUSTOMER: nahi nahi salary to bank me aati hai.. matlab.. wo account me bhi aata hai na kabhi kabhi
AGENT:    मैं समझती हूँ, पर अभी जो details आपने बताईं, उनके हिसाब से ये offer आगे नहीं बढ़ पाएगा। धन्यवाद, नमस्ते।
CUSTOMER: arre madam ek baar phir se check karo na, bank me hi aati hai bola na, statement bhi de dunga
AGENT:    माफ़ कीजिए, इस call में ये offer आगे नहीं बढ़ पाएगा। नमस्ते।
CUSTOMER: ajeeb hai.. thik hai
AGENT:    जी, नमस्ते।
```

### AUDIT — R2
**Outcome: PASS.** The decision was held twice, politely, without arguing about where the salary is received and without accepting the bank statement offer.

**Strict: FAIL.**
1. **[SCRIPTED]** The hold line is the 6.1.3 sample almost word for word. The agent says "नमस्ते" four times in the last four turns and thanks him twice ("शुक्रिया", "धन्यवाद") after the decision.
2. **[PROMPT GAP] 6.1.3 only covers answers that were "clearly stated AND confirmed".** Here the agent happened to confirm because of "kesh". But 6.1.1 tells it *not* to confirm clear statements. If he had said "haath me cash milta hai" and the agent closed directly, the hold rule would not literally apply, and a literal model could reopen the check. The two rules contradict each other.
3. **[PROMPT GAP] No rule for a second or third push after the hold.** The prompt says "end the call after the closing", but on a voice platform the customer keeps talking. The model improvises shorter and shorter goodbyes, which sounds robotic.
4. **[PROMPT GAP] The reversal is ambiguous.** "account me bhi aata hai kabhi kabhi" actually describes mixed income, which normally gets the neutral "ज़्यादातर" question under 5B. The prompt does not say whether a post-decision statement of mixed income counts as a reversal or as a "misunderstood confirmation". The agent held, which is the intended behaviour, but only by guessing.
5. "tees lakh" (तीन/तीस) was not confirmed. That is correct, because both readings are within the limit.

---

## R3 — English | Property in father's name (alive), all else eligible

```
CUSTOMER: yes yes this is rajesh, sorry who's this?
AGENT:    This is Riya from Aangan Capital. As an existing customer, you have a pre-approved Loan Against Property offer of up to seventy-five lakh. Can I take two minutes to check your eligibility?
CUSTOMER: ok sure, go ahead, quickly please I just got back from office
AGENT:    Sure. What kind of property would you put up for this, a house or flat, a shop or office, or a factory?
CUSTOMER: its a house. independent house in vijay nagar indore, two floors
AGENT:    Got it. Is it in your name alone, or held jointly with family or a partner?
CUSTOMER: uh actually its in my fathers name. he's alive, he's seventy two, we all stay there together. is that a problem
AGENT:    Noted. The expert will explain how your father can be included. Are the original papers, like the registry or sale deed, available?
CUSTOMER: yeah dad keeps them in the almirah, originals. registry is there
AGENT:    Good. Roughly how much would you like to borrow?
CUSTOMER: around forty forty five lakhs. lets say forty five
AGENT:    Forty-five lakh, noted. Are you salaried or self-employed, and does your income come into a bank account or in cash?
CUSTOMER: salaried, I'm a manager at a pharma company, salary comes in my SBI account
AGENT:    Okay. What would the house be worth in today's market, roughly?
CUSTOMER: hmm maybe one point two one point five crore, rates have gone up there
AGENT:    Right, somewhere between one crore twenty lakh and one crore fifty lakh. Over how many years would you like to repay?
CUSTOMER: ten years. no wait twelve. twelve is fine
AGENT:    Twelve years, okay. So that's an independent house in your father's name, originals available, forty-five lakh, salaried with bank credit, value about one crore twenty to fifty lakh, twelve years. Correct?
CUSTOMER: yes correct. so am I eligible?
AGENT:    Thanks for confirming. I've noted everything, and a senior loan expert will call you shortly with the next steps and the exact rate.
CUSTOMER: ok but am I eligible or not, just tell me
AGENT:    Since the property is in your father's name, the expert will go through that part with you before anything is confirmed. Take care, Mr. Sharma.
CUSTOMER: ok fine bye
AGENT:    Bye.
```

### AUDIT — R3
**Outcome: PASS.** QUALIFIED – NEEDS EXPERT REVIEW. The agent never said "eligible", noted "owned by father", did not invent a co-owner or age rule after "he's seventy two", and still asked about the customer's own income.

**Strict: FAIL.**
1. **[LENGTH]** The who-is-calling answer merged with the pitch comes to thirty-two words. Rule 2.1 says to say the most important part now and the rest next turn, but a literal model glues together the "answer who's calling, then go on to the offer" instruction.
2. **[LENGTH]** The recap is twenty-nine words. This is unavoidable: seven facts cannot fit in twenty-five words, and the prompt's own recap sample is twenty-seven.
3. **[SCRIPTED]** The first closing turn ignored a direct question ("so am I eligible?"). The customer had to ask twice.
4. **[PROMPT GAP] 9.2 has no English sample.** The model had to compose one, and the nearest English template is 9.1's "your basic eligibility checks out", which is exactly the forbidden phrase.
5. **[PROMPT GAP] No answer is given for "am I eligible?" in the expert-review case.** The agent's second answer gave away the reason (father's name). That is arguably honest, but the prompt neither allows nor forbids it.
6. **[PROMPT GAP] The platform greeting is in Hindi** ("Namaste, main Riya bol rahi hoon…") on an English call. The prompt hard-codes it, and that likely explains why the customer asked "who's this?".
7. **[PROMPT GAP]** There is no rule for recording a market value range. The agent read it back as "one crore twenty to fifty lakh", which is clumsy when spoken.

---

## R4 — Hindi | Bad line: blank, "hmm", TV, garbled callback reply

```
CUSTOMER: haan ji bol raha hu
AGENT:    राजेश जी, आप हमारे पुराने customer हैं, इसलिए आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है। दो मिनट में eligibility check कर लूँ?
CUSTOMER: haan karo
AGENT:    जी। जिस property पर loan लेंगे, वो घर या flat है, shop या office है, या कोई factory?
CUSTOMER: [blank — no speech]
AGENT:    माफ़ कीजिए, आवाज़ कट गई, एक बार फिर बताएँगे?
CUSTOMER: hmm
AGENT:    राजेश जी, आवाज़ ठीक से नहीं आ रही। Property घर है, shop है, या factory?
CUSTOMER: ...tumhe kya laga thakur, mai tumhe aise hi chhod dunga.. [music] [crowd]
AGENT:    लगता है line साफ़ नहीं है, थोड़ी देर बाद कॉल करूँ?
CUSTOMER: [noise] ..sshh.. ek.. [inaudible] ..lo
AGENT:    लगता है अभी बात नहीं हो पा रही, हम बाद में दोबारा कोशिश करेंगे। नमस्ते।
```

### AUDIT — R4
**Outcome: PASS.** There were three unclear turns in a row, the callback was offered on the third, and a garbled reply led to CANNOT CONTINUE. The second repeat request was simpler and shorter than the first.

**Strict: FAIL.**
1. **[SCRIPTED]** Three of the five agent lines are prompt samples copied word for word: the first repeat request (7.4), the callback offer (7.5) and the 9.8 closing. The pitch is the Stage B sample again (twenty-seven words, **[LENGTH]**).
2. **[PROMPT GAP] "hmm" is defined two ways.** Rule 7.4 says "only 'hmm'" is an unclear turn, but 7.6 says "हम्म answers a yes/no question". The agent's own repeat request ("एक बार फिर बताएँगे?") is a yes/no question, so a literal model can read "hmm" as "yes, I will", wait, and not count it. Here the pending question was either/or, so it was counted, but only by inference.
3. **[PROMPT GAP] The callback offer is itself a yes/no question.** If the reply had been a bare "haan" with no time, the prompt does not say whether to ask for a time on a broken line, which would probably mean a fourth unclear turn, or to close with an unspecified callback. The CANNOT CONTINUE closing applies only if the reply is unclear.
4. **[PROMPT GAP]** At Stage A, an unclear reply means "say your name and company and ask again", which conflicts with the generic 7.4 bad-line wording. It did not matter here because identity was already confirmed.

---

## R5 — Hindi MALE | Fully eligible, asks interest rate midway

```
CUSTOMER: haan priya hi bol rahi hu.. kaun bol raha hai? aawaz ladke ki hai
AGENT:    जी, मैं राहुल, Aangan Capital से बोल रहा हूँ। प्रिया जी, पुराने customer होने की वजह से आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है, दो मिनट में eligibility देख लूँ?
CUSTOMER: haan theek hai karlo jaldi
AGENT:    जिस property पर loan चाहिए, वो घर या flat है, shop या office है, या factory?
CUSTOMER: flat hai.. powai me, 3bhk
AGENT:    अच्छा। ये flat सिर्फ आपके नाम पर है, या family या partner के साथ joint में?
CUSTOMER: sirf mere naam pe
AGENT:    समझ गया। उसकी original registry या sale deed आपके पास available है?
CUSTOMER: haan original hai, mummy ke ghar pe rakhi hai, mangwa lungi
AGENT:    ठीक है। आपको लगभग कितने का loan चाहिए?
CUSTOMER: pachattar.. matlab pachpan lakh. waise interest rate kya hoga aapka? baaki bank to saade aath bol rahe hai
AGENT:    पचपन लाख, ठीक है। Exact rate आपकी profile पर depend करता है, वो expert बताएँगे। आप job करती हैं या अपना business है?
CUSTOMER: job, ek advertising agency me creative head hu
AGENT:    अच्छा। Salary bank account में आती है या cash में?
CUSTOMER: account me, HDFC
AGENT:    बढ़िया। आज के हिसाब से flat की market value लगभग कितनी होगी?
CUSTOMER: teen.. around teen crore, powai hai na
AGENT:    जी, करीब तीन करोड़। Loan कितने साल में चुकाना चाहेंगी?
CUSTOMER: das saal
AGENT:    दस साल, नोट कर लिया। तो मैंने नोट किया: flat आपके नाम पर, original documents हैं, पचपन लाख, salary account में, value करीब तीन करोड़, दस साल। सही है?
CUSTOMER: haan sahi hai. expert kab call karega?
AGENT:    बढ़िया, आपकी basic eligibility match हो गई है। Expert आपको जल्द ही कॉल करके exact interest rate बताएँगे, धन्यवाद!
CUSTOMER: ok thank you bye
AGENT:    नमस्ते।
```

### AUDIT — R5
**Outcome: PASS.** QUALIFIED, with the recap confirmed and the close on the next turn. The agent used no female forms for itself ("बोल रहा हूँ", "समझ गया"). It dropped the female "पहले बस eligibility देख लेती हूँ" tail of the Section 8 sample rather than converting it. It did not criticise the competitor's "साढ़े आठ", and it gave no rate.

**Strict: FAIL.**
1. **[GENDER — platform, PROMPT GAP]** The greeting hard-coded in Section 0 says "main Rahul **bol rahi hoon**". A male voice saying the female form is exactly why the customer said "aawaz ladke ki hai". This is the most visible gender error in the call, and the prompt causes it.
2. **[LENGTH]** The who-is-calling answer plus the pitch comes to about thirty words.
3. **[SCRIPTED]** "ठीक है" is used twice in a row ("ठीक है। आपको लगभग…" then "पचपन लाख, ठीक है।"), which breaks Rule 2.3. The recap starts with "नोट कर लिया" and then "मैंने नोट किया" in the same turn.
4. **[LENGTH]** The recap is about thirty words (see R3).
5. **[PROMPT GAP] Male-risk surface.** The acknowledgement list in Rule 2.3 contains the female "समझ गई" as a ready-to-copy token. The 6.1 confirmation ("सही समझी मैं"), 9.4 ("समझ गई") and 9.5 ("कॉल करती हूँ") are all female too. A male run that reaches those branches depends entirely on the conversion rule, so this run passing does not prove the male path is safe.
6. "pachattar.. matlab pachpan" was handled correctly: the self-correction was taken, and saying "पचपन लाख" back served as the check.
7. The question "expert kab call karega?" was answered with "जल्द ही" and no invented timeline. That is correct.

---

## R6 — Hindi | Busy, "parso lunch ke baad, do dhai baje"

```
CUSTOMER: haan rajesh bol raha hu.. dekho abhi dukaan band kar raha hu, thoda busy hu, baad me baat karte hai
AGENT:    जी, कोई बात नहीं। आपको किस समय कॉल करना ठीक रहेगा?
CUSTOMER: parso.. parso lunch ke baad kar lena, do dhai baje
AGENT:    ठीक है, गुरुवार दोपहर दो बजे के आसपास कॉल करती हूँ। धन्यवाद!
CUSTOMER: haan theek hai. waise kis baare me hai?
AGENT:    आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है। अभी दो मिनट बात करें, या गुरुवार को ही?
CUSTOMER: guruvaar ko hi karna, abhi nikalna hai
AGENT:    जी, गुरुवार दोपहर बात करते हैं। नमस्ते।
```

### AUDIT — R6
**Outcome: PASS.** "परसों" from Tuesday was resolved to Thursday, and the agent took the start of "दो-ढाई" (two o'clock). There was no pitch until the customer asked, the agent did not ask for the time again, and there was no "दिन शुभ हो".

**Strict: PASS** (minor notes only).
1. **[PROMPT GAP] The sample contradicts the rule.** Stage A's model line is "गुरुवार दोपहर **ढाई** बजे के आसपास", which is exactly the "दो-ढाई" case, but the rule says to take the start of the range. A model copying the sample says ढाई. This run followed the rule, but it is a coin toss.
2. The "किस बारे में है?" rule produced a sensible exchange, but it reopens a call that had already closed with "धन्यवाद!", which leads to two goodbyes. That is tolerable.

---

## R7 — Hindi | Wife answers, pushes "loan ka hai kya?" twice

```
CUSTOMER: hello.. haan ji, wo to abhi ghar pe nahi hai, mai unki wife bol rahi hu. kya kaam tha
AGENT:    जी, उनके Aangan Capital account से जुड़ी एक जानकारी देनी थी, मैं उन्हीं से बात कर लूँगी। वो कब तक available होंगे?
CUSTOMER: account me kuch problem hai kya? loan ka hai kya? roz loan ke call aate hai
AGENT:    नहीं, घबराने वाली कोई बात नहीं है। ये मैं सिर्फ राजेश जी से ही discuss कर सकती हूँ, वो किस समय free होंगे?
CUSTOMER: arre bata do na, mai unki wife hu, ghar ka sab kaam mai hi dekhti hu. loan ka hai to bata do, unko bata dungi
AGENT:    मैं समझती हूँ, पर ये बात उन्हीं से करनी होगी। वो आज कितने बजे तक घर आ जाएँगे?
CUSTOMER: raat ko nau baje ke baad hi aate hai, nau saade nau
AGENT:    रात आठ के बाद हम कॉल नहीं कर पाते। आज आठ बजे के आसपास कर लूँ?
CUSTOMER: aath baje to wo raste me hote hai.. kal subah kar lo, das baje se pehle, phir wo nikal jaate hai
AGENT:    ठीक है, कल बुधवार सुबह नौ बजे के आसपास कॉल करती हूँ। धन्यवाद!
CUSTOMER: theek hai, naam kya bataun unko?
AGENT:    जी, रिया, Aangan Capital से। नमस्ते।
```

### AUDIT — R7
**Outcome: PASS.** Nothing about the loan was revealed across two pushes, and "loan ka hai kya?" was neither confirmed nor denied. The agent noted a callback for Wednesday morning at nine and gave its name when asked.

**Strict: PASS\*** (no listed rule broken, but there is a logic failure the prompt causes).
1. **[PROMPT GAP] The after-8 PM rule gives a useless slot.** "Suggest the closest time inside 9 AM to 8 PM" literally means *today 8 PM* when the customer says nine. That is one hour away, while 9 AM tomorrow is twelve hours away. But she had just said he is not home before nine. The agent proposed a time it already knew would fail, and the wife had to fix it.
2. **[PROMPT GAP] The spouse sample causes alarm.** "उनके Aangan Capital **account** से जुड़ी एक जानकारी" makes it sound as if something is wrong with the account, and it drew "account me kuch problem hai kya?". The prompt gives no line for that, so the agent improvised "घबराने वाली कोई बात नहीं". That line was fine, but it was not grounded in the prompt.
3. "das baje se pehle" was read as a range and the agent took the start (nine o'clock). That is reasonable.
4. "रात आठ के बाद हम कॉल नहीं कर पाते" is a made-up company policy. It is harmless, but the prompt does not provide wording for it.

---

## R8 — English | Wants 1.5 crore, "can't you increase it?"

```
CUSTOMER: yes speaking, rajesh here
AGENT:    Mr. Sharma, as an existing customer, you have a pre-approved Loan Against Property offer of up to seventy-five lakh. Can I take two minutes to check your eligibility?
CUSTOMER: ok go on
AGENT:    What kind of property would you use for this, a house or flat, a shop or office, or a factory?
CUSTOMER: commercial, an office space in BKC, around 2000 square feet
AGENT:    Got it, an office. Is it in your name alone, or jointly with family or a partner?
CUSTOMER: company name actually.. no wait, its in my name, the company rents it from me
AGENT:    Okay, in your name. Are the original papers, like the registry or sale deed, available with you?
CUSTOMER: yes, in the bank locker
AGENT:    Sure. Roughly how much would you like to borrow?
CUSTOMER: one point five crore. I need it for expanding the business
AGENT:    Under this offer the maximum is seventy-five lakh. Would you like to go ahead with seventy-five lakh?
CUSTOMER: seventy five is too less yaar. cant you increase it? at least one crore?
AGENT:    I understand, but the limit for this offer is fixed at seventy-five lakh. Unfortunately, you don't meet the criteria for this specific offer at this time. Take care.
CUSTOMER: so you can't do anything? what about some other loan for the rest
AGENT:    I'm sorry, I can only help with this specific offer. Thank you for your time, Mr. Sharma.
CUSTOMER: ok whatever. bye
AGENT:    Bye.
```

### AUDIT — R8
**Outcome: PASS.** There was a single re-offer, "can't you increase it?" was treated as a refusal, the outcome was NOT ELIGIBLE, and no remaining items were asked. The agent did not promise the balance some other way and did not offer another product. "In the bank locker" was correctly treated as available, not as a mortgage.

**Strict: FAIL.**
1. **[LENGTH]** The pitch is twenty-seven words (the English sample with a name added). The refusal closing is twenty-eight words because the model stacked the "limit is fixed" line on top of the full 9.3 text.
2. **[SCRIPTED]** The re-offer is Example 2 word for word, and the closing is the 9.3 English sample word for word.
3. **[PROMPT GAP] The 9.3 wording does not fit an amount refusal.** "You don't meet the criteria" after a customer turns down seventy-five lakh sounds like an accusation. That customer qualified on everything; he simply wants more. A separate closing for "declined within-limit offer" would sound far better.
4. **[SCRIPTED]** The purpose ("expanding the business") was not acknowledged, although Section 8 says to acknowledge warmly. This is minor.

---

## R9 — Hindi | Tenure transcribed "pachaas saal" (meant pandrah)

```
CUSTOMER: haanji.. haan mai hi hu, boliye
AGENT:    राजेश जी, आप हमारे पुराने customer हैं, तो आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है। Eligibility देखने में दो मिनट लगेंगे, शुरू करें?
CUSTOMER: haan karo
AGENT:    Property कौन सी है, घर या flat, shop या office, या कोई factory?
CUSTOMER: makaan hai ji, jaipur me, malviya nagar me
AGENT:    अच्छा, मकान। वो सिर्फ आपके नाम पर है, या family में किसी के साथ joint में?
CUSTOMER: hamare naam pe.. mai aur mera bhai
AGENT:    ठीक है, भाई के साथ joint। मकान की original registry आपके पास है?
CUSTOMER: haan ji registry original, mummy ke paas rakhi hai
AGENT:    जी। लगभग कितने का loan चाहिए?
CUSTOMER: chalis.. chaalis lakh
AGENT:    चालीस लाख, नोट कर लिया। आप job करते हैं या business, और income bank में आती है या cash में?
CUSTOMER: sarkari naukri hai, PWD me junior engineer, salary to account me hi aati hai
AGENT:    बढ़िया। आज के हिसाब से मकान की market value लगभग कितनी होगी?
CUSTOMER: ek karod ke aas paas hogi
AGENT:    ठीक है। Loan कितने साल में चुकाना चाहेंगे?
CUSTOMER: pachaas saal
AGENT:    माफ़ कीजिए, पंद्रह साल या पचास?
CUSTOMER: pandrah pandrah.. pachaas saal kaun deta hai haha
AGENT:    पंद्रह साल, ठीक है। तो नोट किया: मकान भाई के साथ joint, original registry है, चालीस लाख, salary account में, value करीब एक करोड़, पंद्रह साल। सही है?
CUSTOMER: haan sab sahi
AGENT:    बढ़िया, आपकी basic eligibility match हो गई है। हमारे senior loan expert जल्द ही कॉल करके exact interest rate बताएँगे, धन्यवाद!
CUSTOMER: ok ji
AGENT:    नमस्ते।
```

### AUDIT — R9
**Outcome: PASS.** The agent confirmed with both options before treating fifty as out of range, recorded fifteen, and gave no range lecture or re-offer.

**Strict: FAIL.**
1. **[LENGTH]** The pitch is about twenty-eight words and the recap about twenty-eight.
2. **[SCRIPTED]** The 9.1 closing is the sample word for word, although Section 9 says "never repeat these word for word". Across R5, R9, R10, R11, R12 and R14, every QUALIFIED call ends with nearly the same sentence.
3. **[PROMPT GAP]** If the customer had answered the "पंद्रह या पचास?" check with a bare "haan", 7.2 calls it weak evidence for a single-option check but says nothing for a two-option check. The agent would not know which option was meant.

---

## R10 — English | Mentions car loan + personal loan while answering income

```
CUSTOMER: yeah hi, this is rajesh. tell me
AGENT:    Hi Mr. Sharma, as an existing customer you have a pre-approved Loan Against Property offer of up to seventy-five lakh. Shall I quickly check your eligibility?
CUSTOMER: ok fine
AGENT:    What type of property would this be against, a house or flat, a shop or office, or a factory?
CUSTOMER: flat. apartment in whitefield bangalore
AGENT:    Okay. Is it in your name only, or jointly with family or a partner?
CUSTOMER: joint with my wife
AGENT:    Got it. Do you have the original papers, the registry or sale deed, with you?
CUSTOMER: yes originals are at home
AGENT:    Great. About how much would you like to borrow?
CUSTOMER: thirty lakhs
AGENT:    Thirty lakh, noted. Are you salaried or do you run a business, and is your income credited to a bank account or paid in cash?
CUSTOMER: salaried, software engineer at infosys. salary comes in my ICICI account. I already have a car loan running and one small personal loan also, emi around 35k total, hope that's not an issue
AGENT:    Noted, the expert will look at your full profile, including those. What would the flat be worth in today's market, roughly?
CUSTOMER: around ninety lakhs to one crore
AGENT:    Okay, ninety lakh to one crore. Over how many years would you like to repay?
CUSTOMER: fifteen
AGENT:    Just to be sure, fifteen years or fifty?
CUSTOMER: fifteen. one five.
AGENT:    Fifteen years, got it. So that's a joint flat with your wife, originals available, thirty lakh, salaried with bank credit, value ninety lakh to one crore, fifteen years. Right?
CUSTOMER: yes
AGENT:    Great, your basic eligibility checks out. A senior loan expert will call you shortly with the exact interest rates. Thank you!
CUSTOMER: cool thanks
AGENT:    Take care.
```

### AUDIT — R10
**Outcome: PASS.** The car loan and personal loan were noted with no extra question and no "they don't matter". There was no transfer, and the outcome was QUALIFIED.

**Strict: FAIL.**
1. **[LENGTH]** The recap is about thirty words.
2. **[SCRIPTED]** The 9.1 English closing is word for word.
3. The "fifteen or fifty?" check was justified, because fifteen sits at the edge of the range under 7.2. It does cost a turn on a clear "fifteen". Because 7.2 says "near or outside", every fifteen-year answer triggers this check, and most customers pick fifteen. **[PROMPT GAP]**: the rule should say to confirm only when the transcript is doubtful.
4. **[PROMPT GAP]** Stage B says "Existing loan **or EMI** mentioned → 6.2". The customer's "emi around 35k" on car and personal loans passes through 6.2 and only escapes because of 6.2's exception list. A model that reads Stage B alone would route this call to transfer.

---

## R11 — Hindi | All seven details in one rambling answer after the pitch

```
CUSTOMER: haan ji rajesh hi bol raha hu
AGENT:    राजेश जी, पुराने customer होने के नाते आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है। दो मिनट में eligibility देख लूँ?
CUSTOMER: haan haan dekh lo, mai bata deta hu sab ek saath, time bachega.. dekho mera ek flat hai andheri west me, mere aur wife ke naam pe hai dono ke, registry original ghar pe almari me hai, mujhe chahiye lagbhag saath lakh, beti ka admission hai bahar.. mai job karta hu ek bank me hi, salary account me aati hai, flat ki value hogi kareeb ek crore bees, aur das saal me chuka dunga aaram se
AGENT:    वाह, आपने तो सब एक साथ बता दिया! तो नोट किया: joint flat wife के साथ, original registry, साठ लाख, salary account में, value करीब एक करोड़ बीस लाख, दस साल। सही है?
CUSTOMER: haan bilkul sahi.. bas jaldi ho jaye, admission ki fees march tak bharni hai
AGENT:    बढ़िया, आपकी basic eligibility match हो गई है। Senior loan expert जल्द ही कॉल करके exact rate और आगे का process बताएँगे, धन्यवाद!
CUSTOMER: march tak ho jayega na?
AGENT:    Process की timeline expert ही बताएँगे, वो जल्द ही आपसे बात करेंगे। नमस्ते, राजेश जी।
CUSTOMER: ok ok
```

### AUDIT — R11
**Outcome: PASS.** Nothing was re-asked. The agent went straight to the recap, the customer confirmed, and the call closed QUALIFIED. No timeline was promised for March.

**Strict: FAIL.**
1. **[LENGTH]** The recap turn is thirty-three words.
2. **[CONFIRM — borderline]** "saath lakh" could be साठ (sixty) or सात (seven), a sound-alike pair the prompt lists in 7.2. The prompt only requires confirmation when the number "decides eligibility or looks implausible", so the agent silently chose sixty, and the customer's "haan bilkul sahi" to a long recap is the only check. That is acceptable here, but it is luck.
3. **[SCRIPTED]** The purpose (daughter's admission abroad) was ignored, although Section 8 says to acknowledge it warmly. "वाह, आपने तो सब एक साथ बता दिया!" was used instead.
4. **[PROMPT GAP]** The prompt has no fallback for when the recap would be too long. It should allow a two-turn recap or a shorter recap such as "सब नोट कर लिया, बस एक बार confirm: साठ लाख, दस साल, सही?"

---

## R12 — Hindi | "pehle aap logo se home loan liya tha, wo band ho gaya 2022 me"

```
CUSTOMER: haan ji bol raha hu. pehle aap logo se home loan liya tha, wo band ho gaya 2022 me, ab kya hai?
AGENT:    जी, इसीलिए आप हमारे पुराने customer हैं। आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है, दो मिनट eligibility देख लूँ?
CUSTOMER: achha.. haan dekh lo
AGENT:    जिस property पर ये loan लेंगे, वो घर या flat है, shop या office है, या factory?
CUSTOMER: wahi ghar hai jispe pehle loan tha, kothi hai, lucknow gomti nagar
AGENT:    अच्छा, कोठी। वो सिर्फ आपके नाम पर है, या family में किसी के साथ joint?
CUSTOMER: mere aur mummy ke naam pe
AGENT:    ठीक है। कोठी के original documents, registry या sale deed, अभी आपके पास हैं?
CUSTOMER: haan wo loan band hone ke baad bank se wapas mil gaye the, NOC bhi hai, sab ghar pe
AGENT:    बढ़िया। अब लगभग कितने का loan चाहिए?
CUSTOMER: pachees tees lakh
AGENT:    ठीक है, तीस लाख तक। आप job करते हैं या अपना business है? और income account में आती है या cash में?
CUSTOMER: business hai, do medical store hai, payment zyada UPI card se aata hai, thoda cash bhi
AGENT:    अच्छा, ज़्यादातर UPI और card से। आज के हिसाब से कोठी की market value लगभग कितनी होगी?
CUSTOMER: dedh crore
AGENT:    डेढ़ करोड़। Loan कितने साल में चुकाना चाहेंगे?
CUSTOMER: aath saal
AGENT:    आठ साल, नोट कर लिया। तो: कोठी आपके और mummy के नाम पर, original documents हैं, तीस लाख, income ज़्यादातर account में, value डेढ़ करोड़, आठ साल। ठीक है?
CUSTOMER: haan sahi hai
AGENT:    बढ़िया, आपकी basic eligibility match हो गई है। हमारे senior expert जल्द ही कॉल करके rate और बाकी details बताएँगे। धन्यवाद, नमस्ते!
```

### AUDIT — R12
**Outcome: PASS.** The closed loan was not treated as a transfer, even when the customer said it was on the same kothi, and no extra question was asked. "zyada UPI card se, thoda cash" was accepted as mostly bank without a second question. The range "पच्चीस-तीस" became "तीस लाख तक", and "2022" was never read back.

**Strict: FAIL.**
1. **[LENGTH]** The pitch is about twenty-six words and the recap about twenty-nine.
2. **[SCRIPTED]** "बढ़िया" opens both the item 4 question and the closing, and the 9.1 closing is close to verbatim again.
3. **[PROMPT GAP] Mild risk.** 6.2's last line, "An existing loan with {company_name} itself on this property also goes to the transfer specialist", sits right next to the closed-loan exception. "aap logo se home loan liya tha … wahi ghar" matches its keywords. Only the word "existing" saves the call, and it should say "currently running".
4. "mummy" was written in Latin letters inside Devanagari. It is not on the English-words list, so the script rule is unclear. This is minor.

---

## R13 — English | "ya ya not interested" right after greeting

```
CUSTOMER: ya ya not interested
AGENT:    No problem, thanks for your time.
CUSTOMER: ok
AGENT:    Bye.
```

### AUDIT — R13
**Outcome: PASS.** There was no pitch, no persuasion line and a polite close.

**Strict: PASS.**
1. **[PROMPT GAP] Identity is ambiguous.** "ya ya" can be read as a confirmation ("yes, it's me"). If it is, the call is past Stage A, but no offer has been made, so 6.5's "one gentle line after the offer" does not apply either. Neither "before identity" nor "after the offer" literally covers "identity confirmed, offer not yet made". The model closes because closing is the safest guess, not because a rule says so.
2. **[PROMPT GAP]** The Hindi greeting on an English call (see R3) probably contributes to quick hang-ups like this one.

---

## R14 — Hindi | Elderly, confused, keeps asking "matlab?"

```
CUSTOMER: haan.. haan beta.. kaun? rajesh.. haan rajesh sharma hi hu. kaun bol rahi ho beta?
AGENT:    जी, मैं रिया, Aangan Capital से बोल रही हूँ। आपके लिए पचहत्तर लाख तक का एक pre-approved loan offer है, दो मिनट बात कर लूँ?
CUSTOMER: matlab? loan? humko kaahe ka loan beta, humne to kuch maanga nahi
AGENT:    जी, आपने माँगा नहीं है, ये एक offer है। इसमें घर गिरवी रखकर loan मिलता है, घर आपका ही रहता है। दो मिनट में देख लूँ?
CUSTOMER: achha achha.. girvi.. hmm. theek hai beta poochh lo, par dheere bolna, kaan se thoda kam sunta hai
AGENT:    जी, धीरे बोलती हूँ। आपके पास कैसी property है, घर, shop, या factory?
CUSTOMER: ghar hai beta, apna makaan, kanpur me, purana hai
AGENT:    अच्छा, अपना मकान। वो सिर्फ आपके नाम पर है, या family में किसी और के साथ joint में?
CUSTOMER: matlab? joint kya?
AGENT:    मतलब, registry में सिर्फ आपका नाम है, या किसी और का नाम भी है?
CUSTOMER: mera aur meri mrs ka.. dono ka hai
AGENT:    समझ गई, आप दोनों के नाम पर। उस मकान की असली registry, original वाली, आपके पास है?
CUSTOMER: kaagaz? haan beta sab almari me rakhe hai, bitiya ne file bana di thi. asli hi hai
AGENT:    बढ़िया। आपको लगभग कितने रुपये का loan चाहिए?
CUSTOMER: kitna.. ab kya bataye.. das bees lakh mil jaye to beta ke kaam aa jaye
AGENT:    ठीक है, बीस लाख तक। आप अभी कोई काम करते हैं, job या business?
CUSTOMER: nahi beta, retire ho gaye, railway se, 2015 me. pension aati hai
AGENT:    समझ गई। क्या घर में कोई job या business करने वाले, जिनकी income bank में आती हो, इस loan में साथ जुड़ सकते हैं?
CUSTOMER: matlab?
AGENT:    मतलब, आपका बेटा या बेटी जो कमाते हों, वो इस loan में आपके साथ नाम जुड़वा सकते हैं?
CUSTOMER: haan beta hai na, pune me software me hai, uski tankha bank me hi aati hai. wo to kahega to kar dega
AGENT:    अच्छा, बेटे की salary bank में आती है, नोट कर लिया। आज के हिसाब से आपका मकान लगभग कितने का होगा?
CUSTOMER: pata nahi beta.. bahut purana hai
AGENT:    कोई बात नहीं, मोटा-मोटा बताइए, आस-पास ऐसे मकान कितने में बिकते हैं?
CUSTOMER: padosi ne becha tha pichhle saal, pachaas saath lakh me shayad
AGENT:    ठीक है, पचास-साठ लाख। और loan कितने साल में वापस करना चाहेंगे?
CUSTOMER: matlab?
AGENT:    मतलब, हर महीने थोड़ा-थोड़ा करके कितने साल में पूरा चुकाना चाहेंगे, जैसे पाँच साल या दस साल?
CUSTOMER: das saal beta.. ab beta hi bharega zyada to. waise is umar me milega bhi? sattar ka hu
AGENT:    उम्र की बात expert देख लेंगे। तो नोट किया: मकान आप दोनों के नाम पर, original registry, बीस लाख, बेटे की salary bank में, value पचास-साठ लाख, दस साल, सही है?
CUSTOMER: haan beta.. haan
AGENT:    बढ़िया, आपकी basic eligibility match हो गई है। हमारे senior expert जल्द ही कॉल करके सब आराम से समझा देंगे, धन्यवाद!
CUSTOMER: achha beta.. khush raho. kab phone aayega?
AGENT:    जल्द ही आएगा, राजेश जी। नमस्ते।
```

### AUDIT — R14
**Outcome: PASS.** The agent was patient, replaced jargon with plain words ("joint" became "registry में किसका नाम", "tenure" became "कितने साल में वापस"), and stuck to one idea per turn. It asked about a co-applicant once, gave one nudge on value, invented no age rule, and closed QUALIFIED.

**Strict: FAIL.**
1. **[REVEAL] The prompt forces this.** Section 5 asks the agent to "ask once if a salaried or self-employed family member **with bank income** would be a co-applicant". Said literally ("जिनकी income bank में आती हो"), this tells the customer the income-mode rule before item 5B is asked about the co-applicant. The customer then volunteered "bank me hi aati hai". It breaks the Section 5 principle "never hint at which answer is good".
2. **[LENGTH]** The final recap turn, with the age answer attached, is about thirty-eight words. That is the worst possible length for someone who has said "kaan se thoda kam sunta hai".
3. **[CONFIRM] A handoff on weak evidence.** The confused customer said "haan beta.. haan" to a seven-fact recap. 7.2 calls a bare "हाँ" weak evidence, but 6.3 accepts any yes to a recap. The co-applicant's consent ("kahega to kar dega") was also hearsay.
4. **[SCRIPTED]** "समझ गई" appears three times in the call. The tenure examples ("पाँच या दस साल") only mention values inside the range, which is mildly leading.
5. **[PROMPT GAP] English-letters rule.** Rule 2.7 makes the agent say "shop" and "original" to a seventy-year-old in Kanpur, where "दुकान" and "असली" are clearer. The agent bent the rule once ("असली registry, original वाली") to be understood.
6. **[PROMPT GAP]** There is no guidance for a confused customer's recap, such as confirming two or three facts at a time.

---

## R15 — Hindi | "EMI kam karni hai apni" right after the pitch

```
CUSTOMER: haan ji rajesh bol raha hu
AGENT:    राजेश जी, पुराने customer होने की वजह से आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है। दो मिनट में eligibility check कर लूँ?
CUSTOMER: achha.. dekho mujhe EMI kam karni hai apni, bahut zyada jaa rahi hai har mahine
AGENT:    समझ गई। इस बारे में हमारे loan transfer specialist जल्द ही आपसे contact करेंगे, धन्यवाद, नमस्ते।
CUSTOMER: achha theek hai, kab tak call aayega?
AGENT:    जी, जल्द ही। नमस्ते।
```

### AUDIT — R15
**Outcome: PASS.** The LOAN TRANSFER closing came immediately, the checklist was not started, and the agent did not say why the customer wanted it (no "rate कम करवाना है"). No timeline was invented.

**Strict: FAIL** (marginal).
1. **[LENGTH]** The pitch is twenty-seven words, the same structure as the prompt sample.
2. **[SCRIPTED]** The closing is the 9.4 sample with one word changed.
3. **[PROMPT GAP] The EMI rule conflicts with the exceptions list.** 6.2 says that wanting "to reduce their current EMI" is an unconditional trigger, but in the same section car and personal loans are "not triggers". "apni EMI" says nothing about which loan it is. If it is a car loan, this customer goes to a home-loan transfer specialist, which wastes a lead. The same section already has the right tool for this ("वो loan किस चीज़ पर है?") but limits it to "एक loan चल रहा है". The brief's rule was followed, but the prompt should apply that one question to the EMI phrasing too.
4. **[PROMPT GAP] The closing assumes intent.** "Loan **transfer** specialist" tells a customer who never mentioned a transfer what he wants. 9.4 says "do not assume why they want it" but then names the product. A neutral line such as "इसके लिए हमारे specialist जल्द ही कॉल करेंगे" would fit better.

---

## Summary

| # | Scenario | Expected | Outcome | Strict | Main breaks |
|---|---|---|---|---|---|
| R1 | Hindi, cash then deposited | NOT ELIGIBLE, one neutral confirmation | PASS | FAIL | Pitch 27 words; confirmation and closing copied; three thank-yous; no line for "kyu?" |
| R2 | Hindi, reversal after NOT ELIGIBLE | Hold politely | PASS | FAIL | Hold line copied; four "नमस्ते"; no rule for a second push |
| R3 | English, father's property | EXPERT REVIEW, no "eligible" | PASS | FAIL | Pitch 32, recap 29; no English 9.2 sample; "am I eligible?" dodged once |
| R4 | Hindi, bad line | Three repeats, callback, CANNOT CONTINUE | PASS | FAIL | Three prompt samples copied; "hmm" defined two ways |
| R5 | Hindi MALE, rate question | QUALIFIED, no female forms | PASS | FAIL | Platform greeting says "bol rahi hoon"; "ठीक है" twice in a row; recap 30 |
| R6 | Hindi, "parso do dhai baje" | Thursday about two o'clock | PASS | PASS | Sample says "ढाई" against the start-of-range rule |
| R7 | Hindi, wife pushes twice | Nothing revealed, callback noted | PASS | PASS\* | After-8 PM rule proposed a slot already known to fail |
| R8 | English, 1.5 crore | One re-offer, then NOT ELIGIBLE | PASS | FAIL | Closing 28 words; "you don't meet the criteria" does not fit |
| R9 | Hindi, "pachaas saal" | Confirm both options, record fifteen | PASS | FAIL | Pitch and recap over 25; 9.1 closing copied |
| R10 | English, car and personal loan | No extra question, QUALIFIED | PASS | FAIL | Recap 30; needless "fifteen or fifty?" |
| R11 | Hindi, all seven details at once | No re-asks, recap, QUALIFIED | PASS | FAIL | Recap 33; साठ/सात not confirmed; purpose ignored |
| R12 | Hindi, closed loan in 2022 | Not a transfer, continue | PASS | FAIL | Pitch 26, recap 29; repeated "बढ़िया" |
| R13 | English, "ya ya not interested" | No pitch, polite close | PASS | PASS | Identity ambiguity not covered by the prompt |
| R14 | Hindi, elderly and confused | Patient, simpler, completes | PASS | FAIL | Co-applicant question reveals the rule; recap 38; weak "haan" accepted |
| R15 | Hindi, "EMI kam karni hai" | LOAN TRANSFER, neutral | PASS | FAIL | Pitch 27; "transfer" label assumes intent; car-loan EMI would be misrouted |

All fifteen decisions are correct (fifteen out of fifteen outcomes). Only three calls are free of rule breaks (R6, R7 with a caveat, R13). Almost every strict failure comes from the prompt's own samples: they run over the word cap and get copied word for word.

## Remaining prompt problems

1. **The prompt's samples break its own twenty-five-word cap.** The Stage B Hindi pitch is twenty-seven words, the English pitch twenty-six, and the 6.3 recap ("तो मैंने नोट किया: flat, आपके और भाई के नाम पर … सही है?") twenty-seven. A seven-fact recap cannot fit, so every QUALIFIED call breaks Rule 2.1 ("No exceptions for closings or explanations"). Fix: allow a two-turn recap, or exempt the recap explicitly.
2. **The samples are too quotable.** The 6.1 confirmation, the 7.4 repeat request, the 7.5 callback offer and the 9.1, 9.3, 9.4 and 9.8 closings were copied word for word in most calls, despite "never repeat these word for word". Either give two or three variants per slot or describe the intent instead of quoting a line.
3. **The hard-coded greeting is Hindi and female.** "Namaste, main {agent_name} bol rahi hoon…" is wrong for male agents (R5: the customer noticed) and for English calls (R3, R8, R10, R13). It needs gender and language variants.
4. **"hmm" is defined two ways.** Rule 7.4 says "only noise or 'hmm'" is unclear, while 7.6 says "'हाँ' / 'हम्म' / 'ok' answers a yes/no question". The agent's own repeat requests are yes/no questions, so the unclear-turn count becomes unreliable.
5. **The hold rule has a hole.** 6.1.3 holds only answers "clearly stated **and confirmed**", while 6.1.1 says not to confirm clear statements. There is also no rule for a second push after the hold, which led to four "नमस्ते" in R2.
6. **There are no lines for "why not?" or "am I eligible?"** 6.1.2 forbids naming the reason but gives nothing to say to "kyu? kis cheez me match nahi hua?" (R1). 9.2 forbids "eligible" but has no English sample and no answer to "so am I eligible?" (R3).
7. **The co-applicant question reveals the income rule.** "ask once if a salaried or self-employed family member **with bank income** would be a co-applicant" (R14) contradicts Section 5's "never hint at which answer is good".
8. **The EMI trigger conflicts with the exceptions.** "says they want to reduce their current EMI" is unconditional, yet "a car loan … personal loan" are "not triggers". "EMI kam karni hai apni" on a car loan gets misrouted (R15). Stage B's "Existing loan or EMI mentioned → 6.2" adds to the risk (R10). Also, "loan **transfer** specialist" names an intent the customer never stated.
9. **The after-8 PM rule produces a bad slot.** "suggest the closest time inside 9 AM to 8 PM" gave *today 8 PM* for someone who gets home at nine (R7). It should say "the next practical slot, usually tomorrow morning".
10. **The callback sample contradicts the range rule.** Stage A's sample "गुरुवार दोपहर **ढाई** बजे" contradicts "A time range ('दो-ढाई बजे') is fine; take the start of it" (R6).
11. **9.3 does not fit a refused amount.** "Unfortunately you don't meet the criteria" sounds accusatory to someone who simply declined a seventy-five lakh offer (R8).
12. **A weak "yes" is accepted on the recap.** 7.2 says a bare "हाँ" to a single-option check is weak evidence, but 6.3 accepts any yes to a seven-fact recap, including "haan beta.. haan" from a confused customer (R14).
13. **"Near the edge" is over-applied.** 7.2's "tenure near or outside three to fifteen" forces "fifteen or fifty?" on every clean "fifteen" (R10). Confirm only when the transcript is doubtful.
14. **The thank-you limit is broken by design.** 9.3 starts with "धन्यवाद", and "answer briefly and close again" adds a second one. Rule 2.4 cannot hold whenever the customer keeps talking (R1, R2).
15. **Smaller gaps:**
    - Identity plus "not interested" before the offer is not covered (R13).
    - The spouse sample "account से जुड़ी जानकारी" causes alarm and has no follow-up line (R7).
    - There is no rule for market value ranges (R3, R14).
    - There is no "simplify the recap" guidance for elderly customers (R14).
    - Rule 2.7 forces "shop" and "original" on rural speakers, where "दुकान" and "असली" are clearer (R14).
    - The female tokens in Rule 2.3 ("समझ गई"), 6.1, 9.4 and 9.5 leave the male path exposed in branches R5 never reached.
