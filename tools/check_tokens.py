"""Check the design system: every var(--x) used is defined, and every text pair meets WCAG AA.

Usage: python -I -B tools/check_tokens.py
Exits 1 on any undefined token or failing pair.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS = ROOT / "design-system" / "tokens.css"
USERS = [ROOT / "design-system" / "components.css", ROOT / "prototype" / "prototype.css", ROOT / "prototype" / "app.js",
         ROOT / "frontend" / "src" / "index.css", ROOT / "design-system" / "preview.html"]

# (foreground, background, minimum ratio). 4.5 text, 3 for focus rings, markers and control borders.
PAIRS = [
    ("text", "bg", 4.5), ("text", "surface", 4.5), ("text", "surface-2", 4.5), ("text", "surface-subtle", 4.5),
    ("text-2", "bg", 4.5), ("text-2", "surface", 4.5), ("text-2", "surface-2", 4.5), ("text-2", "surface-subtle", 4.5),
    ("text-3", "bg", 4.5), ("text-3", "surface", 4.5), ("text-3", "surface-2", 4.5),
    ("text-inverse", "surface-inverse", 4.5), ("text-inverse", "surface-inverse-2", 4.5),
    ("text-inverse-2", "surface-inverse", 4.5), ("text-inverse-2", "surface-inverse-2", 4.5),
    ("on-accent", "accent", 4.5), ("on-accent", "accent-hover", 4.5),
    ("accent", "surface", 4.5), ("accent", "bg", 4.5), ("accent", "accent-subtle", 4.5),
    ("charcoal", "accent-on-dark", 4.5), ("accent-on-dark", "surface-inverse", 3), ("accent-on-dark", "surface-inverse-2", 3),
    ("focus", "bg", 3), ("focus", "surface", 3), ("focus", "surface-2", 3), ("focus-inverse", "surface-inverse", 3),
    ("line-strong", "surface", 3), ("line-strong", "bg", 3),
    ("white", "data", 4.5), ("white", "ok", 4.5),
    ("info", "info-bg", 4.5), ("warn", "warn-bg", 4.5), ("stop", "stop-bg", 4.5), ("ok", "ok-bg", 4.5),
    ("stop", "surface", 4.5), ("warn", "surface", 4.5), ("info", "surface", 4.5), ("ok", "surface", 4.5),
]


def parse_tokens(css):
    raw = dict(re.findall(r"--([\w-]+):\s*([^;]+);", css))

    def resolve(name, depth=0):
        v = raw[name].strip()
        m = re.fullmatch(r"var\(--([\w-]+)\)", v)
        return resolve(m.group(1), depth + 1) if m and depth < 10 else v

    return raw, resolve


def lum(hexv):
    h = hexv.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def ratio(a, b):
    hi, lo = sorted((lum(a), lum(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    raw, resolve = parse_tokens(TOKENS.read_text(encoding="utf-8"))
    problems = 0
    for f in USERS:
        if not f.exists():
            continue
        defined_here = set(re.findall(r"--([\w-]+):", f.read_text(encoding="utf-8")))
        for name in sorted(set(re.findall(r"var\(--([\w-]+)", f.read_text(encoding="utf-8")))):
            if name not in raw and name not in defined_here:
                print(f"UNDEFINED --{name} in {f.relative_to(ROOT)}")
                problems += 1
    for fg, bg, need in PAIRS:
        r = ratio(resolve("color-" + fg), resolve("color-" + bg))
        if r < need:
            print(f"FAIL {fg} on {bg}: {r:.2f} (needs {need})")
            problems += 1
    print("OK" if not problems else f"{problems} problem(s)", f"- {len(PAIRS)} pairs checked")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
