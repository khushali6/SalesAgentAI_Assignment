"""Place an outbound test call to your own phone.

Usage:
    python3 bolna/make_call.py --lang hi --to +919876543210
    python3 bolna/make_call.py --lang en --to +919876543210 --name "Priya Mehta"
"""

import argparse
import json
import sys

from agent_config import default_user_data
from bolna_api import BolnaAPIError, agent_ids, request


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--lang", choices=["hi", "en"], required=True)
    parser.add_argument("--to", required=True, help="Phone number in E.164 format, e.g. +9198...")
    parser.add_argument("--name", default="Rajesh Sharma")
    args = parser.parse_args()

    try:
        result = request("POST", "/call", {
            "agent_id": agent_ids()[args.lang],
            "recipient_phone_number": args.to,
            "user_data": default_user_data(args.lang, args.name),
        })
    except BolnaAPIError as exc:
        raise SystemExit(str(exc)) from exc
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
