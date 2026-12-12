"""Shared call helpers used by the local server and Vercel /api routes."""

from __future__ import annotations

import re

from agent_config import default_user_data
from bolna_api import BolnaAPIError, agent_ids, request

PHONE = re.compile(r"^\+[1-9]\d{9,14}$")


def place_call(payload: dict) -> tuple[int, dict]:
    name = str(payload.get("name", "")).strip()[:60]
    phone = re.sub(r"[\s-]", "", str(payload.get("phone", "")))
    lang = payload.get("lang")

    if not name:
        return 400, {"error": "Please enter your name."}
    if not PHONE.match(phone):
        return 400, {"error": "Use international format, e.g. +919876543210."}
    if lang not in ("hi", "en"):
        return 400, {"error": "Choose Hindi or English."}

    try:
        result = request("POST", "/call", {
            "agent_id": agent_ids()[lang],
            "recipient_phone_number": phone,
            "user_data": default_user_data(lang, name),
        })
    except BolnaAPIError as exc:
        return 502, {"error": f"Bolna rejected the call: {exc}"}

    return 200, {
        "ok": True,
        "execution_id": result.get("execution_id") or result.get("id"),
        "status": result.get("status"),
    }


def list_calls() -> tuple[int, dict]:
    out = []
    try:
        for lang, agent_id in agent_ids().items():
            res = request("GET", f"/v2/agent/{agent_id}/executions?page_number=1&page_size=10")
            for ex in res.get("data", []):
                out.append({
                    "lang": lang,
                    "id": ex.get("id"),
                    "status": ex.get("status"),
                    "created_at": ex.get("created_at"),
                    "recording_url": (ex.get("telephony_data") or {}).get("recording_url"),
                })
    except BolnaAPIError as exc:
        return 502, {"error": str(exc)}
    out.sort(key=lambda e: e.get("created_at") or "", reverse=True)
    return 200, {"calls": out}
