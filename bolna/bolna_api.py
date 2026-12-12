import json
import os
import urllib.error
import urllib.request
from pathlib import Path

BASE_URL = "https://api.bolna.ai"
ENV_FILE = Path(__file__).resolve().parent.parent / ".env"
AGENTS_FILE = Path(__file__).resolve().parent / "agents.json"


class BolnaAPIError(Exception):
    def __init__(self, message: str, status: int | None = None):
        super().__init__(message)
        self.status = status


def _load_dotenv() -> None:
    if not ENV_FILE.exists():
        return
    for line in ENV_FILE.read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, _, value = line.partition("=")
        name, value = name.strip(), value.strip().strip('"').strip("'")
        if name and name not in os.environ:
            os.environ[name] = value


def _api_key() -> str:
    _load_dotenv()
    key = os.environ.get("BOLNA_API_KEY", "").strip()
    if not key:
        raise BolnaAPIError("Set BOLNA_API_KEY in Vercel env vars or in the local .env file.")
    return key


def agent_ids() -> dict[str, str]:
    _load_dotenv()
    data = json.loads(AGENTS_FILE.read_text())
    return {
        "hi": os.environ.get("BOLNA_AGENT_HI", "").strip() or data["hi"],
        "en": os.environ.get("BOLNA_AGENT_EN", "").strip() or data["en"],
    }


def request(method: str, path: str, body: dict | None = None) -> dict:
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(
        BASE_URL + path,
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {_api_key()}",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            raw = resp.read().decode("utf-8")
    except urllib.error.HTTPError as err:
        detail = err.read().decode("utf-8", "replace")
        raise BolnaAPIError(f"{method} {path} failed with {err.code}: {detail}", err.code) from err
    except urllib.error.URLError as err:
        raise BolnaAPIError(f"Could not reach Bolna: {err}") from err
    return json.loads(raw) if raw else {}


def download(url: str, dest: str) -> None:
    # The recording URL redirects to a pre-signed storage link. Sending the API key
    # along makes the storage service reject the request (HTTP 400), so send none.
    req = urllib.request.Request(url)
    with urllib.request.urlopen(req, timeout=120) as resp, open(dest, "wb") as out:
        out.write(resp.read())
