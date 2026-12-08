# Phase 1 notes, 7 Dec 2026

Built and verified locally. Not deployed. No GitHub repo, no Vercel project yet.

## What was built
- Schemas in src/content.config.ts: episodes, library, people, interviews with embedded moments. Moment fields include hookLine, claim, format, episode, scene, verdict, clipStatus, tellaAsk, facebookPost, timestampVerified.
- Count rule fixed: 178 episodes, TVMaze and syndicated count. Farpoint and All Good Things counted as two each. Written in README and on the plan.
- Test episode 1: S01E01 Encounter at Farpoint (Part 1 in the 178 count). Facts checked in Wikipedia and Cygnus-X1 and TVMaze: aired 28 Sep 1987, Fontana and Roddenberry, Corey Allen, production 101, stardate 41153.7, TVMaze rating 7.3, TVMaze still. No interview moments, and the rendered page correctly shows no As told in interviews section.
- Test episode 2: S03E15 Yesterday's Enterprise. Facts checked in Wikipedia and Cygnus-X1 and TVMaze: aired 19 Feb 1990, story Ganino and Stillwell, teleplay Behr, Manning, Beimler and Moore, David Carson, production 163, stardate 43625.2, TVMaze rating 8.7, TVMaze still.
- Crosby exemplar as real data: interview file for The 7th Rule T7R #275 with all 5 moments, Tella asks and end cards. Moment 1 (technobabble, 00:13:12, clip made by Phil) marked timestamp verified. Moments 2 to 5 marked timestamp unverified, and the page says so, because their times came from Gemini notes and have not been checked against the recording yet.
- Library: 25 curated entries linked from the two test episodes. People: 6 entries.
- Pages built: home (opens at S01E01), episode pages, episodes index, library index and entries, people index and entries, interviews index and entry, moments index, downloads, start here, study room, timeline, AI Studio with the Make the clip lane.
- Scripts: validate.mjs (SG-1 rules, including unique per episode library counts and a junk string length check), generate-downloads.mjs (episode sheets gain an As told in interviews section, plus season packs and an interviews pack), generate-search-index.mjs (episodes, library with zero counts suppressed, people, interviews).

## Verification, run 7 Dec 2026
- npm run build passes: validation passed (2 episodes, 5 moments, library counts match), downloads generated (2 sheets, 2 season packs, 5 moments in pack), search index 34 entries, Astro built 45 pages.
- Rendered S03E15 page contains the As told in interviews section, all 5 moments, 4 unverified timestamp flags, and the Tella asks.
- Rendered S01E01 page and the home page contain no interview section. That is the empty case working as designed.
- S03E15 download sheet contains its interview section. S01E01 sheet does not.
- Known test set artefact: Prev and Next in the test set jump between S01E01 and S03E15, because only two episodes exist yet. The pages label counts as Phase 1 test set. This resolves in Phase 2 when all 178 episodes exist in order.

## Gate
Phil to approve the two test pages (design, interview section, unverified flagging) before Phase 2 bulk work starts.
