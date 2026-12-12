// Everything said or shown in the two demo videos. Call lines are real excerpts from the
// two live Bolna calls in calls/. Times are seconds in the original recording.

export const SITE = "https://sales-agent-ai-assignment.vercel.app/";

const A = "agent", C = "caller";

// ---------------------------------------------------------------- Hindi
const hiClipA = {
  src: "calls/2026-12-11T18-20-57_hi_12a72bf3.mp3", from: 0.0, to: 62.6,
  lines: [
    [0.41, 6.89, A, "नमस्ते, मैं Aangan Capital से Riya। क्या मेरी बात Khushali Pariyal जी से हो रही है?"],
    [7.90, 10.14, C, "मैं खुशहाली परियाल हूँ।"],
    [11.90, 23.30, A, "बढ़िया, Khushali जी। पुराने customer होने के नाते आपके लिए पचहत्तर लाख तक का pre-approved property loan offer है। बस दो मिनट eligibility check कर लूँ?"],
    [34.45, 36.42, A, "Hey, are you still there"],
    [38.09, 38.66, C, "यस।"],
    [39.07, 47.03, A, "ठीक है, Khushali जी। जिस property पर loan लेना चाहेंगी, वो घर या flat है, shop या office है, या कोई factory?"],
    [49.06, 50.83, C, "अ रेसिडेंशियल है। घर है।"],
    [53.04, 59.65, A, "समझ गई, घर है। ये property सिर्फ आपके नाम पर है या family के किसी member के साथ joint में है?"],
    [60.42, 61.89, C, "मेरे नाम पर है। अकेले।"],
  ],
};
const hiClipB = {
  src: "calls/2026-12-11T18-20-57_hi_12a72bf3.mp3", from: 131.8, to: 166.4,
  lines: [
    [133.13, 139.2, A, "ठीक है, एक करोड़ के आसपास नोट कर लिया। Loan कितने साल में चुकाना चाहेंगी, Khushali जी?"],
    [139.6, 140.9, C, "10 साल।"],
    [141.4, 151.4, A, "बढ़िया, दस साल। तो, अकेले आपके नाम पर residential घर, original documents हैं, चालीस लाख का loan, salaried हैं, salary account में आती है, market value करीब एक करोड़, और tenure दस साल। सही है?"],
    [152.59, 153.38, C, "हाँ। सही है।"],
    [155.53, 166.18, A, "बढ़िया, सब ठीक है। हमारे senior loan expert जल्द ही exact interest rate और आगे की details के साथ आपको कॉल करेंगे। धन्यवाद, नमस्ते!"],
  ],
};

export const hi = {
  lang: "hi", voice: "Lekha", rate: 150,
  agentLabel: "एजेंट", callerLabel: "कॉल करने वाला",
  badgeLive: "असली कॉल की रिकॉर्डिंग · हिंदी",
  badgeNarr: "वीडियो नैरेशन",
  intro: { kicker: "डेमो वीडियो · हिंदी", title: "लोन लीड्स की जाँच, एक वॉइस कॉल से", sub: "आँगन कैपिटल · प्रॉपर्टी पर लोन" },
  narr: {
    n1: "यह आँगन कैपिटल के एआई वॉइस एजेंट का डेमो है। यह ग्राहक को फ़ोन करके, हिंदी या अंग्रेज़ी में, जाँचता है कि वह प्रॉपर्टी पर लोन के लिए योग्य है या नहीं।",
    n2: "डेमो पेज पर पूरा तरीका दिखता है। एजेंट पहले पक्का करता है कि वह सही व्यक्ति से बात कर रहा है। फिर पचहत्तर लाख रुपये तक का ऑफ़र देता है, और सात योग्यता सवाल क्रम से पूछता है। चार टैब बताते हैं कि वह क्या जाँचता है, कॉल कैसे खत्म होती है, ख़राब ऑडियो को कैसे सँभालता है, और इसकी टेस्टिंग कैसे हुई।",
    n3: "पेज से कोई भी डेमो कॉल माँग सकता है। नाम, फ़ोन नंबर और भाषा भरने पर एजेंट उसी नंबर पर कॉल करता है। अभी यह बोल्ना के ट्रायल अकाउंट पर है, इसलिए सिर्फ़ वेरिफाई किए हुए नंबरों पर कॉल जाती है।",
    n4: "अब एक असली कॉल की रिकॉर्डिंग सुनिए। पहले एजेंट बोलता है।",
    n4b: "बीच में एजेंट ने दस्तावेज़, लोन की रकम, आमदनी और प्रॉपर्टी की क़ीमत पूछी। अब कॉल का आख़िरी हिस्सा सुनिए।",
    n5: "अब तक दो लाइव कॉल हुई हैं। हिंदी वाली कॉल में सातों सवाल पूरे हुए, और अंत में एजेंट ने कहा कि लोन एक्सपर्ट कॉल करेंगे। अंग्रेज़ी वाली कॉल जल्दी खत्म हो गई, क्योंकि कॉल करने वाले ने फ़ोन काट दिया। योग्य न होना, लोन ट्रांसफर और कॉलबैक जैसी स्थितियाँ अभी सिर्फ़ सिमुलेटेड टेक्स्ट कॉल में टेस्ट हुई हैं, असली फ़ोन लाइन पर नहीं। कुछ कमियाँ भी मिलीं, वे स्क्रीन पर लिखी हैं।",
    n6: "डेमो पेज का लिंक स्क्रीन पर है।",
  },
  callClips: [hiClipA, hiClipB],
  status: {
    title: "अभी की स्थिति",
    bullets: [
      ["ok", "लाइव हिंदी कॉल: सातों सवाल पूरे हुए, फिर लोन एक्सपर्ट की कॉल का भरोसा दिया गया"],
      ["warn", "लाइव अंग्रेज़ी कॉल: आमदनी वाले सवाल पर कॉल करने वाले ने फ़ोन काट दिया"],
      ["warn", "योग्य न होना, लोन ट्रांसफर, कॉलबैक: सिर्फ़ 43 सिमुलेटेड टेक्स्ट कॉल में टेस्ट हुए"],
      ["bad", "मिली कमियाँ: हिंदी कॉल में अंग्रेज़ी का “Hey, are you still there”; एक बार बिना यूनिट के रकम को करोड़ मान लिया; कई बार एक ही बार में दो सवाल"],
    ],
  },
  end: { title: "डेमो पेज", url: "sales-agent-ai-assignment.vercel.app", note: "यह एक असाइनमेंट का डेमो प्रोजेक्ट है, आँगन कैपिटल की आधिकारिक साइट नहीं।" },
  site: { subtitleFont: "hi" },
};

// ---------------------------------------------------------------- English
const enClip = {
  src: "calls/2026-12-11T18-24-29_en_b4a44912.mp3", from: 0.0, to: 83.4,
  lines: [
    [0.68, 6.00, A, "Hello, this is Riya calling from Aangan Capital. Am I speaking with Khushali Pariyal?"],
    [6.70, 8.39, C, "Yes. Mrs. Kushali Paryal."],
    [9.66, 25.84, A, "Thank you, Ms. Pariyal. As an existing customer, you’re pre-approved for a property loan of up to seventy-five lakh. Do you have two minutes for a quick eligibility check?"],
    [26.6, 27.6, C, "Yes."],
    [28.58, 36.62, A, "Great! What type of property would you like to use for the loan — a house or flat, a shop or office, or a factory?"],
    [37.44, 38.87, C, "Residential home."],
    [40.38, 46.81, A, "Got it, a residential home. Is the property only in your name, or is it jointly owned with family or a partner?"],
    [47.83, 49.25, C, "No, it's only on my name."],
    [50.83, 57.83, A, "Perfect, only in your name. Are the original property documents, like the registry or sale deed, available with you?"],
    [58.46, 60.37, C, "Yes. … I have original papers."],
    [62.03, 67.22, A, "Understood, original papers are with you. Roughly how much loan amount are you looking for?"],
    [68.73, 69.28, C, "40 lakh."],
    [70.60, 81.74, A, "Noted, forty lakh. Are you salaried, or do you run your own business? And does your income come into a bank account or mostly in cash?"],
  ],
};

export const en = {
  lang: "en", voice: "Rishi", rate: 160,
  agentLabel: "Agent", callerLabel: "Caller",
  badgeLive: "Real call recording · English",
  badgeNarr: "Video narration",
  intro: { kicker: "Demo video · English", title: "Qualifying loan leads with a voice call", sub: "Aangan Capital · Loan Against Property" },
  narr: {
    n1: "This is a demo of an AI voice agent for Aangan Capital. It phones a customer, in Hindi or English, and checks whether they qualify for a loan against property.",
    n2: "The demo page explains the idea. The agent first confirms who it is speaking to. Then it offers a loan of up to seventy-five lakh rupees, and asks seven eligibility questions, in order. Four tabs show what it checks, how a call ends, how it copes with unclear audio, and how it was tested.",
    n3: "Anyone can request a demo call from the page. You enter a name, a phone number and a language, and the agent calls that number. While this project is on a Bolna trial account, calls only go to verified numbers.",
    n4: "Now a real recording from a live call. The agent speaks first.",
    n5: "So far there are two live calls. The Hindi call answered all seven questions, and the agent ended by saying a loan expert would call. The English call ended early, when the caller hung up. Cases like not eligible, loan transfer and callback were only tested in simulated text calls, not on a real phone line. I also found a few problems, which are listed on screen.",
    n6: "The link to the demo page is on screen.",
  },
  callClips: [enClip],
  status: {
    title: "Where it stands",
    bullets: [
      ["ok", "Live Hindi call: all seven questions answered, then the agent said a loan expert would call"],
      ["warn", "Live English call: the caller hung up at the income question"],
      ["warn", "Not eligible, loan transfer, callback: tested only in 43 simulated text calls"],
      ["bad", "Problems found: an English “Hey, are you still there” inside the Hindi call; a missing unit assumed to be crore once; two questions in one turn"],
    ],
  },
  end: { title: "The demo page", url: "sales-agent-ai-assignment.vercel.app", note: "A demo project for an assignment, not an official Aangan Capital site." },
};
