"""Validate a Niche Pack file and run each rule's test examples.

Usage: python -I tools/check_pack.py packs/fitness/pack.json
Exit code 0 when everything passes, 1 otherwise. Standard library only.

Trust: run this only on packs from this repository. It compiles the pack's
regex patterns with Python's `re`, which has no timeout, so a hostile pack
could hang it. Packs uploaded by agencies (if ever allowed) need a separate
checker that uses a linear-time engine (RE2) in a sandboxed process.

Matching contract (the Stage 5 rules engine must do the same):
- Text and patterns are both normalised with normalize() before matching.
- scope "sentence": "all" and "any" must hit inside one sentence.
- A rule with "media" fires when the content carries that media tag, even with
  no text match; "unless_record" names the record that clears the rule.
- "when_flags": the rule applies only when every flag is set on the content.
"""
import json
import re
import sys

SEVERITIES = {"info", "warn", "needs-approval"}
SENTENCE_SPLIT = re.compile(r"[.!?؟\n]+")
TASHKEEL = re.compile("[ؐ-ًؚ-ٰٟـ]")  # diacritics and tatweel
FOLD = str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ة": "ه", "ى": "ي"})
MAX_TEXT = 5000  # characters per field; the build caps input to the same size


def normalize(s):
    return TASHKEEL.sub("", s).translate(FOLD)


def compile_all(patterns):
    return [re.compile(normalize(p), re.IGNORECASE) for p in patterns or []]


def rule_matches(rule, text, flags=(), media=(), records=()):
    m = rule["match"]
    if m.get("when_flags") and not set(m["when_flags"]) <= set(flags):
        return False
    if m.get("unless_record") and m["unless_record"] in records:
        return False
    if m.get("media") and m["media"] in media:
        return True
    all_p, any_p = compile_all(m.get("all")), compile_all(m.get("any"))
    text = normalize(text[:MAX_TEXT])
    units = SENTENCE_SPLIT.split(text) if m.get("scope") == "sentence" else [text]
    for u in units:
        if all(p.search(u) for p in all_p) and (not any_p or any(p.search(u) for p in any_p)):
            return True
    return False


def as_case(t):
    """A test case is a string, or {"text", "flags", "media", "records"}."""
    if isinstance(t, str):
        return t, None, (), ()
    return t.get("text", ""), t.get("flags"), t.get("media", ()), t.get("records", ())


def check(pack):
    errors = []
    err = errors.append
    if not isinstance(pack, dict):
        return ["pack is not a JSON object"]

    for key in ("id", "version", "name", "notice", "pillars", "formats", "dictionary", "rules", "approval_path", "metrics"):
        if key not in pack:
            err("missing top-level key: " + key)
    niche = pack.get("id", "")

    share = sum(p.get("share", 0) for p in pack.get("pillars", []))
    if share != 100:
        err("pillar shares add up to %d, not 100" % share)

    formats = pack.get("formats", [])
    if not 5 <= len(formats) <= 8:
        err("expected 5 to 8 formats, found %d" % len(formats))
    pillar_ids = {p.get("id") for p in pack.get("pillars", [])}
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
        if not isinstance(r, dict) or not isinstance(r.get("id"), str):
            err("rule without a string id")
            continue
        rid = r["id"]
        if rid in seen:
            err("duplicate rule id " + rid)
        seen.add(rid)
        if r.get("niche") != niche:
            err(rid + ": niche must be %r" % niche)
        if not rid.startswith(niche[:3] + "-"):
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
            if not str(s.get("url", "")).startswith("https://") or not re.match(r"\d{4}-\d{2}-\d{2}$", str(s.get("checked", ""))):
                err(rid + ": source needs an https url and a checked date")
            if s.get("how") not in {"read", "search-summary"}:
                err(rid + ": source 'how' must be read or search-summary")
        m = r.get("match")
        if not isinstance(m, dict) or not (m.get("all") or m.get("any") or m.get("media")):
            err(rid + ": match needs at least one of all, any or media")
            continue
        try:
            compile_all(m.get("all"))
            compile_all(m.get("any"))
        except re.error as e:
            err(rid + ": bad pattern: %s" % e)
            continue
        default_flags = m.get("when_flags", [])
        tests = r.get("tests", {})
        if not tests.get("flag") or not tests.get("pass"):
            err(rid + ": needs flag and pass test examples")
        for expect, cases in (("flag", tests.get("flag", [])), ("pass", tests.get("pass", []))):
            for t in cases:
                text, flags, media, records = as_case(t)
                hit = rule_matches(r, text, default_flags if flags is None else flags, media, records)
                if hit != (expect == "flag"):
                    err("%s: should %s but did not: %s" % (rid, expect, json.dumps(t, ensure_ascii=False)))

    for step in pack.get("approval_path", []):
        if not step.get("name", {}).get("ar") or not step.get("name", {}).get("en"):
            err("approval step %s: name needs ar and en" % step.get("id"))
    for m in pack.get("metrics", []):
        if not m.get("how", {}).get("ar") or not m.get("how", {}).get("en"):
            err("metric %s: 'how' needs ar and en" % m.get("id"))
    return errors


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        with open(sys.argv[1], encoding="utf-8") as fh:
            pack = json.load(fh)
        errors = check(pack)
    except (OSError, ValueError, AttributeError, TypeError) as e:
        print("FAIL could not check pack: %s" % e)
        sys.exit(1)
    if errors:
        print("\n".join("FAIL " + e for e in errors))
        sys.exit(1)
    n_tests = sum(len(r.get("tests", {}).get("flag", [])) + len(r.get("tests", {}).get("pass", [])) for r in pack["rules"])
    print("OK %s %s: %d rules, %d rule tests, %d formats, %d dictionary entries" % (
        pack["id"], pack["version"], len(pack["rules"]), n_tests, len(pack["formats"]), len(pack["dictionary"])))


if __name__ == "__main__":
    main()
