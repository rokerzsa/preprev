"""Loopback HTTP examples and deterministic timing exercises. No website build."""
from http.client import HTTPConnection
from http.server import BaseHTTPRequestHandler, HTTPServer
from threading import Thread
from unittest import TestCase, main


class Product(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args):
        pass

    def do_GET(self):
        tag, body = self.server.product
        # The fixture covers a single open-ended byte range with a strong tag.
        span = self.headers.get("Range")
        if span and self.headers.get("If-Range") == tag:
            offset = int(span.removeprefix("bytes=").removesuffix("-"))
            size = len(body)
            if offset >= size:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{size}")
                body = b""
            else:
                self.send_response(206)
                self.send_header("Content-Range", f"bytes {offset}-{size-1}/{size}")
                body = body[offset:]
            self.send_header("Content-Length", str(len(body)))
            self.send_header("ETag", tag)
            self.end_headers()
            self.wfile.write(body)
            return
        if self.headers.get("If-None-Match") == tag:
            self.send_response(304)
            self.send_header("ETag", tag)
            self.end_headers()
            return
        self.send_response(200)
        self.send_header("Cache-Control", "max-age=60")
        self.send_header("ETag", tag)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_PUT(self):
        body = self.rfile.read(int(self.headers["Content-Length"]))
        tag, old = self.server.product
        if self.headers.get("If-Match") != tag:
            self.send_response(412)
            self.send_header("Content-Length", "0")
        else:
            self.server.product = ('"v8"', body)
            self.send_response(204)
        self.end_headers()

    def do_DELETE(self):
        if self.server.present:
            self.server.present = False
            self.send_response(204)
        else:
            self.send_response(404)
            self.send_header("Content-Length", "0")
        self.end_headers()


class Networking(TestCase):
    def connect(self):
        server = HTTPServer(("127.0.0.1", 0), Product)
        server.product = ('"v1"', b'{"price":25}')
        server.present = True
        thread = Thread(target=server.serve_forever, args=(.01,), daemon=True)
        thread.start()
        self.addCleanup(server.server_close)
        self.addCleanup(thread.join, 2)
        self.addCleanup(server.shutdown)
        client = HTTPConnection(*server.server_address, timeout=3)
        self.addCleanup(client.close)
        return server, client

    def test_conditional_get(self):
        server, client = self.connect()
        client.request("GET", "/product")
        first = client.getresponse()
        self.assertEqual((first.status, first.getheader("Cache-Control"), first.read()),
                         (200, "max-age=60", b'{"price":25}'))
        headers = {"If-None-Match": first.getheader("ETag")}
        client.request("GET", "/product", headers=headers)
        same = client.getresponse()
        self.assertEqual((same.status, same.read()), (304, b""))
        server.product = ('"v2"', b'{"price":30}')
        client.request("GET", "/product", headers=headers)
        changed = client.getresponse()
        self.assertEqual((changed.status, changed.getheader("ETag"), changed.read()),
                         (200, '"v2"', b'{"price":30}'))

    def test_delete_twice(self):
        server, client = self.connect()
        for status in (204, 404):
            client.request("DELETE", "/cart/7")
            result = client.getresponse()
            self.assertEqual((result.status, result.read(), server.present), (status, b"", False))

    def test_deadline(self):
        self.assertEqual(sum([600, 100, 200, 1500, 40, 560]), 3000)
        remaining = 2000 - sum([200, 100, 300, 500, 700])
        self.assertEqual(remaining, 200)
        self.assertLess(remaining, 100 + 300)

    def test_conditional_update(self):
        server, client = self.connect()
        server.product = ('"v7"', b"original")
        for body, expected in [(b"Alice", 204), (b"Bob", 412)]:
            client.request("PUT", "/product", body, {"If-Match": '"v7"'})
            reply = client.getresponse()
            self.assertEqual((reply.status, reply.read()), (expected, b""))
        self.assertEqual(server.product, ('"v8"', b"Alice"))

    def test_resume(self):
        server, client = self.connect()
        server.product = ('"v1"', b"abcdef")
        headers = {"Range": "bytes=4-", "If-Range": '"v1"'}
        client.request("GET", "/file", headers=headers)
        part = client.getresponse()
        self.assertEqual((part.status, part.getheader("Content-Range"), part.getheader("ETag")),
                         (206, "bytes 4-5/6", '"v1"'))
        self.assertEqual(b"abcd" + part.read(), b"abcdef")
        client.request("GET", "/file", headers={**headers, "Range": "bytes=6-"})
        end = client.getresponse()
        self.assertEqual((end.status, end.getheader("Content-Range"), end.read()),
                         (416, "bytes */6", b""))
        server.product = ('"v2"', b"ABCDEF")
        client.request("GET", "/file", headers=headers)
        full = client.getresponse()
        self.assertEqual((full.status, full.getheader("ETag"), full.read()),
                         (200, '"v2"', b"ABCDEF"))

    def test_estimates(self):
        self.assertEqual(min(64, 16) - 12, 4)
        self.assertEqual(12000 / 30, 400)
        self.assertEqual((20 + 3 * 40 + 35, 40 + 35), (175, 75))
        self.assertEqual((99 * 100 + 2100) / 100, 120)
        self.assertEqual(300 + 1200 + 500, 2000)

    def test_frames(self):
        wire = b"".join(len(s).to_bytes(4, "big") + s for s in [b"cat", b"OK"])
        pending, output = b"", []
        for fragment in (wire[:2], wire[2:6], wire[6:]):
            self.assertEqual(output, [])
            pending += fragment
            while len(pending) >= 4:
                length = int.from_bytes(pending[:4], "big")
                self.assertLessEqual(length, 1024)
                if len(pending) < 4 + length:
                    break
                output.append(pending[4:4+length])
                pending = pending[4+length:]
        self.assertEqual((output, pending), ([b"cat", b"OK"], b""))


if __name__ == "__main__":
    main()
