# Submission — Prompt Engineer, Voice Agent Design (Aangan Capital LAP)

## 1. System prompt
The full system prompt (v3, the version deployed on the agents) is in [`system_prompt.md`](system_prompt.md). Paste it as-is; it uses Bolna's `{variable}` syntax for every variable in the brief:
`company_name`, `customer_name`, `agent_name`, `agent_gender`, `current_date`, `current_day`, `current_time`, `additional_context_from_rag`, `language_to_speak`, `conversation_history`, `customer_utterance`.

## 2. Platform setup (Bolna)
| Setting | Value | Why |
|---|---|---|
| LLM | OpenAI GPT-4.1, temperature 0.2 | Follows rules reliably, with low latency |
| Speech-to-text | Sarvam Saaras v4, Hindi (handles Hindi mixed with English), with keywords such as lakh, crore, registry and EMI | Best recognition of Indian phone audio and code-mixed speech |
| Voice | Sarvam Bulbul v3 "Priya" (female, conversational) | A natural Indian voice that speaks Hindi and English; matches `agent_gender=female` |
| Greeting | Gender-neutral, played by the platform | The prompt knows the greeting has already been spoken |
| Call ending | The LLM decides when to hang up, only after a closing line, never while waiting for an answer | The agent actually ends the call after a disqualification, transfer or handoff |
| Max call length | 10 minutes (Bolna's default is 90 s) | So a full qualification isn't cut off |
| Agents | Hindi: `1d369a92-8ccd-4b79-b82b-63f16ec695f9` · English: `a33b50df-91c5-49a3-aebc-719738f264b1` | |

The agents are created and updated from code (`bolna/create_agents.py`), so the deployed prompt always matches this repository.

## 3. Call recordings and logs (audio + transcript)
All links are set to "Anyone with the link can view".

- **Google Drive folder (prompt, recordings, transcripts, notes, videos):** https://drive.google.com/drive/folders/1InD10QY68qqLoDtZxoqXniSXEjdSiqZU?usp=drive_link
- **Code:** https://github.com/khushali6/SalesAgentAI_Assignment (private; access on request)

Two live voice calls were made. Recordings and transcripts are in `2_call_recordings_and_transcripts/`.

| # | Language | Scenario | Outcome | Files |
|---|---|---|---|---|
| 1 | Hindi | Full qualification, natural answers | Completed all seven questions, then handed off to a loan expert | `2026-12-11T18-20-57_hi_12a72bf3` (.mp3 + .md) |
| 2 | English | Several answers in one go | Incomplete: the caller hung up at the income question | `2026-12-11T18-24-29_en_b4a44912` (.mp3 + .md) |

Disqualification, loan-transfer, callback and noisy-line cases were tested only in simulated text calls (43 in total), not on a live phone line. Those transcripts are in `3_testing_and_notes/simulated_calls/`.

## 4. Short note: what I planned for and what I changed after testing
See [`testing_notes.md`](testing_notes.md) for the full version. In brief:

**Planned for:**
- **Identification:** wrong person, family member, busy, and vague callback cases.
- **Out-of-order answers:** answers given early are never asked again, and anything skipped is recovered before the handoff.
- **Messy answers:** each eligibility item maps the varied ways customers actually answer ("kothi", "dukaan", "khet", "peti", "UPI se").
- **Rule order:** do-not-call first, then wrong person, disqualification, transfer and callback.
- **Bad transcripts:** sound-alike numbers, misspellings, blank or noisy turns, and an exit after repeated unclear turns.
- **Side questions:** interest rates, fraud worries, "are you a bot", an OTP read out, attempts to make the agent ignore its rules.
- **Speech:** natural Hindi, gender-correct verbs, numbers spoken as words, goodbyes that suit the time of day.

**Changed after testing.** Two rounds of simulated calls (43 in total), then live Bolna calls:

*From the first round (v1 → v2):*
- Fixed a contradiction that let a customer paid mostly in cash be approved.
- Made confirmation questions neutral so they no longer reveal the rule.
- Added an "expert review" closing for property owned by a relative.
- Added an exit for a bad line.
- Stopped pitching before identity is confirmed.
- Limited the 75-lakh and tenure re-offer to once.

*From the second round (v2 → v3), fixes to how it sounds:*
- Samples became "must say" guidance to stop word-for-word reading.
- Shorter turns.
- A gender-neutral greeting.
- A neutral co-applicant question.
- Smarter callback slots in the evening.

*From the live calls:* see Section 5 of the testing notes.
