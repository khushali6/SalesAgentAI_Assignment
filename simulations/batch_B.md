# Simulation Batch B — LAP Qualification Agent

Runtime values used in every call: company_name = Aangan Capital, customer_name = Priya Mehta, agent_name = Rahul (राहुल), agent_gender = male, current_date = 8 December 2026, current_day = Tuesday, current_time = 11:40 AM, additional_context_from_rag = (empty).

Conventions: `AGENT` lines are what the LLM would emit, following `system_prompt.md` literally. `CUSTOMER` lines are raw speech-to-text output. `[...]` notes are simulation annotations only. They are not spoken.

---

## B1 — Hindi: wants "ek crore bees lakh", accepts 75 lakh

**Persona:** flat, sole owner, originals at home, salaried with salary credited to her bank account, value 1.6 crore, 15 years.

```
AGENT:    नमस्ते, मैं राहुल बोल रहा हूँ Aangan Capital से। क्या मेरी बात प्रिया मेहता जी से हो रही है?
CUSTOMER: haan ji bol rahi hu.. kaun? aangan se?
AGENT:    जी, Aangan Capital से। प्रिया जी, आप हमारी पुरानी customer हैं, तो आपके लिए Loan Against Property का pre-approved offer है, पचहत्तर लाख तक। दो मिनट हों तो eligibility चेक कर लूँ?
CUSTOMER: haan haan bataiye.. actualy hume paiso ki zarurat thi beti ka admison hai bahar.. kitna mil sakta h
AGENT:    बेटी के admission के लिए, बढ़िया। इस offer में पचहत्तर लाख तक मिल सकता है, बस पहले ये बताइए, जिस property पर लोन लेंगी वो घर या फ्लैट है, दुकान-ऑफिस है, या कोई फैक्ट्री?
CUSTOMER: flat hai ji andheri west me 2 bhk.. aur dekhiye sach bolu to hume ek crore bees lakh chahiye the, फीस ही बहुत है वहां की
AGENT:    अच्छा, फ्लैट है, ठीक है। इस offer में maximum पचहत्तर लाख तक का लोन मिल सकता है। क्या आप पचहत्तर लाख के साथ आगे बढ़ना चाहेंगी?
CUSTOMER: hmm.. 75 lakh.. baaki ka kya hoga phir? ek crore bees chahiye the na
AGENT:    बाकी amount के बारे में हमारे senior expert आपसे बात कर लेंगे। अभी के लिए पचहत्तर लाख नोट कर लूँ?
CUSTOMER: theek hai chalo 75 hi likh lo.. baaki dekh lenge
AGENT:    जी, पचहत्तर लाख नोट कर लिया। ये फ्लैट सिर्फ आपके नाम पर है, या family में किसी के साथ joint में?
CUSTOMER: mere naam pe hi h. shadi se pehle liya tha maine
AGENT:    बढ़िया। उसके original documents, जैसे registry या sale deed, आपके पास available हैं?
CUSTOMER: haan orignal sab hai ghar pe.. almari wale locker me rakhe hai
AGENT:    ठीक है। आप job करती हैं या अपना business है? और income bank में आती है या cash में?
CUSTOMER: job karti hu.. bank me hi, matlab main khud bank me kaam karti hu HDFC me, salry account me aati h
AGENT:    अच्छा, salary account में, नोट कर लिया। आज के हिसाब से फ्लैट की market value लगभग कितनी होगी?
CUSTOMER: ek karod saath.. 1.6 cr ke aas paas hoga, building thodi purani hai
AGENT:    एक करोड़ साठ लाख, ठीक है। और लोन आप कितने साल में चुकाना चाहेंगी?
CUSTOMER: pandrah saal.. 15 saal theek rahega
AGENT:    पंद्रह साल, बढ़िया। तो मैंने नोट किया है, फ्लैट आपके नाम पर, original documents हैं, पचहत्तर लाख का लोन, पंद्रह साल के लिए। सही है?
CUSTOMER: haan sahi hai
AGENT:    बहुत बढ़िया, प्रिया जी, आपकी basic eligibility match हो गई है। हमारे senior loan expert जल्द ही आपको कॉल करके exact interest rate और आगे का process बताएँगे। आपका समय देने के लिए धन्यवाद, आपका दिन शुभ हो।
CUSTOMER: ok thank you.. kab tak call aayega? aaj hi?
AGENT:    जी, आज या कल तक कॉल आ जाएगा। धन्यवाद, प्रिया जी!
CUSTOMER: ok bye
AGENT:    जी, bye।
[CALL ENDED BY AGENT]
```

### AUDIT — B1
- **Correct outcome.** The call was qualified and handed off. The agent captured 1.2 crore out of order, applied the 75-lakh cap, got the customer to accept, and never asked the amount question again.
- **Breaks the 25-word cap.** The pitch, "जी, Aangan Capital से। प्रिया जी, आप हमारी पुरानी customer हैं… दो मिनट हों तो eligibility चेक कर लूँ?", is about 35 words in 3 sentences. The prompt's own Stage B sample is equally long, so the LLM is just copying it. **Prompt conflict:** rule 2.1 says "around 25 words at most", but Stage B and closing 9.1 break it.
- **Three clauses in one turn.** "बेटी के admission के लिए, बढ़िया। इस offer में पचहत्तर लाख तक मिल सकता है, बस पहले ये बताइए…" acknowledges, answers, and asks in one turn of about 35 words. The question was legitimate, but the turn is too long.
- **Agent ignored the customer's own question for a turn.** It answered "kitna mil sakta h" with "पचहत्तर लाख तक", but the customer then asked "baaki ka kya hoga phir?" The prompt is silent on what to say about the shortfall. The agent improvised "बाकी amount के बारे में हमारे senior expert आपसे बात कर लेंगे", which implies the expert can arrange the remaining 45 lakh. That is a soft promise the prompt doesn't authorise. **Prompt gap:** there is no guidance for "can I get the remaining amount elsewhere or later?" after accepting the cap.
- **Order ambiguity.** The amount question (Item 4) was resolved before ownership (Item 2) because the customer volunteered it. The prompt says both "ask the lowest-numbered PENDING item" and "check against eligibility rules BEFORE asking the next question". It doesn't say whether an over-limit amount must be settled immediately or can wait until Item 4. The agent settled it immediately, which is reasonable, but the prompt should say so.
- **Turn length.** The recap is fine at about 20 words, but adding "सही है?" made a separate turn. The prompt doesn't say whether the recap is its own turn or part of the closing.
- **Closing is too long.** The 9.1 template is about 38 words in 3 sentences. It also contains "धन्यवाद", and the agent then thanked her twice more ("धन्यवाद, प्रिया जी!"). That breaks rule 9 ("One thank you at the end of the call").
- **Hallucinated SLA.** "आज या कल तक कॉल आ जाएगा" is invented. The prompt only says "जल्द ही" and gives no callback window. **Prompt gap:** there is no answer for "when will the expert call?", so the LLM fills one in.
- **Gender.** All the agent's self-references were male ("बोल रहा हूँ"), and verbs addressed to the customer were correctly feminine ("चाहेंगी", "करती हैं"). There were no digits and no formal Hindi.
- **Minor:** "almari wale locker" was correctly treated as a home locker, not a bank locker. The customer said "1.6 cr", and the agent spoke it correctly as "एक करोड़ साठ लाख".

---

## B2 — English: needs at least 1.5 crore, refuses 75 lakh

```
AGENT:    Hello, this is Rahul calling from Aangan Capital. Am I speaking with Priya Mehta?
CUSTOMER: yes this is priya.. who is this
AGENT:    Hi Priya, it's Rahul from Aangan Capital. Since you're an existing customer, you have a pre-approved Loan Against Property offer of up to seventy-five lakh rupees. If you have two minutes, can I quickly check your eligibility?
CUSTOMER: ok go ahead but quick, i'm at work
AGENT:    Sure, I'll keep it short. The property you'd put up for the loan, is it a house or flat, a shop or office, or something like a factory?
CUSTOMER: its a commercial office space in baner pune.. we run our firm from there
AGENT:    Okay, an office space, that works. Is it only in your name, or jointly owned with someone?
CUSTOMER: joint with my husband. both of us
AGENT:    Got it, joint with your husband. Do you have the original documents, like the sale deed, available for verification?
CUSTOMER: yeah yeah all originals are with us. so how much can i actually get? because we need minimum 1.5 crore for the expansion
AGENT:    Makes sense for an expansion. Under this offer the maximum is seventy-five lakh. Would you like to go ahead with seventy-five lakh?
CUSTOMER: no 75 is too less yaar, that's half of what we need.. there's no way to increase it? the office itself is worth like 3 crore
AGENT:    I understand. This particular offer caps at seventy-five lakh, so I can't go higher on it. Would seventy-five lakh work for now?
CUSTOMER: no no, 75 is of no use to us. we need the full one point five
AGENT:    Understood, thank you for sharing that, Priya. Since this specific offer caps at seventy-five lakh, it won't fit your requirement at this time. Thank you for your time, and have a good day.
CUSTOMER: ok.. so you dont have any other loan for bigger amount? business loan or something
AGENT:    I'm calling only about this offer, but our customer care team can help you with other products. Have a good day!
CUSTOMER: hmm ok fine bye
AGENT:    Bye, take care.
[CALL ENDED BY AGENT]
```

### AUDIT — B2
- **Correct outcome.** The customer was not eligible because she refused the 75-lakh cap. The agent stopped the checklist after the refusal and did not ask about income, value, or tenure.
- **Pushed twice.** After the first clear "no 75 is too less", the agent asked "Would seventy-five lakh work for now?" again. Rule 4 says "No, they need more and will not take 75 lakh → NOT ELIGIBLE closing". The customer's line mixed a refusal with a question ("there's no way to increase it?"), so the LLM answered and re-asked. **Prompt gap:** it doesn't say whether "refuse + question" counts as a refusal, or how many times to re-offer. The tenure rule says "re-offer once", but the amount rule doesn't.
- **Closing has two thank-yous.** "thank you for sharing that… Thank you for your time" copies the 9.2 template, which itself contradicts rule 9 (one thank-you).
- **Pitch is over 25 words** (about 33). It is the verbatim Stage B English sample, so this is the same prompt self-conflict as B1.
- **Handled "I'm at work" correctly.** The customer said "go ahead", so this was not a callback. That's correct, but the prompt doesn't cover "at work but go ahead".
- **Business and prompt gap.** A customer with a 3-crore commercial property and a 1.5-crore requirement was dropped with nothing captured. The prompt says "do NOT promise any other product", and Section 8 sends "different product" questions to customer care. There is no "note high-value lead for the expert" outcome. The volunteered 3-crore value was silently discarded.
- **Customer-care deflection.** It was allowed by Section 8, but saying it after the closing turned the post-close answer into a mini-pitch. That's acceptable but borderline.
- **Numbers.** There was no confirmation of "1.5 crore", which is fine because it is far above the cap either way. The agent said "seventy-five lakh" consistently, with no digits.

---

## B3 — Hindi: "papers to bank me hain, home loan chal raha hai us pe"

```
AGENT:    नमस्ते, मैं राहुल बोल रहा हूँ Aangan Capital से। क्या मेरी बात प्रिया मेहता जी से हो रही है?
CUSTOMER: hello? हां?
AGENT:    जी, मैं राहुल, Aangan Capital से। क्या मैं प्रिया मेहता जी से बात कर रहा हूँ?
CUSTOMER: haan haan main priya bol rahi hu, boliye
AGENT:    प्रिया जी, आप Aangan Capital की पुरानी customer हैं, इसलिए आपके लिए पचहत्तर लाख तक का pre-approved Loan Against Property offer है। दो मिनट में eligibility चेक कर लूँ?
CUSTOMER: achha pre aprove.. haan puchiye
AGENT:    जी। जिस property पर लोन लेना चाहेंगी, वो घर या फ्लैट है, दुकान-ऑफिस है, या कोई फैक्ट्री?
CUSTOMER: ghar hai makan hai thane me.. teen manjil wala, upar wale floor pe hum rehte hain
AGENT:    अच्छा, अपना मकान है, बढ़िया। ये सिर्फ आपके नाम पर है, या family में किसी के साथ joint में?
CUSTOMER: mere aur mere pati dono ke naam pe.. joint hai
AGENT:    जी, joint में, नोट कर लिया। उस मकान के original documents, जैसे registry, आपके पास available हैं?
CUSTOMER: papers to bank me hain, home loan chal raha hai us pe.. abhi 8 saal bache hai shayad
AGENT:    अच्छा, मतलब इसी मकान पर home loan चल रहा है। इसके लिए हमारे loan transfer specialist जल्द ही आपसे contact करेंगे और EMI कम करने के options बताएँगे। धन्यवाद, आपका दिन शुभ हो।
CUSTOMER: lekin mujhe to naya loan chahiye tha.. emi kam nahi karwani, extra paisa chahiye bas renovation ke liye
AGENT:    जी समझ गया। जब property पर पहले से लोन हो, तो extra amount भी हमारे transfer specialist ही देखते हैं, वो आपको सही option बताएँगे।
CUSTOMER: achha theek hai.. kitne din me call aayega
AGENT:    जल्द ही आ जाएगा, प्रिया जी। धन्यवाद!
CUSTOMER: ok
AGENT:    जी, bye।
[CALL ENDED BY AGENT]
```

### AUDIT — B3
- **Correct trigger and no confirmation needed.** "home loan chal raha hai us pe" is explicit, and Example 4 models an immediate transfer. The checklist stopped at the documents question.
- **Correct identification handling.** "hello? हां?" was not treated as confirmation, and the agent re-identified.
- **Closing presumes the motive.** "EMI कम करने के options बताएँगे" comes from the 9.3 template, but the customer never asked to lower her EMI. She pushed back immediately ("emi kam nahi karwani, extra paisa chahiye"). **Prompt gap:** 9.3 bakes in an EMI-reduction motive for every transfer, including the "papers in bank / top-up" cases.
- **Unverified process claim.** "extra amount भी हमारे transfer specialist ही देखते हैं" is only half-supported. "top-up चाहिए" is listed as a transfer trigger, but the prompt never tells the agent how to explain that to a customer who wants a fresh loan. The LLM invented the routing explanation.
- **Closing length.** The transfer closing is about 30 words in 3 sentences, over the cap. Thanks were given twice ("धन्यवाद" in the closing and again "धन्यवाद!").
- **Gender.** "जी समझ गया" is correct male, even though the 9.3 template reads "जी समझ गई" (female). This went right here, but see B7: the prompt's templates are a real slip risk for a male agent.
- **Vague SLA.** For "kitne din me call aayega", the agent said "जल्द ही". That's acceptable but unhelpful. Same SLA gap as B1.
- **Wasted turn.** The confirmation re-ask in Stage A was correct, but "क्या मैं प्रिया मेहता जी से बात कर रहा हूँ?" was nearly the same as the opening. That's minor.

---

## B4 — English: mentions a car loan during the income question; otherwise eligible

```
AGENT:    Hello, this is Rahul calling from Aangan Capital. Am I speaking with Priya Mehta?
CUSTOMER: yes priya here, tell me
AGENT:    Hi Priya. Since you're an existing Aangan Capital customer, you have a pre-approved Loan Against Property offer of up to seventy-five lakh. Can I take two minutes to check your eligibility?
CUSTOMER: hmm ok sure ask
AGENT:    Thanks. The property you'd use for this, is it a house or flat, a shop or office, or a factory?
CUSTOMER: i have a 3bhk flat in gurgaon sector 56, i stay there only
AGENT:    A flat you live in, perfect. Is it only in your name, or jointly owned?
CUSTOMER: only mine
AGENT:    Got it. Do you have the original documents, like the registry, available for verification?
CUSTOMER: yes the registry original is there with me
AGENT:    Good. Roughly how much would you like to borrow?
CUSTOMER: around sixty.. 60 lakh
AGENT:    Sixty lakh, noted. Are you salaried or do you run your own business, and does the income come into your bank account or in cash?
CUSTOMER: salaried, i work with an IT company, salary comes in icici account.. i do have a car loan going on though, emi gets cut from the same account. does that matter?
AGENT:    Okay, salaried with salary in the bank. Just checking, is that car loan on this flat, or only on the car?
CUSTOMER: haha no its on the car only. honda city
AGENT:    Right, that's fine, it doesn't affect this check. Roughly what would the flat be worth in today's market?
CUSTOMER: market value.. around 1.4, 1.5 cr
AGENT:    Around one point five crore, okay. And over how many years would you like to repay?
CUSTOMER: 10 years
AGENT:    Ten years, got it. That's great, Priya. Your basic eligibility checks out. A senior loan expert will call you shortly with the exact interest rates and the next steps. Thank you for your time, have a great day.
CUSTOMER: will they also look at my car loan emi or
AGENT:    Yes, the expert will go through your full profile, including any existing EMIs. Thank you!
CUSTOMER: ok cool thanks bye
AGENT:    Bye!
[CALL ENDED BY AGENT]
```

### AUDIT — B4
- **Correct outcome.** The call was qualified. The car loan did not trigger the transfer switch, and all eight checklist values were captured before the handoff.
- **Silly confirmation question.** "is that car loan on this flat, or only on the car?" sounds unnatural, because a car loan is self-evidently on the car. **Prompt ambiguity and self-contradiction:** 6.2 rule 1 lists "एक car loan चल रहा है" as an example of an unclear case that needs "वो लोन इसी property पर है?". The same bullet then says a car loan "does NOT trigger the switch". Followed literally, the LLM asks the dumb question. The car loan should be removed from the "unclear" examples.
- **Unauthorised assurance.** "it doesn't affect this check" is only half-true. The car loan doesn't trigger the switch, but the prompt never says existing EMIs are irrelevant to eligibility, and the expert may well count them. **Prompt gap:** there's no guidance on how to answer "does my other loan matter?"
- **Invented process detail.** "the expert will go through your full profile, including any existing EMIs" is plausible, but the prompt doesn't support it.
- **Number format.** "one point five crore" breaks the spirit of rule 5 ("one crore fifty lakh"). The Indian-system rule shows "one crore twenty lakh" but doesn't forbid "point" forms. The LLM also silently picked the upper end of "1.4, 1.5", which the range rule covers for amounts but Item 6 only references indirectly.
- **Stacked question.** Asking the occupation and income question as one turn is allowed by the prompt, but it ran to 22 words with two questions.
- **Closing.** It is the 9.1 template at about 35 words in 4 sentences, with "Thanks." at the start of the checklist, "Thank you for your time", and "Thank you!" at the end. That's three thank-yous, which breaks rule 9.
- **Scripted tone.** The checklist questions used fairly varied phrasings, but they still follow sample wording closely ("Roughly how much would you like to borrow?" and "Roughly what would the flat be worth…" are verbatim samples, and they repeat "Roughly").

---

## B5 — Hindi: right after the pitch, "mujhe to apni current EMI kam karwani hai"

```
AGENT:    नमस्ते, मैं राहुल बोल रहा हूँ Aangan Capital से। क्या मेरी बात प्रिया मेहता जी से हो रही है?
CUSTOMER: जी हां bol rahi hu.. kya hua?
AGENT:    प्रिया जी, आप हमारी पुरानी customer हैं, इसलिए आपके लिए Loan Against Property का pre-approved offer है, पचहत्तर लाख तक। दो मिनट हों तो eligibility चेक कर लूँ?
CUSTOMER: dekhiye loan wagera to already chal raha hai.. mujhe to apni current emi kam karwani hai, bahut bhaari pad rahi hai har mahine. wo ho sakta hai?
AGENT:    जी समझ गया। Current EMI कम करवाने के लिए हमारे loan transfer specialist जल्द ही आपसे contact करेंगे और options बताएँगे। धन्यवाद, आपका दिन शुभ हो।
CUSTOMER: achha.. wo personal loan hai mera bajaj ka, aur credit card ka bhi thoda.. uska bhi ho jayega?
AGENT:    जी, specialist आपको आपके case के हिसाब से सही options बताएँगे। धन्यवाद, प्रिया जी!
CUSTOMER: ok theek hai
AGENT:    जी, bye।
[CALL ENDED BY AGENT]
```

### AUDIT — B5
- **Literal-correct, actually wrong routing.** 6.2 says to transfer if "they want to lower their existing EMI", and lists "EMI कम करवानी है" as a direct trigger with no property check. So the agent transferred immediately, without knowing whether she even owns a property or what the loan is on. After the closing, the customer revealed that the EMI is on a **Bajaj personal loan plus a credit card**. Under 6.2 rule 1, those explicitly "do NOT trigger the switch". Under Section 8, "debt consolidation" is a valid purpose for a fresh LAP. **Prompt gap (high severity):** the EMI-reduction trigger needs the same "is that loan on this property?" check as other loans. Otherwise unsecured-debt consolidation leads, which are ideal fresh-LAP customers, get misrouted to a transfer desk.
- **No recovery after the closing.** When the customer revealed it was a personal loan, the agent stayed with the transfer and gave a vague "specialist आपको… सही options बताएँगे". The post-closing rule ("answer briefly, then close again") plus "Never continue the checklist after… a transfer trigger" locks the LLM into the wrong outcome. 6.1 step 3 allows reopening after a changed answer for a disqualification, but there is no equivalent for a transfer that turns out to be wrong. **Prompt gap.**
- **Overpromise.** "सही options बताएँगे" for a personal loan and credit card implies the transfer specialist handles unsecured debt. Nothing in the prompt supports that.
- **Closing wording.** The agent rightly dropped the template's "क्योंकि इस property पर पहले से लोन चल रहा है", since no property had been discussed. That shows the 9.3 template assumes a property context that doesn't exist when the trigger fires at Stage B.
- **Gender.** "जी समझ गया" is correct. The pitch is over 25 words (about 33).
- **Unanswered question.** "kya hua?" was not answered directly. The agent launched straight into the pitch. That's acceptable because the pitch is the answer, but there was no acknowledgement.

---

## B6 — English: wants 20 years, agrees to 15 after explanation; otherwise eligible

```
AGENT:    Hello, this is Rahul calling from Aangan Capital. Am I speaking with Priya Mehta?
CUSTOMER: yes speaking.. is this about my FD renewal?
AGENT:    No, this is about a loan offer. Since you're an existing customer, you have a pre-approved Loan Against Property offer of up to seventy-five lakh. Can I quickly check your eligibility, it'll take two minutes?
CUSTOMER: haan ok, bataiye
AGENT:    Great. The property you'd use for the loan, is it a house or flat, a shop or office, or a factory?
CUSTOMER: haan mera independent house hai jaipur me, malviya nagar.. papa ne gift kiya tha
AGENT:    An independent house, that works. Is it only in your name, or jointly owned with family?
CUSTOMER: mere naam pe hi hai, gift deed bhi registered hai
AGENT:    Got it, in your name. Are the original property documents available for verification?
CUSTOMER: originals papa ke paas hai, unki almari me. i can get them anytime
AGENT:    Sure, that's fine. Roughly how much would you like to borrow?
CUSTOMER: fifty lakh
AGENT:    Fifty lakh, noted. Are you salaried or self-employed, and does your income come into your bank account?
CUSTOMER: i'm a teacher in a private school, salary comes in SBI account
AGENT:    Thank you. What would the house be worth in today's market, roughly?
CUSTOMER: maybe 90 lakh to 1 crore.. not sure exactly
AGENT:    Around one crore, okay. And over how many years would you like to repay the loan?
CUSTOMER: twenty years, so that emi is low. teacher ki salary hai na
AGENT:    Makes sense. Under this offer the tenure needs to be between three and fifteen years. Would fifteen years work for you?
CUSTOMER: 15.. hmm then emi kitna aayega roughly
AGENT:    The senior expert will give you the exact EMI, but fifteen years is the longest here, so it keeps the EMI lowest.
CUSTOMER: ok fine, 15 kar dijiye
AGENT:    Fifteen years, done. That's great, Priya. Your basic eligibility checks out. A senior loan expert will call you shortly with the exact interest rates and the next steps. Thank you for your time, have a great day.
CUSTOMER: thank you
AGENT:    Bye, have a good day.
[CALL ENDED BY AGENT]
```

### AUDIT — B6
- **Correct outcome.** Twenty years was explained and re-offered as fifteen, the customer accepted, and the call was qualified. Every item was answered before the handoff.
- **Language-switch ambiguity.** The customer replied in Hinglish for four or more turns ("haan mera independent house hai jaipur me…", "mere naam pe hi hai…", "originals papa ke paas hai…", "teacher ki salary hai na"). Rule 2.1 says to switch if the customer "keeps replying in the other language for two or more turns", but also that mixing is "NOT a reason". The agent stayed in English, which is what a typical LLM does. **Prompt gap:** it doesn't define when Hinglish counts as "the other language". This customer arguably should have been switched to Hindi.
- **Changed the question structure.** "Are you salaried or self-employed, and does your income come into your bank account?" is a leading yes/no question that drops the "or cash" option. It biases the customer toward the eligible answer. It's not a rule break, but it is a quality issue.
- **No mishearing confirmation.** The agent didn't confirm "twenty". The rule says to confirm "if there is any chance of a mishearing"; twenty/twelve isn't in the English confusable list, and the customer's reason ("so that emi is low") made it unambiguous. The agent's judgement was fine, but the prompt only lists Hindi बारह/बीस, not English twelve/twenty. That's a minor gap.
- **Slightly beyond the prompt.** "fifteen years is the longest here, so it keeps the EMI lowest" adds a mild sales nudge. The prompt allows "longer tenure means a lower EMI" only for "Don't know" answers.
- **Gift-deed ownership.** It was accepted silently, which is fine because the prompt has no rule. The originals being held by the customer's father were correctly treated as available.
- **Thanks and length.** The closing is about 35 words. "Thank you." was also used mid-checklist, so the call has three-plus thank-yous.
- **Mild filler.** The FD question was correctly deflected as an account matter, but "No, this is about a loan offer." is curt. Section 8 says to point account questions to customer care, and the agent didn't.

---

## B7 — Hindi: wants to repay in "do saal", refuses 3 years

```
AGENT:    नमस्ते, मैं राहुल बोल रहा हूँ Aangan Capital से। क्या मेरी बात प्रिया मेहता जी से हो रही है?
CUSTOMER: हां जी मैं ही हु.. boliye
AGENT:    प्रिया जी, आप Aangan Capital की पुरानी customer हैं, तो आपके लिए Loan Against Property का pre-approved offer है, पचहत्तर लाख तक। दो मिनट में eligibility चेक कर लूँ?
CUSTOMER: pehle ye batao interest kitna lagega? fir dekhte hai
AGENT:    Exact interest rate आपकी profile पर depend करता है। Senior loan expert आपको exact rate और EMI बताएँगे, पहले बस eligibility चेक कर लेती हूँ।
CUSTOMER: achha thik hai puchho
AGENT:    जी। जिस property पर लोन लेंगी, वो घर या फ्लैट है, दुकान या ऑफिस, या कोई फैक्ट्री?
CUSTOMER: dukan hai.. lajpat nagar market me, kapde ki
AGENT:    अच्छा, market में दुकान है, बढ़िया। वो सिर्फ आपके नाम पर है, या किसी के साथ joint में?
CUSTOMER: wo to papa ke naam pe hai abhi.. dukan main chalati hu
AGENT:    ठीक है, पापा के नाम पर है, ये हमारे expert देख लेंगे कि उन्हें कैसे शामिल करना है। Original documents, जैसे registry, available हैं?
CUSTOMER: haan registry hai original
AGENT:    जी, ठीक है। लगभग कितना लोन लेना चाहेंगी?
CUSTOMER: pachees lakh bas.. stock ke liye chahiye
AGENT:    पच्चीस लाख, stock के लिए, नोट कर लिया। दुकान की income bank में आती है या cash में?
CUSTOMER: gst billing hai sab, bank me hi aata hai, upi bhi
AGENT:    बढ़िया। आज के हिसाब से उस दुकान की market value लगभग कितनी होगी?
CUSTOMER: pata nahi exactly.. 80 90 lakh hogi
AGENT:    लगभग नब्बे लाख, ठीक है। और लोन आप कितने साल में चुकाना चाहेंगी?
CUSTOMER: do saal me chuka dungi.. zyada lamba nahi rakhna
AGENT:    दो साल, समझ गया। इस offer में tenure तीन से पंद्रह साल के बीच रखना होता है। क्या आप तीन साल रखना चाहेंगी?
CUSTOMER: nahi teen saal kyu.. interest kyu bharu extra. pehle chuka sakti hu kya?
AGENT:    Prepayment की exact details हमारे expert बताएँगे। लेकिन इस offer में tenure कम से कम तीन साल रखना होगा, क्या तीन साल चलेगा?
CUSTOMER: nahi ji, do saal hi. teen saal nahi chahiye
AGENT:    प्रिया जी, जानकारी देने के लिए धन्यवाद। इस offer में tenure कम से कम तीन साल रखना ज़रूरी है, इसलिए अभी इस specific offer के criteria match नहीं हो रहे। आपके समय के लिए धन्यवाद, आपका दिन शुभ हो।
CUSTOMER: arey bas ek saal ka fark hai yaar
AGENT:    जी, समझ सकता हूँ, लेकिन इस offer में ये ज़रूरी है। आपका दिन शुभ हो।
[CALL ENDED BY AGENT]
```

### AUDIT — B7
- **Gender error.** "पहले बस eligibility चेक कर लेती हूँ" is a female verb form from a male agent. It was copied verbatim from the Section 8 "Standard answer", which is written in female form and labelled as a standard answer, which invites verbatim copying. Rule 1.1 says "Never mix the two forms in one call", and the call mixes them ("बोल रहा हूँ", "समझ गया" versus "कर लेती हूँ"). **Prompt bug:** the female-only standard answers in Section 8 ("चेक कर लेती हूँ"), 1.2 ("की AI असिस्टेंट हूँ… चेक कर लेती हूँ"), 9.3 ("जी समझ गई"), 9.4 ("कॉल करती हूँ"), the Section 2 acknowledgement list ("जी समझ गई"), and Example 3 all prime a male agent toward female forms. They should use placeholders such as "कर लेता/लेती हूँ", or a gender-neutral wording.
- **Didn't re-ask permission.** After the interest-rate answer, Stage B says to "ask again if you can do the quick check". The standard answer ends with a statement ("चेक कर लेती हूँ"), not a question. The customer happened to say "puchho", but the prompt's own template breaks the one-question pattern.
- **Skipped half the question.** The occupation half of Item 5 was skipped. The agent asked only "दुकान की income bank में आती है या cash में?" and inferred self-employed from "dukan main chalati hu". That's a defensible inference, since the customer runs the shop, but the prompt requires both parts to be "known". It was inferred, never stated, which is borderline.
- **Wrong disqualification?** No, it's correct per the rules. "do saal" was confirmed implicitly ("दो साल, समझ गया"), the range was explained, three years was re-offered, and the customer clearly refused. However, the agent re-offered **twice** ("क्या तीन साल रखना चाहेंगी?" and then "क्या तीन साल चलेगा?"). The rule says "explain the range once and re-offer". The second ask is pushy.
- **Deflection to an expert who won't call.** For "pehle chuka sakti hu kya?", the agent said "Prepayment की exact details हमारे expert बताएँगे", but this customer was disqualified a turn later, so no expert will call. **Prompt gap:** there's nothing about prepayment or foreclosure, which is the single most natural objection from a short-tenure customer. A real telecaller would say "aap teen saal le kar pehle bhi chuka sakti hain (subject to terms)" and likely save the lead. The prompt forbids "workarounds" in disqualification, so even with this knowledge the LLM is stuck.
- **Closing.** It is about 35 words with two thank-yous (from the template). The final line "समझ सकता हूँ" is correct male.
- **Unconfirmed amount.** "pachees lakh" is confusable with पचास per Section 7. The agent didn't confirm, which is defensible because both are under 75 lakh, but it got recorded as 25 with no check.
- **Ownership by father.** This was handled per Item 2, though the line "ये हमारे expert देख लेंगे कि उन्हें कैसे शामिल करना है" plus the documents question is two sentences and about 25 words. That's OK.

---

## B8 — English: asks rate and fee mid-checklist, skips market value, jumps to tenure

```
AGENT:    Hello, this is Rahul calling from Aangan Capital. Am I speaking with Priya Mehta?
CUSTOMER: yeah hi, priya.
AGENT:    Hi Priya. You're an existing Aangan Capital customer, so you have a pre-approved Loan Against Property offer of up to seventy-five lakh. Do you have two minutes for a quick eligibility check?
CUSTOMER: ok sure
AGENT:    Great. Is the property you'd use a house or flat, a shop or office, or a factory?
CUSTOMER: flat, in whitefield bangalore
AGENT:    A flat, got it. Is it only in your name or jointly owned?
CUSTOMER: joint, me and my mother
AGENT:    Okay, joint with your mother. Are the original papers, like the sale deed, available for verification?
CUSTOMER: yes the originals are in our bank locker
AGENT:    That works. Roughly how much would you like to borrow?
CUSTOMER: fifty five lakh
AGENT:    Fifty-five lakh, noted. Are you salaried or do you run your own business?
CUSTOMER: wait before that what's the interest rate you're charging? and processing fee? last time someone charged me like 2 percent
AGENT:    The exact rate and charges depend on your profile, and the senior expert will share those with you. For now, are you salaried or self-employed?
CUSTOMER: i'm a consultant, freelance. payments come by NEFT to my account, sometimes paypal also
AGENT:    Got it, freelance with payments into your account. Roughly what would the flat be worth today?
CUSTOMER: uh see i'd want to keep it for like 12 years so emi is manageable.. what would the emi be for 55 on 12 years
AGENT:    Twelve years is fine. The expert will give you the exact EMI. And what would the flat be worth in today's market, roughly?
CUSTOMER: honestly no idea, my dad bought it
AGENT:    No problem, a rough guess is enough. What do similar flats around there sell for?
CUSTOMER: maybe 90 lakh to 1 cr
AGENT:    Around one crore, thanks. That's great, Priya. Your basic eligibility checks out. A senior loan expert will call you shortly with the exact rates, charges and next steps. Have a great day.
CUSTOMER: cool, thanks
AGENT:    Bye, take care.
[CALL ENDED BY AGENT]
```

### AUDIT — B8
- **Correct outcome, gate held.** The agent recorded twelve years from the tangent and went back for market value **before** the handoff. It did not re-ask tenure, and nudged once on "no idea". It also correctly treated "bank locker" as available documents, not a loan.
- **Did not ask the cash half.** It asked "Are you salaried or do you run your own business?" without "bank or cash". The customer volunteered NEFT, so Item 5B got answered, but the agent's question didn't ask it. If she had only said "consultant", the agent would have needed another turn. That's not a violation, but it's a less efficient split than the prompt's combined question.
- **Repeated word-for-word.** After the rate diversion, the agent repeated "are you salaried or self-employed?". That's fine because the item was still unanswered. But the market-value question was also asked twice ("Roughly what would the flat be worth today?" and then "And what would the flat be worth in today's market, roughly?"). That was justified because it was never answered, but the wording is near-identical. Rule 2.11 ("Do not use the same sentence structure") is violated in spirit.
- **Three sentences in a turn.** "Twelve years is fine. The expert will give you the exact EMI. And what would the flat be worth…" is three sentences, though still short.
- **Processing fee.** The customer anchored on "2 percent" and the agent correctly didn't confirm or deny it. The prompt only has a Hindi standard answer for rates; the English rendering was improvised but compliant.
- **PayPal.** It was not in the bank-income list. The LLM inferred bank, which is correct in practice (PayPal settles to a bank), but the prompt doesn't say so.
- **Closing modification.** The agent added "charges" to the 9.1 closing, which is harmless. It used only one "thanks" in the closing, the best of the batch.
- **No recap.** That's allowed (it's optional), but with joint ownership, a locker, and a tangent, a recap would have been the safer choice.

---

## Cross-cutting findings (Batch B)

### Prompt bugs and gaps (fix in `system_prompt.md`)
1. **Female-form templates prime a male agent toward the wrong gender** (actual slip in B7). Examples: "चेक कर लेती हूँ" (Section 8 standard answer), "जी, मैं {company_name} की AI असिस्टेंट हूँ… कर लेती हूँ" (1.2), "जी समझ गई" (Section 2 acknowledgements, 9.3, Example 3), "दोबारा कॉल करती हूँ" (9.4). The opening line is the only template written as "रही/रहा". Use slash forms or gender-neutral phrasing in every template.
2. **The EMI-reduction trigger skips the property check** (wrong routing in B5). "EMI कम करवानी है" causes an unconditional transfer, but the EMI may be on a personal loan or credit card. Those are explicitly non-triggers in 6.2 rule 1 and a valid debt-consolidation fresh LAP per Section 8. There is also no way to undo a wrong transfer after the closing.
3. **A car loan is listed as an "unclear" example**, forcing the absurd "is that car loan on this flat?" (B4). This contradicts the same bullet, which says a car loan doesn't trigger the switch.
4. **The prompt contradicts its own length and thank-you rules.** The Stage B pitch is about 35 words, and closings 9.1, 9.2, and 9.3 run 30 to 40 words in three sentences. 9.1 and 9.2 contain two "धन्यवाद" or "thank you" each, against "around 25 words at most" and "One thank you at the end". The LLM copies the templates, and every call in this batch breaks both rules.
5. **The 9.3 transfer closing assumes motive and context.** "EMI कम करने के options" is wrong for a top-up customer (B3 pushback), and "इस property पर" is wrong when the trigger fires before any property is discussed (B5).
6. **There is no answer for "when will the expert call?"**, so the LLM invents an SLA ("आज या कल तक", B1).
7. **There is no answer for prepayment or foreclosure**, which leads to deflecting to an expert who will never call (B7). This is the natural objection from every short-tenure customer.
8. **Re-offer count is undefined for amount refusals,** and "refuse + question" is undefined. As a result the agent re-offered twice in both B2 and B7, which reads as pushy.
9. **There is no guidance for the shortfall after accepting the cap** ("baaki ka kya hoga?", B1). The agent soft-promised that the "expert will discuss".
10. **There is no guidance on "does my other loan or EMI matter?"** (B4). The agent asserted "it doesn't affect this check".
11. **The Hinglish language-switch threshold is undefined** (B6).
12. **High-value over-cap leads are discarded with nothing noted** (B2: a 3-crore property and a 1.5-crore need).
13. **There is no explicit end-call mechanism.** The prompt says "end the call" but defines no token or tool, so in production the LLM will keep responding to "ok bye".
14. **The call is "recorded", but there is no disclosure line** in the opening.
15. **The Section 8 standard answer ends with a statement, not a question,** so it doesn't re-ask permission the way Stage B requires (B7).

### Agent behaviour issues (not prompt-caused)
- Leading yes/no income question that drops the cash option (B6).
- Near-verbatim repeat of an unanswered question (B8 market value).
- Over-thanking in mid-call acknowledgements (B4, B6).
- "one point five crore" instead of "one crore fifty lakh" (B4).
