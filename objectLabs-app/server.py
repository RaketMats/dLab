#!/usr/bin/env python3
"""objectLabs local server.

Serves index.html and lets the page list, read and write .md and .json files
in THIS folder only. Listens on 127.0.0.1 (this computer only).

Run:  python3 server.py   then open http://127.0.0.1:8765
"""
import json
import os
import re
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs

HERE = os.path.dirname(os.path.abspath(__file__))
NAME_OK = re.compile(r"^[A-Za-z0-9_\-][A-Za-z0-9_\-.]*\.(md|json)$")
# Notes for the human (design ideas, comments): the app never lists, reads or writes these.
RESERVED = re.compile(r"\.design\.log\.md$")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=HERE, **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send(self, code, body, ctype="text/plain; charset=utf-8"):
        data = body if isinstance(body, bytes) else body.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _name(self):
        name = parse_qs(urlparse(self.path).query).get("name", [""])[0]
        if not NAME_OK.match(name) or name == "package.json" or RESERVED.search(name):
            return None
        return name

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/api/files":
            files = sorted(f for f in os.listdir(HERE)
                           if NAME_OK.match(f) and not RESERVED.search(f) and os.path.isfile(os.path.join(HERE, f)))
            return self._send(200, json.dumps(files), "application/json")
        if path == "/api/file":
            name = self._name()
            if not name:
                return self._send(400, "bad file name")
            try:
                with open(os.path.join(HERE, name), encoding="utf-8") as f:
                    return self._send(200, f.read())
            except FileNotFoundError:
                return self._send(404, "not found")
        return super().do_GET()

    def do_PUT(self):
        if urlparse(self.path).path != "/api/file":
            return self._send(404, "not found")
        name = self._name()
        if not name:
            return self._send(400, "bad file name (letters, digits, - _ . and .md or .json)")
        length = int(self.headers.get("Content-Length", 0))
        if length > 2_000_000:
            return self._send(413, "too large")
        body = self.rfile.read(length)
        with open(os.path.join(HERE, name), "wb") as f:
            f.write(body)
        return self._send(200, "saved")

    def log_message(self, fmt, *args):
        sys.stderr.write("[objectLabs] " + fmt % args + "\n")


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"objectLabs on http://127.0.0.1:{port}  (files in {HERE})")
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
