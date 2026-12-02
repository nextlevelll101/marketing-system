# Fitness pack changelog

Each client pins a pack version. A new version never changes a pinned client's warnings until the agency moves the client to it.

## 0.1.0 (draft), 3 Dec 2026
- 4 pillars (technique 35%, journey 25%, myths 20%, interviews 20%) and 6 formats, each with an Egyptian Arabic and an English example.
- 23 dictionary entries: 17 audience words, 3 banned, 3 sensitive.
- 8 review rules, each with sources and tests:
  - numeric weight promise in a time frame;
  - before-and-after or a person without consent;
  - minors;
  - supplement claims;
  - disease claims;
  - Meta 18+ for weight-loss ads;
  - body shaming;
  - guarantees.
- Approval path: team, then coach, then client (merged with the coach by default when they are the same person).
- 3 metrics measured without platform APIs: inquiries, bookings, subscriptions.
- Prompt templates: script.md, tone.md, and baseline.md (blind test only).

### Source status
- Read directly on 3 Dec 2026: Meta Advertising Standards, Health and Wellness page. Its change log shows a Jul 23, 2026 block next to the current block, and the two differ on before-and-after and on negative self-perception. Two older Meta pages (personal health and appearance, unrealistic outcomes) return 404.
- From search summaries only, not yet read in full: Egypt Consumer Protection Law 181/2018, Personal Data Protection Law 151/2020 with its 2025 Executive Regulations, and the Egyptian Drug Authority 2026 advertising FAQs and Decree 590/2021. Read the exact articles before any rule leaves draft.
- None of this is legal review.

### Known limits
- Text patterns can't see images: rules 002 and 003 also need a media tag and a consent record from the workspace.
- The numeric-promise rule needs a weight-loss word in the same sentence, so "رفعت 100 كيلو في شهرين" (strength) passes. Promises with no digit ("هتبقى مقاس M في شهر", "هتنزل مقاسين") are not caught. Other phrasings may slip through too.
- Gulf dialect has one dictionary entry so far.
