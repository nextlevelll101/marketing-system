"""Validate a Niche Pack file and run each rule's test examples.

Usage: python -I tools/check_pack.py packs/fitness/pack.json
Exit code 0 when everything passes, 1 otherwise. Standard library only.
"""
import json
import re
import sys

SEVERITIES = {"info", "warn", "needs-approval"}
SENTENCE_SPLIT = re.compile(r"[.!?؟\n]+")


def compile_all(patterns):
    return [re.compile(p, re.IGNORECASE) for p in patterns or []]


def rule_matches(rule, text, flags=()):
    m = rule["match"]
    if m.get("when_flags") and not set(m["when_flags"]) <= set(flags):
        return False
    all_p, any_p = compile_all(m.get("all")), compile_all(m.get("any"))
    units = SENTENCE_SPLIT.split(text) if m.get("scope") == "sentence" else [text]
    for u in units:
        if all(p.search(u) for p in all_p) and (not any_p or any(p.search(u) for p in any_p)):
            return True
    return False


def check(pack):
    errors = []
    err = errors.append

    for key in ("id", "version", "name", "notice", "pillars", "formats", "dictionary", "rules", "approval_path", "metrics"):
        if key not in pack:
            err("missing top-level key: " + key)

    share = sum(p.get("share", 0) for p in pack.get("pillars", []))
    if share != 100:
        err("pillar shares add up to %d, not 100" % share)

    formats = pack.get("formats", [])
    if not 5 <= len(formats) <= 8:
        err("expected 5 to 8 formats, found %d" % len(formats))
    pillar_ids = {p["id"] for p in pack.get("pillars", [])}
    for f in formats:
        if f.get("pillar") not in pillar_ids:
            err("format %s: unknown pillar %r" % (f.get("id"), f.get("pillar")))
        for part in ("hook", "body", "cta"):
            for lang in ("ar", "en"):
                if not f.get(part, {}).get(lang) or not f.get("example", {}).get(lang, {}).get(part):
                    err("format %s: missing %s.%s or its example" % (f.get("id"), part, lang))

    for d in pack.get("dictionary", []):
        if d.get("type") not in {"audience", "banned", "sensitive"}:
            err("dictionary %r: bad type" % d.get("instead"))
        if d.get("type") == "audience" and not d.get("say"):
            err("dictionary %r: audience word needs 'say'" % d.get("instead"))

    seen = set()
    for r in pack.get("rules", []):
        rid = r.get("id", "?")
        if rid in seen:
            err("duplicate rule id " + rid)
        seen.add(rid)
        if not rid.startswith(pack.get("id", "") [:3] + "-"):
            err(rid + ": id should start with the niche prefix")
        if r.get("severity") not in SEVERITIES:
            err(rid + ": bad severity")
        if not r.get("jurisdiction"):
            err(rid + ": missing jurisdiction")
        for field in ("title", "message"):
            if not (r.get(field, {}).get("ar") and r.get(field, {}).get("en")):
                err(rid + ": %s needs ar and en" % field)
        rw = r.get("rewrite", {})
        if not (rw.get("en") and rw.get("ar", {}).get("masc") and rw.get("ar", {}).get("fem")):
            err(rid + ": rewrite needs en and ar.masc and ar.fem")
        srcs = r.get("sources") or []
        if not srcs:
            err(rid + ": no sources")
        for s in srcs:
            if not s.get("url", "").startswith("https://") or not re.match(r"\d{4}-\d{2}-\d{2}$", s.get("checked", "")):
                err(rid + ": source needs an https url and a checked date")
            if s.get("how") not in {"read", "search-summary"}:
                err(rid + ": source 'how' must be read or search-summary")
        try:
            compile_all(r["match"].get("all"))
            compile_all(r["match"].get("any"))
        except (re.error, KeyError) as e:
            err(rid + ": bad match: %s" % e)
            continue
        flags = r["match"].get("when_flags", [])
        tests = r.get("tests", {})
        if not tests.get("flag") or not tests.get("pass"):
            err(rid + ": needs flag and pass test examples")
        for t in tests.get("flag", []):
            if not rule_matches(r, t, flags):
                err("%s: should flag but did not: %s" % (rid, t))
        for t in tests.get("pass", []):
            if rule_matches(r, t, flags):
                err("%s: flagged but should pass: %s" % (rid, t))

    for step in pack.get("approval_path", []):
        if not step.get("name", {}).get("ar") or not step.get("name", {}).get("en"):
            err("approval step %s: name needs ar and en" % step.get("id"))
    for m in pack.get("metrics", []):
        if not m.get("how", {}).get("ar") or not m.get("how", {}).get("en"):
            err("metric %s: 'how' needs ar and en" % m.get("id"))
    return errors


def main():
    path = sys.argv[1]
    with open(path, encoding="utf-8") as fh:
        pack = json.load(fh)
    errors = check(pack)
    n_tests = sum(len(r.get("tests", {}).get("flag", [])) + len(r.get("tests", {}).get("pass", [])) for r in pack.get("rules", []))
    if errors:
        sys.stdout.reconfigure(encoding="utf-8")
        print("\n".join("FAIL " + e for e in errors))
        sys.exit(1)
    print("OK %s %s: %d rules, %d rule tests, %d formats, %d dictionary entries" % (
        pack["id"], pack["version"], len(pack["rules"]), n_tests, len(pack["formats"]), len(pack["dictionary"])))


if __name__ == "__main__":
    main()
