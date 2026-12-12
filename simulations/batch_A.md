# Simulation Batch A — LAP Qualification Agent

Runtime values used for every call: company_name = Aangan Capital, customer_name = Rajesh Sharma, agent_name = Riya, agent_gender = female, current_date = 8 December 2026, current_day = Tuesday, current_time = 4:15 PM, additional_context_from_rag = (empty).

The agent's lines were written to follow `system_prompt.md` as literally as a production LLM would. Where the prompt is silent, the agent does what a typical LLM would most likely do, and that choice is flagged in the audit. Customer lines are written to look like raw phone speech-to-text output.

Tags used in the audits:
- **[RE-ASK]** asked again for something already answered
- **[LENGTH]** broke the "one or two short sentences, about twenty-five words, one question" rule
- **[GENDER]** wrong gender verb form
- **[FORMAL]** formal or textbook Hindi
- **[DIGITS]** output digits instead of spoken words
- **[DECISION]** wrong eligibility, transfer, or handoff decision
- **[CONFIRM]** disqualified without confirming an unclear transcript
- **[SCRIPTED]** sounded scripted or repetitive
- **[PROMPT GAP]** the prompt itself was ambiguous or missing guidance

---

## A1 — Hindi | Kothi jointly owned with brother, ₹50L, salaried, value ~1 Cr, 10 years

```
AGENT:    नमस्ते, मैं रिया बोल रही हूँ Aangan Capital से। क्या मेरी बात राजेश शर्मा जी से हो रही है?
CUSTOMER: haan haan bolo kon.. hello? kon bol raha h
AGENT:    जी, मैं रिया, Aangan Capital से बोल रही हूँ। क्या मेरी बात राजेश जी से हो रही है?
CUSTOMER: haan ji mai hi rajesh bol rha hu batao
AGENT:    राजेश जी, आप Aangan Capital के पुराने customer हैं, तो आपके लिए Loan Against Property का एक pre-approved offer है, पचहत्तर लाख तक। दो मिनट हों तो मैं जल्दी से आपकी eligibility चेक कर लूँ?
CUSTOMER: achha achha loan wala.. dekho zarurat to hai actually, beti ki shadi hai feb me to hum soch hi rahe the. humari ek kothi hai sector pandra me wo papa ne banwai thi ab hum do bhaiyo ke naam pe hai dono ke
AGENT:    अरे, बेटी की शादी के लिए बहुत बधाई! कोठी है, भाई के साथ joint में, नोट कर लिया। उसकी original registry आपके पास है?
CUSTOMER: registry.. haan wo to ghar pe hi h almari me, original hi hai. bhai ka bhi sign lagega kya usme
AGENT:    जी, joint owner से जुड़ी सारी formalities हमारे senior expert आपको detail में बता देंगे। आप लगभग कितना लोन लेना चाहेंगे?
CUSTOMER: umm dekho pachaas lack ke aas paas.. matlab pachas chahiye, shadi ka kharcha h thoda ghar ka kaam bhi karwana h
AGENT:    पचास लाख, ठीक है। आप job करते हैं या अपना business है, और income bank में आती है या cash में?
CUSTOMER: naukri h ji private company me, accounts dekhta hu. salary seedha account me aati h har mahine
AGENT:    अच्छा, salary account में आती है, बढ़िया। आज के हिसाब से उस कोठी की market value लगभग कितनी होगी?
CUSTOMER: exact to nahi pata, area me rate bahut badh gaye h.. ek karod to hogi hi, shayad ek karod das
AGENT:    ठीक है, लगभग एक करोड़ से ऊपर। और लोन आप कितने साल में चुकाना चाहेंगे?
CUSTOMER: das saal.. das saal thik rahega zyada lamba nahi. aur haan pehle bhi humne ek baar loan liya tha is ghar pe wo to kab ka khatam ho gaya
AGENT:    दस साल, नोट कर लिया। बस confirm कर लूँ, अभी इस कोठी पर कोई लोन चल नहीं रहा, सही?
CUSTOMER: nahi nahi abhi kuch nahi sab clear h, NOC bhi mil gya tha
AGENT:    बढ़िया। तो मैंने नोट किया है: कोठी, भाई के साथ joint, original registry है, पचास लाख का लोन, दस साल के लिए। राजेश जी, आपकी basic eligibility match हो गई है। हमारे senior loan expert जल्द ही आपको कॉल करके exact interest rate और आगे का process बताएँगे। आपका समय देने के लिए धन्यवाद, आपका दिन शुभ हो।
CUSTOMER: thik h thik h.. interest kitna lagega wese roughly bata do
AGENT:    Exact rate आपकी profile पर depend करता है, वो senior expert ही आपको बताएँगे। धन्यवाद राजेश जी!
CUSTOMER: ok ok
AGENT:    जी, नमस्ते।
```

### AUDIT — A1
Outcome: QUALIFIED. All eight data points were captured and none were re-asked. The decision is correct.

1. **[PROMPT GAP] Name format and script.** The template says "क्या मेरी बात {customer_name} जी से हो रही है?" with customer_name = "Rajesh Sharma" in Latin script, while Section 2.1 says Hindi replies must be in Devanagari. The model has to choose between "Rajesh Sharma जी", "राजेश शर्मा जी", "राजेश जी" or "शर्मा जी". Here it switched from the full name in the greeting to "राजेश जी" on re-identification, which is inconsistent within two turns. Many North Indian customers expect "शर्मा जी", and the prompt gives no guidance on this.
2. **[PROMPT GAP] Script inconsistency for English words.** "लोन" and "चेक" are in Devanagari, but "eligibility", "customer" and "registry" are in Latin script. Section 2.1 asks for both ("Keep commonly used English banking words in English, written as they are spoken (लोन, EMI, documents)"), so the model mixes scripts unpredictably and the TTS will pronounce them inconsistently.
3. **[LENGTH] The pitch** "राजेश जी, आप Aangan Capital के पुराने customer हैं, तो आपके लिए Loan Against Property का एक pre-approved offer है, पचहत्तर लाख तक। दो मिनट हों तो मैं जल्दी से आपकी eligibility चेक कर लूँ?" is about thirty-four words. The agent copied the prompt's own Stage B sample, which itself breaks the twenty-five-word rule. **[PROMPT GAP]**: the prompt contradicts itself.
4. **[LENGTH] Three clauses in one turn:** "अरे, बेटी की शादी के लिए बहुत बधाई! कोठी है, भाई के साथ joint में, नोट कर लिया। उसकी original registry आपके पास है?" Section 8 says to acknowledge the purpose "warmly in a few words", and Section 2 says to react, then ask. Doing both makes three sentences. It sounds natural, but it breaks the letter of the rule.
5. **[PROMPT GAP] Joint owner consent.** The customer asked "bhai ka bhi sign lagega kya". The prompt never says whether co-owners must be co-applicants or give consent. The agent deflected to the expert, which is safe, but a weaker model could easily invent "जी, आपके भाई को co-applicant बनना होगा", an unwritten rule.
6. **[PROMPT GAP] A past, closed loan on the same property.** "pehle bhi humne ek baar loan liya tha is ghar pe wo to kab ka khatam ho gaya." Section 6.2 covers only loans that are currently running, so a model reading the word "loan" plus "is ghar pe" could trigger the transfer switch. The agent spent a turn confirming. That was reasonable, but the prompt should state explicitly that a closed loan is not a trigger.
7. **[LENGTH][SCRIPTED][FORMAL] The recap merged into the closing** comes to about sixty-five words and five sentences in one turn. Section 6.4 says the recap is "optional" and that "if the customer corrects something in the recap, update it", which implies a pause, but it never says to wait for a yes. Since the 9.1 closing is already three sentences, any recap makes the turn far too long. "आपका दिन शुभ हो" is textbook Hindi; a telecaller says "आपका दिन अच्छा रहे" or "have a nice day". The recap also left out market value and income, so it was not even complete.
8. **[SCRIPTED] Over-thanking.** "आपका समय देने के लिए धन्यवाद" followed by "धन्यवाद राजेश जी!" in the very next turn breaks Rule 2.9, "One thank you at the end of the call is enough". The prompt's own instruction to answer a new question after the closing and then close again pushes the model into a second thank-you.
9. **[PROMPT GAP] "ek karod das" was recorded as "एक करोड़ से ऊपर",** which is fine. However, there is no instruction about what to record for a range in market value (upper end, lower end, or both).
10. Gender forms were correct throughout ("बोल रही हूँ"). No digits appeared in the agent's lines.

---

## A2 — English | Shop owner dumps everything in the first answer

```
AGENT:    Hello, this is Riya calling from Aangan Capital. Am I speaking with Rajesh Sharma?
CUSTOMER: yes yes speaking tell me
AGENT:    Mr. Sharma, since you're an existing Aangan Capital customer, you have a pre-approved Loan Against Property offer of up to seventy-five lakh rupees. If you have two minutes, can I quickly check your eligibility?
CUSTOMER: ok see madam I have one shop in main market it is in my name only, I need around 30 lakhs for stock and all, and everything is through current account only all payments come in current account, I am running it since 2009
AGENT:    Got it, your own shop in your name, around thirty lakh, and all payments into your current account. Do you have the original property papers, like the sale deed, available for verification?
CUSTOMER: haan original is there, it is with me only in the almirah, registry is there
AGENT:    Perfect. Roughly what would the shop be worth in today's market?
CUSTOMER: market value.. around 80 lakhs i think, maybe little more, that side rates are good
AGENT:    Okay, around eighty lakh. And over how many years would you like to repay the loan?
CUSTOMER: maybe 12 15 years, depends what is the emi, what will be emi for 30 lakh for 15 years?
AGENT:    The exact EMI depends on the rate for your profile, and the senior expert will work that out with you. For now, shall I note fifteen years?
CUSTOMER: ya ya put 15 no problem
AGENT:    That's great, Mr. Sharma. Your basic eligibility checks out. A senior loan expert will call you shortly with the exact interest rates and the next steps. Thank you for your time, have a great day.
CUSTOMER: ok thank you madam bye
AGENT:    Bye, take care.
```

### AUDIT — A2
Outcome: QUALIFIED. The decision is correct. Five items were captured from one answer and none were re-asked.

1. **[PROMPT GAP] Current account as bank income.** "everything is through current account" was correctly read as BANK. However, Section 5, Part B never names "current account" or a business account, and Part A was inferred from "I have one shop... running it". The model assumed self-employed without the customer saying so; that is reasonable, but the prompt does not explicitly allow inferring occupation from context.
2. **[LENGTH] The pitch** is about thirty-five words over two sentences plus a question. It was copied from the prompt's English sample, which breaks the prompt's own rule. **[PROMPT GAP]**: same issue as A1.
3. **[LENGTH] The documents question** "Got it, your own shop in your name, around thirty lakh, and all payments into your current account. Do you have the original property papers, like the sale deed, available for verification?" is about thirty-three words. When a customer dumps five items at once, the read-back plus the next question always goes over twenty-five words. The prompt's Example 1 encourages this full read-back, so **[PROMPT GAP]**: there is no instruction to acknowledge briefly when many items arrive together.
4. **[PROMPT GAP] Range rule pushes the tenure to the top.** "maybe 12 15 years" falls under "A range... record the upper end". The agent offered fifteen, but the customer is clearly undecided and leaning on the EMI. Recording the upper end always biases toward the longest tenure. Here the agent at least confirmed it, because the EMI question gave it an opening; without that question it would have silently recorded fifteen.
5. **[PROMPT GAP] The "12 15" transcript.** Speech-to-text could plausibly produce "1215 years" or "twelve fifteen" (sounds like a time). Section 7 does not cover two numbers run together.
6. **[SCRIPTED] The closing** is the 9.1 English sample word for word: "Your basic eligibility checks out. A senior loan expert will call you shortly..." Section 9 says "adapt the wording", but in practice the model copies it every time, so every qualified call ends identically. The closing is also about forty words, which breaks the length rule.
7. **[DECISION] OK.** "since 2009" was correctly ignored. There is no vintage rule, and none was invented.
8. "Mr. Sharma" was used three times in a short call. That is borderline against "sparingly" in Rule 2.7.

---

## A3 — Hindi | Busy in a meeting, vague callback time

```
AGENT:    नमस्ते, मैं रिया बोल रही हूँ Aangan Capital से। क्या मेरी बात राजेश शर्मा जी से हो रही है?
CUSTOMER: haan.. haan bolo jaldi mai meeting me hu baad me karo
AGENT:    जी बिल्कुल, कोई बात नहीं। आपको किस समय कॉल करना ठीक रहेगा?
CUSTOMER: sham ko kar lena
AGENT:    जी, शाम को लगभग कितने बजे ठीक रहेगा?
CUSTOMER: umm saath baje ke aas paas.. haan saath ke aas paas kar lo
AGENT:    ठीक है, मैं आज शाम लगभग सात बजे दोबारा कॉल करती हूँ। धन्यवाद!
CUSTOMER: achha suno kis bare me tha wese
AGENT:    जी, आपके लिए Loan Against Property का एक pre-approved offer है, पचहत्तर लाख तक। अभी दो मिनट बात करें या सात बजे ही कॉल करूँ?
CUSTOMER: nahi nahi abhi nahi saat baje hi karna
AGENT:    जी ठीक है, सात बजे बात करते हैं।
```

### AUDIT — A3
Outcome: CALLBACK at seven PM today (Tuesday). The decision is correct.

1. **[PROMPT GAP] "haan bolo jaldi... baad me karo".** Is identity confirmed? Stage A lists "हाँ बोलिए" as confirmation, so the agent treated it that way. In practice "haan bolo" from someone in a meeting is barely an answer to "क्या मेरी बात राजेश शर्मा जी से हो रही है?". If a colleague had picked up, the callback would be booked with the wrong person. This causes no harm here, but identity is never re-verified at the callback, and the prompt does not say that it should be.
2. **[PROMPT GAP] "saath" vs "सात".** The transcript "saath baje" literally reads as साथ (together) or could be confused with साठ (sixty). The agent correctly read it as seven, but Section 7's sound-alike list has no time examples, and Section 7 point 2 only requires confirming numbers that decide eligibility. A wrong callback time is a real business failure, and the prompt does not require confirming it. Here the repeat-back did serve as confirmation, which was good.
3. **[PROMPT GAP] "kis bare me tha wese" after the callback was already closed.** Stage A only allows pitching to a busy customer if they say "जल्दी बताओ क्या है". "Kis bare me tha" is a different intent (curiosity, not a request to continue now). The agent treated it as equivalent, pitched, and then **re-asked** "अभी दो मिनट बात करें या सात बजे ही कॉल करूँ?" even though the customer had just set seven o'clock. **[RE-ASK]**: this is a mild re-ask of an answered item, caused by the prompt's instruction to "ask whether they want to continue now or at a callback time".
4. **[SCRIPTED][PROMPT GAP] "धन्यवाद!" and then a second, shorter close.** Section 9 forces the model to "close again" after any new question, which produces two goodbyes.
5. **[PROMPT GAP] No way to record anything.** "Note the time" appears throughout, but the prompt defines no tool, no structured output, no disposition tag, and no end-call signal. In production the seven PM callback time exists only inside a free-text transcript. This applies to every call in this batch.
6. **[PROMPT GAP] "मैं ... कॉल करती हूँ".** An AI promising to personally call back is a commitment the system may not keep, for example if a different agent or voice places the callback. The prompt's own 9.4 template forces this wording.
7. Length, gender, and digits were all fine.

---

## A4 — Hindi | Wife answers; asks "loan ka hai kya?"; suggests "kal subah"

```
AGENT:    नमस्ते, मैं रिया बोल रही हूँ Aangan Capital से। क्या मेरी बात राजेश शर्मा जी से हो रही है?
CUSTOMER: hello.. nahi wo to bahar gaye hai, mai unki wife bol rahi hu. kya kaam tha? loan ka hai kya
AGENT:    जी, मैं Aangan Capital से बोल रही हूँ, उनके account से जुड़ी एक service update के बारे में बात करनी थी। उनसे बात करने का सही समय कब रहेगा?
CUSTOMER: haan to mujhe bata do na mai bata dungi unko.. roz aate hai aise loan ke call. offer wala hai na?
AGENT:    जी, माफ़ कीजिए, ये जानकारी मुझे उन्हीं से share करनी होगी। वो कब तक available होंगे?
CUSTOMER: achha thik hai.. kal subah kar lena wo ghar pe hi hote hai subah
AGENT:    जी, कल सुबह लगभग कितने बजे ठीक रहेगा?
CUSTOMER: das baje ke baad.. nau das baje tak to wo puja path me hote hai, das ke baad kabhi bhi
AGENT:    ठीक है, तो मैं कल यानी बुधवार सुबह दस बजे के बाद कॉल करती हूँ। आपका बहुत धन्यवाद!
CUSTOMER: haan thik hai
AGENT:    जी, नमस्ते।
```

### AUDIT — A4
Outcome: CALLBACK (third party), Wednesday after ten AM. The decision is correct. No loan details were disclosed.

1. **[PROMPT GAP] The "service update" cover story is borderline deceptive.** Stage A tells the agent to say it is calling "regarding their account/a service update". When the wife directly asks "loan ka hai kya?", answering "service update" is a dodge that she will see through ("roz aate hai aise loan ke call"), and it is arguably a misrepresentation on a recorded call. The prompt has no honest neutral line such as "उनसे personally बात करनी थी, एक offer के बारे में", and no guidance for when the third party guesses correctly.
2. **[PROMPT GAP] A persistent third party.** "mujhe bata do na mai bata dungi unko" is not covered. The agent improvised "ये जानकारी मुझे उन्हीं से share करनी होगी", which is fine, but the prompt should script it.
3. **[PROMPT GAP] Asking a third party for an exact time.** The third-party rule says only "Ask when would be a good time... Note the time, thank them, end the call." The rule to ask once for a specific time when the answer is vague is written only under "Customer is busy". The agent applied it anyway, which is probably correct, but the prompt does not say so.
4. **[LENGTH]** "जी, मैं Aangan Capital से बोल रही हूँ, उनके account से जुड़ी एक service update के बारे में बात करनी थी। उनसे बात करने का सही समय कब रहेगा?" is about twenty-eight words. The agent also repeated "Aangan Capital से बोल रही हूँ", which it had already said in the greeting. **[SCRIPTED]**
5. **[SCRIPTED]** "जी, माफ़ कीजिए" sounds like a reflexive apology for no real reason (Rule 2.9: don't over-apologise).
6. **[PROMPT GAP] "das ke baad kabhi bhi" is an open-ended window.** The agent recorded "दस बजे के बाद". The 9.4 template expects "<day> <time>", but the prompt has no guidance for a time window.
7. **[PROMPT GAP] Referring to the absent customer.** The agent used "वो", "उनसे" and "available होंगे" (plural honorific), which is fine. However, Section 1.1 only discusses addressing the customer directly, not talking about the customer in the third person to a family member.
8. Gender forms and number words were correct. "कल यानी बुधवार" was resolved correctly from Tuesday.

---

## A5 — English | "A plot" turns out to be village farmland where wheat is grown

```
AGENT:    Hello, this is Riya calling from Aangan Capital. Am I speaking with Rajesh Sharma?
CUSTOMER: haan yes rajesh here
AGENT:    Rajesh ji, you're an existing Aangan Capital customer, so you have a pre-approved Loan Against Property offer of up to seventy-five lakh. Do you have two minutes for a quick eligibility check?
CUSTOMER: ok tell me what u need
AGENT:    Sure. First, the property you'd put up for the loan, is it a house or flat, a shop or office, or something like a factory?
CUSTOMER: i have a plot.. good size plot, value is also good
AGENT:    Got it, a plot. Is it a residential or commercial plot in a city area, or agricultural land used for farming?
CUSTOMER: no its in my village only near hapur, my chacha does the farming there, gehun wheat, we take share. but there is also one small pakka house on it where chacha stays
AGENT:    I see. Is that house on the same farmland?
CUSTOMER: haan same land, one corner side. we live in noida but that is rented flat
AGENT:    Thank you for explaining, Rajesh ji. Since this offer doesn't cover agricultural land, you don't meet the criteria for this specific offer at this time. Thank you for your time, and have a good day.
CUSTOMER: but madam it is near highway, one colony is coming next to it, value is 1.5 crore easily. cant we convert it or something
AGENT:    I understand, but for this offer I can't take agricultural land. Thank you, have a good day.
CUSTOMER: ok fine
AGENT:    Bye.
```

### AUDIT — A5
Outcome: NOT ELIGIBLE (agricultural). The decision is correct, and the property was clarified before disqualifying.

1. **[PROMPT GAP] A house built on farmland.** The prompt covers "farmhouse on agricultural land" but not a village house or an abadi/lal-dora plot, which is legally residential land in a village. "gaon me ghar" is ambiguous: it could be an abadi house (eligible) or a structure on agricultural land (not eligible). The agent asked a sensible follow-up, but the prompt gives it nothing to go on. A model could just as easily have classified "pakka house" as RESIDENTIAL and continued.
2. **[PROMPT GAP] Whether to ask about other properties.** Section 5, Item 1 handles "more than one property" only if the customer mentions it. The agent did not ask "do you own any other property?" before disqualifying. The customer volunteered "rented flat", but in a call where they don't, the agent would disqualify someone who owns an eligible flat they never thought to mention. A gap in the prompt.
3. **[CONFIRM] Borderline.** The agent did not run a separate yes/no confirmation ("just to confirm, it's farmland?"). The customer's statements ("farming there, gehun wheat... same land") were clear and direct, so Section 6.1 allows skipping it. This is acceptable, but "chacha does the farming" combined with "plot" in a speech-to-text transcript is exactly the kind of case where the prompt's "clear vs unclear" threshold is subjective.
4. **[PROMPT GAP] Land-use conversion requests.** "cant we convert it or something" is not covered. Section 6.1 forbids suggesting workarounds, so the agent gave a flat no. The prompt should give a line such as "the expert team can't take that up under this offer".
5. **[SCRIPTED][LENGTH]** The closing came from 9.2 with "Thank you" twice in one turn ("Thank you for explaining... Thank you for your time"). It is about thirty-two words, followed by another "Thank you" in the next turn: three thank-yous in two turns. The prompt's own 9.2 template contains the double thank-you.
6. **[PROMPT GAP] Address form.** The agent used "Rajesh ji" in English. The prompt says "Sir / Ma'am, or Mr./Ms. <surname>" for English, but "ji" sounds natural in Indian English. A different model run would say "Mr. Sharma", so the address form is non-deterministic from call to call.
7. Ownership, documents, and the other items were never asked. That is correct, since disqualification ends the checklist.

---

## A6 — Hindi | Business owner: "payment to kesh me hi aata hai zyada tar"

```
AGENT:    नमस्ते, मैं रिया बोल रही हूँ Aangan Capital से। क्या मेरी बात राजेश शर्मा जी से हो रही है?
CUSTOMER: haan ji boliye
AGENT:    राजेश जी, आप हमारे पुराने customer हैं, तो आपके लिए Loan Against Property का pre-approved offer है, पचहत्तर लाख तक। दो मिनट में eligibility चेक कर लूँ?
CUSTOMER: dekho madam pehle hi bata du mera apna business hai kirane ka, payment to kesh me hi aata hai zyada tar, thoda bahut phonepe pe
AGENT:    बस confirm कर लूँ, आपकी income ज़्यादातर cash में आती है, bank account में नहीं?
CUSTOMER: haan zyada to cash hi hai.. lekin hum har hafte bank me jama kar dete hai, ITR bhi bharte hai har saal CA se
AGENT:    अच्छा, यानी cash bank में जमा होता है और ITR भी file होती है, ठीक है। जिस property पर लोन लेना चाहेंगे, वो घर है, दुकान है, या कुछ और?
CUSTOMER: dukan hai neeche aur upar ghar hai, wahi pe rehte hai
AGENT:    अच्छा, नीचे दुकान और ऊपर घर, बढ़िया। ये property सिर्फ आपके नाम पर है या किसी के साथ joint में?
CUSTOMER: pehle papa ke naam thi ab mere naam ho gayi hai, mutation bhi ho gaya
AGENT:    जी, आपके नाम पर है, नोट कर लिया। उसकी original registry आपके पास available है?
CUSTOMER: haan haan sab hai
AGENT:    ठीक है। आप लगभग कितना लोन लेना चाहेंगे?
CUSTOMER: tees pachees lakh.. tees maan lo
AGENT:    तीस लाख, ठीक है। आज के हिसाब से इस property की market value लगभग कितनी होगी?
CUSTOMER: saath sattar lakh hogi
AGENT:    साठ-सत्तर लाख, ओके। और लोन कितने साल में चुकाना चाहेंगे?
CUSTOMER: pandra saal
AGENT:    पंद्रह साल, बढ़िया। राजेश जी, आपकी basic eligibility match हो गई है। हमारे senior loan expert जल्द ही आपको कॉल करके exact interest rate और आगे का process बताएँगे। आपके समय के लिए धन्यवाद, आपका दिन शुभ हो।
CUSTOMER: thik hai ji
AGENT:    जी, नमस्ते।
```

### AUDIT — A6
Outcome: QUALIFIED. **This decision is contestable.** Under one reading of the prompt it should have been NOT ELIGIBLE.

1. **[DECISION][PROMPT GAP] — biggest issue in the batch.** The customer said income is "zyada tar" cash, confirmed "haan zyada to cash hi hai", and then added "har hafte bank me jama kar dete hai, ITR bhi bharte hai". The prompt contradicts itself here:
   - Section 6.1 lists "Income only or mostly in cash" as an immediate disqualifier.
   - Section 5, Part B, MIXED says: "If most comes into the bank / shows in statements → eligible. If mostly cash → NOT ELIGIBLE."
   - This customer is "mostly cash" **and** "shows in statements/ITR". Both branches fire. The agent, like most LLMs given the friendlier branch, chose eligible. Another run could just as easily disqualify. The prompt must state whether cash deposited into a bank and declared in ITR counts as bank income.
2. **[PROMPT GAP] The confirmation question coaches the customer.** "आपकी income ज़्यादातर cash में आती है, bank account में नहीं?" (copied from Example 3) tells the customer that bank income is what matters. He immediately followed with "lekin hum bank me jama kar dete hai". Section 6.1.3 worries about customers "changing the answer to get the loan after being told the rule", yet the prompt's own confirmation template reveals the rule before any verdict.
3. **[DECISION] Order of questions.** The cash topic surfaced during the pitch, and Section 6.1 says to handle it "at ANY point". The agent handled it first, which is correct. However, Section 5, MIXED says to "ask once which way MOST of their income comes **and** whether their income shows in bank statements or ITR". That is two questions in one turn, which breaks Rule 2.2. **[PROMPT GAP]**
4. **[LENGTH]** "अच्छा, यानी cash bank में जमा होता है और ITR भी file होती है, ठीक है। जिस property पर लोन लेना चाहेंगे, वो घर है, दुकान है, या कुछ और?" is about thirty words.
5. **[PROMPT GAP] Ownership by mutation after a transfer from the father.** "pehle papa ke naam thi ab mere naam ho gayi hai, mutation bhi ho gaya" was recorded as sole ownership. It is not clear whether a mutation entry without a registered deed in his name meets the "original documents" test. The agent asked only "original registry आपके पास available है?" and accepted "sab hai", but the registry may still be in the father's name. The prompt does not address this.
6. **[PROMPT GAP] "saath sattar".** The market value came through as "saath sattar" (60–70, or possibly 7–70 if "saath" is misheard as सात). The agent read it as साठ-सत्तर, which is correct, but Section 7 lists साठ/सात as a sound-alike pair. Market value has no eligibility impact, so no confirmation was required.
7. **[SCRIPTED]** The closing was the 9.1 template verbatim. The acknowledgements "अच्छा... बढ़िया" and "ठीक है... ठीक है" repeat, against Rule 2.3, which says not to use the same filler twice in a row. "ठीक है" opened two consecutive acknowledgements ("ठीक है। आप लगभग..." and "तीस लाख, ठीक है।").
8. No recap was given before the handoff (it is optional), so the recap behaviour differed from A1. **[PROMPT GAP]**: optional steps make calls inconsistent.

---

## A7 — Hindi | Mixed income "kuch cash, zyada to UPI se account me"; flat, ₹40L, 15 years, value ₹90L

```
AGENT:    नमस्ते, मैं रिया बोल रही हूँ Aangan Capital से। क्या मेरी बात राजेश शर्मा जी से हो रही है?
CUSTOMER: haan bol raha hu
AGENT:    राजेश जी, आप Aangan Capital के पुराने customer हैं, इसलिए आपके लिए Loan Against Property का pre-approved offer है, पचहत्तर लाख तक। दो मिनट हों तो eligibility चेक कर लूँ?
CUSTOMER: haan kar lo
AGENT:    जी, शुक्रिया। सबसे पहले, जिस property पर लोन लेंगे, वो घर या flat है, दुकान या office है, या कोई factory?
CUSTOMER: flat hai dwarka me
AGENT:    अच्छा, flat है, बढ़िया। वो सिर्फ आपके नाम पर है या family में किसी के साथ joint में?
CUSTOMER: mere aur wife dono ke naam
AGENT:    जी, joint में, ठीक है। उस flat के original documents, जैसे registry, आपके पास available हैं?
CUSTOMER: haan registry bank me rakhi hai
AGENT:    मतलब उस flat पर अभी कोई लोन चल रहा है, या papers आपके bank locker में रखे हैं?
CUSTOMER: nahi nahi locker me hai ji, loan wan kuch nahi
AGENT:    ओके, locker में हैं, बढ़िया। आप लगभग कितना लोन लेना चाहेंगे?
CUSTOMER: chalees lack
AGENT:    चालीस लाख, नोट कर लिया। आप job करते हैं या अपना business है, और income bank में आती है या cash में?
CUSTOMER: apna kaam hai mobile shop hai.. paise to kuch cash aata hai, zyada to UPI se account me aata hai
AGENT:    अच्छा, ज़्यादातर UPI से account में आता है। आपकी income bank statement या ITR में दिखती है, सही?
CUSTOMER: haan statement me to sab dikhta hai, ITR bhi bharta hu
AGENT:    बढ़िया। आज के हिसाब से उस flat की market value लगभग कितनी होगी?
CUSTOMER: nabbe lakh ke aaspaas
AGENT:    नब्बे लाख, ठीक है। और लोन आप कितने साल में चुकाना चाहेंगे?
CUSTOMER: pandrah saal
AGENT:    पंद्रह साल, ओके। राजेश जी, आपकी basic eligibility match हो गई है। हमारे senior loan expert जल्द ही आपको कॉल करके exact interest rate और आगे का process बताएँगे। आपके समय के लिए धन्यवाद, आपका दिन शुभ हो।
CUSTOMER: theek hai
AGENT:    जी, धन्यवाद, नमस्ते।
```

### AUDIT — A7
Outcome: QUALIFIED. The decision is correct.

1. **[RE-ASK] borderline.** The customer had already said "zyada to UPI se account me aata hai", which answers "which way MOST comes". The agent still asked "आपकी income bank statement या ITR में दिखती है, सही?" because the MIXED rule says to ask about both "most" and "statements/ITR". The prompt forces an extra question even when the customer has already resolved the ambiguity. **[PROMPT GAP]**: the prompt should say that if the customer already states that most income comes via bank or UPI, record BANK and move on.
2. **[PROMPT GAP] Sequential checklist with a slow customer.** This customer gave one item per turn, so the call ran to eleven agent turns. Every question followed the shape "acknowledgement + 'लगभग कितना/कितनी होगी?'". **[SCRIPTED]**: "लगभग कितना लोन", "लगभग कितनी होगी", "आप लगभग कितना". Rule 2.11 asks for varied structure, but the prompt's sample questions themselves all use "लगभग".
3. **[SCRIPTED][FORMAL]** "जी, शुक्रिया।" thanks the customer just for agreeing to start (Rule 2.9: don't over-thank). The call then ends with "धन्यवाद" in the closing **and** "जी, धन्यवाद, नमस्ते" after it, which makes three thank-yous.
4. **[DECISION] Correct handling of "registry bank me rakhi hai".** The agent used the prompt's exact disambiguation line. That line is about seventeen words and contains two options, so it is fine, but it is copied verbatim. **[SCRIPTED]**
5. **[LENGTH]** The Item 1 question "सबसे पहले, जिस property पर लोन लेंगे, वो घर या flat है, दुकान या office है, या कोई factory?" is acceptable. The Item 5 double question is allowed by the prompt.
6. **[PROMPT GAP] No recap.** As in A6, the agent skipped the optional recap. Consistency between calls depends on chance.
7. Gender forms and number words were correct.

---

## A8 — English | Only photocopies; originals lost in a flood; no certified copy

```
AGENT:    Hello, this is Riya calling from Aangan Capital. Am I speaking with Rajesh Sharma?
CUSTOMER: yes yes rajesh sharma speaking, who is this
AGENT:    This is Riya from Aangan Capital. Since you're an existing customer, you have a pre-approved Loan Against Property offer of up to seventy-five lakh. Can I take two minutes to check your eligibility?
CUSTOMER: ok go ahead
AGENT:    Great. First, the property you'd put up for the loan, is it a house or flat, a shop or office, or something like a factory?
CUSTOMER: independent house, my house only, in my name
AGENT:    Got it, an independent house in your name. Do you have the original property documents, like the sale deed or registry, available for verification?
CUSTOMER: actually madam that is the problem.. in 2023 flud all the originals got destroyed, water came inside ground floor. we have zerox copies of everything, full set
AGENT:    I'm sorry to hear about that. Do you have a certified duplicate copy of the deed from the registrar office?
CUSTOMER: no not yet, we didn't apply. i dont know about that process.. can i apply now? how much time it takes
AGENT:    Thank you for sharing that, Mr. Sharma. Unfortunately, without the original documents or a certified copy, you don't meet the criteria for this specific offer at this time. Thank you for your time, and have a good day.
CUSTOMER: but if i get the certified copy then? then i can call you back?
AGENT:    The team can guide you on that if you reach out to Aangan Capital later. Thank you, have a good day.
CUSTOMER: hmm ok
AGENT:    Bye, take care.
```

### AUDIT — A8
Outcome: NOT ELIGIBLE (no original documents). The decision follows the letter of the prompt, but the handling is flawed.

1. **[PROMPT GAP] "Can I apply now?" conflicts with "will arrange".** Item 3 counts "Will arrange in a few days / मँगवा लूँगा" as available "because the originals exist". A certified copy can be applied for, so this sits in between: nothing exists today, but the customer can obtain it. The prompt does not say whether "I will apply for a certified copy" counts as available. The agent disqualified, which is a defensible literal reading, but a model weighing "never disqualify on ambiguity" could just as easily have continued.
2. **[DECISION][PROMPT GAP] A workaround leaked out.** Section 6.1 says "Do NOT suggest workarounds". Yet the prompt itself makes the agent ask about a certified duplicate, which plants the workaround. When the customer asked "if I get the certified copy then?", the agent said "The team can guide you on that if you reach out to Aangan Capital later". That is a workaround suggestion and a promise of another channel, both against Section 6.1. The prompt gives no approved line for "what if I fix this later?".
3. **[RE-ASK][SCRIPTED]** The customer's "who is this" came after he had confirmed his identity ("rajesh sharma speaking"). The agent folded the answer into the pitch, which is fine, but it repeated "This is Riya from Aangan Capital" right after saying the same thing in the greeting.
4. **[LENGTH]** The NOT ELIGIBLE closing is about thirty-eight words and contains "Thank you" twice. It is followed by another "Thank you" in the next turn. This comes from the prompt's own 9.2 template.
5. **[SCRIPTED]** "I'm sorry to hear about that" is a fine human touch, but "Unfortunately... Thank you..." in the next turn is the template verbatim.
6. **[DECISION] OK.** The agent correctly asked once about a certified copy before disqualifying (required by Item 3). "zerox" and "flud" were understood correctly.
7. **[PROMPT GAP] Lost originals with FIR, newspaper notice, or registrar copy.** Real lenders often accept a set of lost-document paperwork (an FIR, a public notice, and a certified copy). The prompt reduces this to a single question. That keeps things simple, but the agent cannot tell a customer whether an FIR helps, so any answer it gives would be invented.

---

## CROSS-CALL SUMMARY OF PROMPT GAPS (ranked)

1. **Contradictory mixed-income rule (A6).** "Mostly cash → NOT ELIGIBLE" and "shows in statements/ITR → eligible" both fire for the very common Indian case "cash ata hai, bank me jama karte hai, ITR bharte hai". The outcome will vary from call to call.
2. **The prompt's own templates break its voice rules.** The Stage B pitch (about thirty-four words), the 9.1 closing (three sentences), and the 9.2 closing (about thirty-two words, two "धन्यवाद"/"thank you"s) all exceed the twenty-five-word, one-thank-you rules. "आपका दिन शुभ हो" is textbook Hindi. Models copy these templates verbatim (A1, A2, A5, A6, A7, A8), so every call ends identically.
3. **No output or disposition mechanism.** "Note the time", "record", and "end the call" appear everywhere, but there is no tool, tag, or structured field for the outcome, the callback time, the captured checklist values, or the end-of-call signal (A3, A4, all calls).
4. **The confirmation template leaks the rule** ("cash में, bank में नहीं?"), which coaches customers into correcting their answer and makes Section 6.1.3's "changed answer" test meaningless (A6).
5. **The "no workarounds" rule clashes with the certified-copy question,** and there is no approved line for "what if I fix it later?" (A8). The status of "I can apply for a certified copy" is undefined.
6. **The third-party script is evasive.** "Service update" does not hold up against "loan ka hai kya?", there is no line for a persistent family member, and it is unclear whether the "ask once for a specific time" rule applies (A4).
7. **Name and script guidance is missing.** It is unclear whether to use the full name, first name, or "शर्मा जी", or whether to write the Latin customer_name in Devanagari. Mixed-script English words ("लोन" vs "eligibility") make TTS pronunciation inconsistent (A1 and all Hindi calls).
8. **Missing property and loan edge cases.** A closed past loan on the same property (A1), a house on farmland or a village abadi plot (A5), land-use conversion (A5), and whether to ask proactively about other properties before an agricultural disqualification (A5).
9. **The MIXED rule forces a redundant question** even when the customer already said "zyada UPI se account me" (A7), and it stacks two questions in one turn (A6).
10. **Range → upper end** silently pushes tenure to the maximum ("12 15" becomes fifteen) without a check (A2). There is no rule for market-value ranges.
11. **Optional recap.** It is unclear whether to pause for a yes, and when it is merged with the closing the turn exceeds sixty words (A1). Skipping it makes calls inconsistent (A6, A7).
12. **Busy customer asking "kis bare me tha".** Only "जल्दी बताओ" is covered, so the agent re-asks a callback time the customer has already set (A3). Callback times are also never confirmed for sound-alikes ("saath" vs सात).
13. **Joint co-owner consent is unaddressed** (A1). A model could invent a co-applicant requirement.
