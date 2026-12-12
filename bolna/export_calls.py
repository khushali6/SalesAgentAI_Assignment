"""Download transcripts and recordings for every completed call into calls/.

Usage:
    python3 bolna/export_calls.py
Then upload the calls/ folder to Google Drive and share it as "Anyone with the link can view".
"""

import json
from pathlib import Path

from bolna_api import download, request

ROOT = Path(__file__).resolve().parent.parent
STATE_FILE = Path(__file__).resolve().parent / "agents.json"
OUT_DIR = ROOT / "calls"


def executions(agent_id: str):
    page = 1
    while True:
        data = request("GET", f"/v2/agent/{agent_id}/executions?page_number={page}&page_size=50")
        yield from data.get("data", [])
        if not data.get("has_more"):
            return
        page += 1


def main() -> None:
    OUT_DIR.mkdir(exist_ok=True)
    agents = json.loads(STATE_FILE.read_text())

    for language, agent_id in agents.items():
        for ex in executions(agent_id):
            if ex.get("status") != "completed":
                continue
            stem = f"{ex.get('created_at', '')[:19].replace(':', '-')}_{language}_{ex['id'][:8]}"
            telephony = ex.get("telephony_data") or {}
            lines = [
                f"# Call {ex['id']}",
                f"- Agent language: {language}",
                f"- Created: {ex.get('created_at')}",
                f"- Duration (s): {ex.get('conversation_duration')}",
                f"- Recording: {telephony.get('recording_url')}",
                "",
                "## Transcript",
                "",
                ex.get("transcript") or "(no transcript)",
            ]
            (OUT_DIR / f"{stem}.md").write_text("\n".join(lines), encoding="utf-8")

            recording = telephony.get("recording_url")
            audio_path = OUT_DIR / f"{stem}.mp3"
            if recording and not audio_path.exists():
                try:
                    download(recording, str(audio_path))
                except Exception as err:  # recording links sometimes expire; transcript is still saved
                    print(f"Could not download recording for {ex['id']}: {err}")
            print(f"Saved {stem}")


if __name__ == "__main__":
    main()
