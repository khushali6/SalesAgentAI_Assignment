"""Local server that mirrors the Vercel layout (public/ + /api/*).

Usage:
    python3 bolna/server.py            # http://localhost:8765
"""

from __future__ import annotations

import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

from call_service import list_calls, place_call

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"


class LocalHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC), **kwargs)

    def _json(self, status: int, body: dict) -> None:
        data = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        if path != "/api/call":
            return self._json(404, {"error": "Not found"})
        try:
            length = int(self.headers.get("Content-Length", 0))
            payload = json.loads(self.rfile.read(min(length, 4096)) or b"{}")
        except (ValueError, json.JSONDecodeError):
            return self._json(400, {"error": "Invalid request"})
        status, body = place_call(payload)
        self._json(status, body)

    def do_GET(self) -> None:
        path = urlparse(self.path).path
        if path == "/api/calls":
            status, body = list_calls()
            return self._json(status, body)
        return super().do_GET()


if __name__ == "__main__":
    if not PUBLIC.exists():
        raise SystemExit(f"Missing {PUBLIC} — expected public/index.html")
    print("Demo page on http://localhost:8765  (same layout as Vercel)")
    ThreadingHTTPServer(("127.0.0.1", 8765), LocalHandler).serve_forever()
