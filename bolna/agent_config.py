"""Builds the Bolna agent payloads for the Aangan Capital LAP agent.

Two agents share one system prompt and differ only in language-specific
pieces (welcome message, transcriber language, hangup message).
"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROMPT_PATH = ROOT / "system_prompt.md"

ASR_KEYWORDS = [
    "Aangan Capital", "lakh", "crore", "registry", "sale deed", "EMI",
    "loan against property", "salary", "cash", "bank", "original", "joint",
    "flat", "kothi", "dukaan", "factory", "tenure", "balance transfer",
]

WELCOME = {
    "hi": "नमस्ते, मैं {company_name} से {agent_name}। क्या मेरी बात {customer_name} जी से हो रही है?",
    "en": "Hello, this is {agent_name} calling from {company_name}. Am I speaking with {customer_name}?",
}

HANGUP_MESSAGE = {
    "hi": "धन्यवाद, आपका दिन शुभ हो।",
    "en": "Thank you, have a good day.",
}

HANGUP_PROMPT = (
    "End the call only when the assistant has already spoken one of its closing lines: "
    "the senior loan expert handoff, the not-eligible message, the loan transfer specialist message, "
    "a confirmed callback time, a not-interested or do-not-call goodbye, a wrong-number apology, "
    "or a goodbye after repeated unclear audio. Also end if the customer says goodbye after such a "
    "closing. Do NOT end the call while the assistant has just asked a question or is waiting for "
    "the customer's answer, including the recap question that asks the customer to confirm their details."
)

FEMALE_VOICE = {"voice": "Priya", "voice_id": "priya"}


def build_agent(language: str, llm_model: str = "gpt-4.1") -> dict:
    if language not in WELCOME:
        raise ValueError("language must be 'hi' or 'en'")

    system_prompt = PROMPT_PATH.read_text(encoding="utf-8")
    label = "Hindi" if language == "hi" else "English"

    return {
        "agent_config": {
            "agent_name": f"Aangan Capital LAP Qualifier ({label})",
            "agent_welcome_message": WELCOME[language],
            "tasks": [{
                "task_type": "conversation",
                "toolchain": {
                    "execution": "parallel",
                    "pipelines": [["transcriber", "llm", "synthesizer"]],
                },
                "tools_config": {
                    "llm_agent": {
                        "agent_type": "simple_llm_agent",
                        "agent_flow_type": "streaming",
                        "llm_config": {
                            "provider": "openai",
                            "model": llm_model,
                            "max_tokens": 250,
                            "temperature": 0.2,
                        },
                    },
                    "synthesizer": {
                        "provider": "sarvam",
                        "provider_config": {
                            **FEMALE_VOICE,
                            "model": "bulbul:v3",
                            "language": language,
                        },
                        "stream": True,
                        "buffer_size": 200,
                        "audio_format": "wav",
                    },
                    "transcriber": {
                        "provider": "sarvam",
                        "model": "saaras:v4",
                        "language": language,
                        "stream": True,
                        "encoding": "linear16",
                        "sampling_rate": 16000,
                        "endpointing": 400,
                        "keywords": ",".join(ASR_KEYWORDS),
                    },
                    "input": {"provider": "plivo", "format": "wav"},
                    "output": {"provider": "plivo", "format": "wav"},
                },
                "task_config": {
                    "call_terminate": 600,
                    "hangup_after_silence": 20,
                    "hangup_after_LLMCall": True,
                    "call_cancellation_prompt": HANGUP_PROMPT,
                    "call_hangup_message": HANGUP_MESSAGE[language],
                    "interruptible_hangup_message": True,
                    "number_of_words_for_interruption": 2,
                    "check_if_user_online": True,
                    "trigger_user_online_message_after": 10,
                    "voicemail": True,
                    "backchanneling": False,
                },
            }],
        },
        "agent_prompts": {"task_1": {"system_prompt": system_prompt}},
    }


def default_user_data(language: str, customer_name: str = "Rajesh Sharma") -> dict:
    return {
        "company_name": "Aangan Capital",
        "customer_name": customer_name,
        "agent_name": "Riya",
        "agent_gender": "female",
        "language_to_speak": "Hindi" if language == "hi" else "English",
        "additional_context_from_rag": "",
        "timezone": "Asia/Kolkata",
    }
