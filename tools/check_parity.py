"""Check that the prototype and the real system have the same MVP screens.

Prototype: the NAV list in prototype/app.js (screen ids S1...). Entries marked "out" are not
in the MVP, and S12 (the state gallery) is a prototype-only demo, so both are skipped.
Real system: the screen ids in frontend/src/routes.ts (NAV plus REVIEW_ROUTE).
Also checks that both load the same design-system stylesheets.

Usage: python -I -B tools/check_parity.py   (exits 1 on any mismatch)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROTO_ONLY = {"S12"}


def prototype_screens(src: str) -> set[str]:
    entries = re.findall(r'\["[\w-]+", "(S\d+)", "[^"]*", "[^"]*"(, "out")?\]', src)
    return {sid for sid, out in entries if not out and sid not in PROTO_ONLY}


def react_screens(src: str) -> set[str]:
    return set(re.findall(r"screen: '(S\d+)'", src))


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    proto = prototype_screens((ROOT / "prototype" / "app.js").read_text(encoding="utf-8"))
    react = react_screens((ROOT / "frontend" / "src" / "routes.ts").read_text(encoding="utf-8"))
    problems = []
    for sid in sorted(proto - react):
        problems.append(f"{sid} is in the prototype but not in the real system")
    for sid in sorted(react - proto):
        problems.append(f"{sid} is in the real system but not in the prototype")

    css = ("design-system/tokens.css", "design-system/components.css")
    proto_html = (ROOT / "prototype" / "index.html").read_text(encoding="utf-8")
    app_css = (ROOT / "frontend" / "src" / "index.css").read_text(encoding="utf-8")
    for f in css:
        if f"../{f}" not in proto_html:
            problems.append(f"prototype/index.html does not load {f}")
        if f"../../{f}" not in app_css:
            problems.append(f"frontend/src/index.css does not import {f}")

    react_icons = dict(re.findall(r"^  (\w+): '([^']+)',$", (ROOT / "frontend" / "src" / "icons.tsx").read_text(encoding="utf-8"), re.M))
    proto_src = (ROOT / "prototype" / "app.js").read_text(encoding="utf-8")
    block = proto_src.split("var ICON_PATHS = {", 1)[-1].split("};", 1)[0]
    proto_icons = dict(re.findall(r'^    (\w+): "([^"]+)"', block, re.M))
    for name in sorted(set(react_icons) | set(proto_icons)):
        if react_icons.get(name) != proto_icons.get(name):
            problems.append(f"icon {name} differs between frontend/src/icons.tsx and prototype/app.js")

    sys.path.insert(0, str(ROOT / "tools"))
    from sync_sub_niches import render
    generated = ROOT / "prototype" / "sub-niches.js"
    if not generated.exists() or generated.read_text(encoding="utf-8") != render():
        problems.append("prototype/sub-niches.js is out of date: run python -I -B tools/sync_sub_niches.py")

    for p in problems:
        print("MISMATCH", p)
    print("OK" if not problems else f"{len(problems)} problem(s)", f"- {len(proto)} MVP screens:", ", ".join(sorted(proto, key=lambda s: int(s[1:]))))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
