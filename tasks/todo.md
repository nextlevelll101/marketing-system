# ContentOS plan and checklist

Source of truth for the plan: ContentOS master prompt (Desktop/ContentOS_master_prompt.md, received 2 Dec 2026).

## Stage 1: Research (in progress)
- [x] 7.1 Environment check, research/ and research/raw/ (gitignored), this file
- [x] 7.2 research/pacehaus-reel.md: metadata, structure, takeaways, shot list 0:00-0:58; transcript in research/raw/pacehaus-reel-transcript.md
- [ ] 7.2 Shot list 0:58-3:03 (waiting for permission to download the reel, method A)
- [x] 7.3 research/pacehaus-teardown.md: every page in Appendix F, incl. /ar (blog topic pages not read individually)
- [x] 7.4 Instagram presence section (logged-out view only)
- [x] 7.5 research/gap-analysis.md: table, thinnest MVP, pricing comparison, top 5 risks
- [ ] Gate 1: summary sent 2 Dec 2026, waiting for "approved"

## Stage 1 gate
- [x] Gate 1 approved 2 Dec 2026, with the layer-style MVP (decision 1), transcript kept in research/raw/, git init.

## Stage 2: Workspace (branch stage-2-workspace)
- [x] Skeleton, GLOSSARY.md, CLAUDE.md, review brief
- [ ] Skills and plugins (user types the commands; claude CLI is blocked by lean-ctx for me)
- [x] Six reviewer subagents
- [x] Eval run 1 on branch eval/agents (evals/agents/RESULTS.md): 6 of 6 caught
- [ ] Re-run evals with the real subagents after a session restart
- [ ] Gate 2

## Stage 3: Design
- [ ] Design system (two brand directions), design/brief.md, prototype S1-S12, design review
- [ ] Gate 3

## Stage 4: Validation
- [ ] Fitness Niche Pack v0, blind test on my content, interview kit, medical outline
- [ ] Gate 4

## Stage 5: MVP build (only after "build approved")
- [ ] Stack ADR, spec, tickets, slices

## Open questions for the next gate
- The full reel transcript sits in research/raw/pacehaus-reel-transcript.md, not in research/pacehaus-reel.md, because hard rule 3 keeps competitor transcripts in the gitignored folder. 7.2 asked for it in the main file. Recommend keeping it in raw/.
- Folder is not a git repo yet. Recommend `git init` here (the folder is empty and dedicated to ContentOS).
- No Whisper model is downloaded for whisper.cpp; transcription of the reel audio needs one (about 1.5 GB for large-v3, or 466 MB for small).

## Status 2 Dec 2026
- User approved downloading the reel and the Whisper small model. Model saved to C:\Users\lenovo\AppData\Local\whisper-cpp\models\ggml-small.bin (488 MB).
- Reel download, audio extraction and transcription are blocked by the lean-ctx allowlist (yt-dlp, ffmpeg, whisper-cli). Waiting for the user to allow them.
- User wrote "build approved" while Stage 1 was still open. Asked whether that means skipping gates 1 to 4. If yes, log the risk here: the deck's rule is no MVP before a paid pilot.

## Environment notes
- lean-ctx shell allowlist blocks some commands (claude, nvidia-smi, inline python). The user adds them with `lean-ctx allow <cmd>`.
