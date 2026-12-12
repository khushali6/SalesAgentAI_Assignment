"""Create (or update) the Hindi and English agents on Bolna.

Usage:
    export BOLNA_API_KEY=...
    python3 bolna/create_agents.py            # create both agents
    python3 bolna/create_agents.py --update   # push the current system_prompt.md to existing agents
"""

import argparse
import json
from pathlib import Path

from agent_config import build_agent
from bolna_api import BolnaAPIError, request

STATE_FILE = Path(__file__).resolve().parent / "agents.json"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--update", action="store_true")
    parser.add_argument("--model", default="gpt-4.1")
    args = parser.parse_args()

    state = json.loads(STATE_FILE.read_text()) if STATE_FILE.exists() else {}

    try:
        for language in ("hi", "en"):
            payload = build_agent(language, args.model)
            if args.update:
                agent_id = state.get(language)
                if not agent_id:
                    raise SystemExit(f"No saved agent id for '{language}'; run without --update first.")
                request("PUT", f"/v2/agent/{agent_id}", payload)
                print(f"Updated {language} agent {agent_id}")
            else:
                result = request("POST", "/v2/agent", payload)
                state[language] = result["agent_id"]
                print(f"Created {language} agent {result['agent_id']}")
    except BolnaAPIError as exc:
        raise SystemExit(str(exc)) from exc

    STATE_FILE.write_text(json.dumps(state, indent=2))


if __name__ == "__main__":
    main()
