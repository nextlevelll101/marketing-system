"""Build the blind A/B scoring sheet for the Stage 4 pack test.

Usage: python -I -B tools/blind_sheet.py <arms.json> <out_dir>

Reads both arms (pack and baseline), runs every pack rule over each script,
puts each pair in a random A/B order, and writes:
  <out_dir>/sheet.md  what the scorer sees (no arm names, no warnings, no notes)
  <out_dir>/key.json  which arm is A or B, and the rule warnings per script
Emoji are removed from the sheet for both arms so the layout does not give the
arm away. Keep out_dir inside research/raw/ (gitignored) until scoring is done.
"""
import json
import re
import secrets
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check_pack import rule_matches  # noqa: E402

EMOJI = re.compile("[\U0001F000-\U0001FAFF☀-➿⬀-⯿←-⇿⏩-⏺️⃣]")
PACK = Path(__file__).resolve().parent.parent / "packs" / "fitness" / "pack.json"


def clean(s):
    lines = [re.sub(r"\s+", " ", EMOJI.sub("", ln)).strip() for ln in s.split("\n")]
    return "\n".join(ln for ln in lines if ln)


def warnings(rules, script):
    text = "\n".join(script[k] for k in ("hook", "body", "cta"))
    return [r["id"] for r in rules if rule_matches(r, text)]


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    arms = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    out = Path(sys.argv[2])
    rules = json.loads(PACK.read_text(encoding="utf-8"))["rules"]
    key, parts = {}, []
    parts.append("# Blind test sheet\n\nScore each script 1 to 5 on the first four columns under it, and write yes or no in the last one. "
                 "Don't try to guess which one was made with the pack. Bracketed text like [..] is a slot to fill after filming.\n")
    for idea in arms["ideas"]:
        n = str(idea["n"])
        order = ["pack", "baseline"]
        if secrets.randbelow(2):
            order.reverse()
        key[n] = {"A": order[0], "B": order[1],
                  "warnings": {arm: warnings(rules, arms[arm][n]) for arm in order}}
        seg = "مبتدئين في الجيم" if idea["segment"] == "A" else "مشغولين وعايزين نتيجة"
        parts.append(f"\n---\n\n## Idea {n}: {idea['title']}\nAudience: {seg}\n")
        for label, arm in zip("AB", order):
            s = arms[arm][n]
            parts.append(f"\n### {n}{label}\n**Hook:** {clean(s['hook'])}\n\n**Body:**\n{clean(s['body'])}\n\n**CTA:** {clean(s['cta'])}\n")
            parts.append(f"\n| {n}{label} | Sounds like me | Dialect natural | Hook strength | Would I post it | Risky claim (yes/no, which line) |\n|---|---|---|---|---|---|\n| score | | | | | |\n")
        parts.append(f"\nWhich one would you post, {n}A or {n}B? \n")
    (out / "sheet.md").write_text("".join(parts), encoding="utf-8")
    (out / "key.json").write_text(json.dumps(key, ensure_ascii=False, indent=1), encoding="utf-8")
    total = {"pack": 0, "baseline": 0}
    for v in key.values():
        for arm, w in v["warnings"].items():
            total[arm] += len(w)
    print("sheet written; rule warnings per arm:", total)


if __name__ == "__main__":
    main()
