# Fitness pack changelog

Each client pins a pack version. A new version never changes a pinned client's warnings until the agency moves the client to it.

## 0.1.0 (draft), 3 Dec 2026
- 4 pillars (technique 35%, journey 25%, myths 20%, interviews 20%) and 6 formats, each with an Egyptian Arabic and an English example. The Arabic examples address a masculine reader, and the script prompt converts them to the segment's gender.
- 23 dictionary entries: 17 audience words, 3 banned, 3 sensitive.
- 8 review rules, each with a niche, sources and 76 tests in total:
  - numeric weight promise in a time frame;
  - a person or before-and-after without consent;
  - minors;
  - supplement claims;
  - disease claims;
  - Meta 18+ for weight-loss ads;
  - body shaming;
  - guarantees.
- Approval gate: no final approval while a needs-approval rule is open. Only the named consent record clears it.
- Approval path: team, then coach, then client (merged with the coach by default when they are the same person).
- 3 metrics measured without platform APIs: inquiries, bookings, subscriptions.
- Prompt templates: script.md and tone.md (system and user split, a random fence, caps, an output schema), plus baseline.md (blind test only).
- Matching contract (tools/check_pack.py):
  - Text and patterns are normalised (diacritics and tatweel removed; أ إ آ → ا, ة → ه, ى → ي) before matching.
  - "all" and "any" must hit inside one sentence.
  - A media tag fires a rule on its own.
  - A named record clears it.

### Source status
- Read directly on 3 Dec 2026: Meta Advertising Standards, Health and Wellness page. Its change log shows a Jul 23, 2026 block next to the current block, and the two differ on before-and-after and on negative self-perception. Two older Meta pages (personal health and appearance, unrealistic outcomes) return 404.
- From search summaries only, not yet read in full: Egypt Consumer Protection Law 181/2018, Personal Data Protection Law 151/2020 with its 2025 Executive Regulations, and the Egyptian Drug Authority 2026 advertising FAQs and Decree 590/2021. Rule messages built on them say "our reading", or state pack policy, rather than law. Read the exact articles before any rule leaves draft.
- None of this is legal review.

### Known limits
- Patterns are keyword and number based. Promises with no digit or number word ("هتبقى مقاس M في شهر", "هتنزل مقاسين") are not caught, and other phrasings may slip through. Every miss found in review becomes a test.
- Some words are broad on purpose and will over-warn: "كرش" in any sentence, and "الضغط" next to "يقلل". Warnings never block generation.
- `re` has no timeout. The rules engine in the build must cap input (5,000 characters per field) and should use a linear-time engine for any pack not written in this repo.
- Gulf dialect has one dictionary entry so far.
