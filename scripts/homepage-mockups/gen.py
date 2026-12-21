"""Make the homepage's mockup photos (public/images/home/mockups) with OpenAI's image model.

Each shot in shots.json is a prompt, and for a scene on a screen the scene's own screenshot as a
reference, so the screen shows what FrameOS draws. Run from the repo root:

    python3 scripts/homepage-mockups/gen.py [id ...]

It reads OPENAI_API_KEY from the environment or from ../frameos/.env.local, asks for low quality
(cheap, and good enough for a card), and writes public/images/home/mockups/<id>.jpg at 1200 px
(macOS's sips does the conversion). A mockup is a stand-in: replace it with a real photo and drop
the slide's `mockup: true` in app/(home)/page.tsx.
"""
import base64, json, mimetypes, os, subprocess, sys, tempfile, time, urllib.error, urllib.request, uuid
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = "public/images/home/mockups"
MODEL = "gpt-image-2.6-sunburst"
STYLE = ("A realistic, candid photograph taken with a good phone camera, natural light, true colors, "
         "slight depth of field. No logos, no brand names, no watermarks, no text other than what is on the screen. ")


def api_key():
    if os.environ.get("OPENAI_API_KEY"):
        return os.environ["OPENAI_API_KEY"]
    with open(os.path.join(HERE, "../../../frameos/.env.local")) as env:
        for line in env:
            if line.startswith("OPENAI_API_KEY="):
                return line.split("=", 1)[1].strip().strip("\"'")
    sys.exit("No OPENAI_API_KEY in the environment or in ../frameos/.env.local")


KEY = api_key()


def post(url, body, content_type):
    req = urllib.request.Request(url, data=body, headers={"Authorization": f"Bearer {KEY}", "Content-Type": content_type})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.load(r)


def make(shot):
    fields = {"model": MODEL, "prompt": STYLE + shot["prompt"], "size": shot.get("size", "1536x1152"), "quality": "low"}
    started = time.time()
    try:
        if shot.get("refs"):
            b = uuid.uuid4().hex
            parts = [f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in fields.items()]
            for path in shot["refs"]:
                ctype = mimetypes.guess_type(path)[0] or "image/jpeg"
                head = f'--{b}\r\nContent-Disposition: form-data; name="image[]"; filename="{os.path.basename(path)}"\r\nContent-Type: {ctype}\r\n\r\n'
                parts.append(head.encode() + open(path, "rb").read() + b"\r\n")
            parts.append(f"--{b}--\r\n".encode())
            res = post("https://api.openai.com/v1/images/edits", b"".join(parts), f"multipart/form-data; boundary={b}")
        else:
            res = post("https://api.openai.com/v1/images/generations", json.dumps({**fields, "n": 1}).encode(), "application/json")
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as png:
            png.write(base64.b64decode(res["data"][0]["b64_json"]))
        jpg = os.path.join(OUT, shot["id"] + ".jpg")
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "80", "-Z", "1200", png.name, "--out", jpg],
                       check=True, capture_output=True)
        os.unlink(png.name)
        return f'{shot["id"]}: {jpg} ({time.time() - started:.0f} s)'
    except urllib.error.HTTPError as e:
        return f'{shot["id"]}: HTTP {e.code} {e.read()[:300]!r}'


shots = json.load(open(os.path.join(HERE, "shots.json")))
only = set(sys.argv[1:])
os.makedirs(OUT, exist_ok=True)
with ThreadPoolExecutor(6) as pool:
    for line in pool.map(make, [s for s in shots if not only or s["id"] in only]):
        print(line, flush=True)
