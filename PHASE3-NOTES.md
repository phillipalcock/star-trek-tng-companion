# Phase 3 notes, 7 Dec 2026

Done. Gate check passed.

## What was built
- Guest cast for all 178 episodes pulled from the TVMaze API: 1,139 guest credits, no episode empty. Saved at data/cast.json and written into every episode file's Guest cast section (character, actor, capped at 15 per episode).
- 14 enrichment agents, two per season, wrote data/enrichment/s01a.json to s07b.json: 176 episodes (all except the two preserved Phase 1 pages). Each episode: summary in the agent's own words, plot in 4 to 6 paragraphs including the ending, quotes verified against the Chakoteya transcripts or Memory Alpha before inclusion, 2 to 4 checkable trivia items, link lists for characters, planets, species, starships, technology, locations, arc and concepts, and exactly 3 study questions.
- Generation script merged master list, enrichment and cast data into all 178 files in src/content/episodes/. S01E01 kept its Phase 1 page. S03E15 kept its approved exemplar body, with only the writer line harmonised to the master list format (Story by / Teleplay by).
- Library episode counts for the existing 25 entries recomputed from the new episode files, so validation stays green.

## Verification
- Build passes end to end: validation passed (178 episodes, 5 interview moments, library counts match), downloads generated (178 episode sheets, 7 season packs), search index rebuilt, 221 pages built (up from 45 in Phase 1).
- Spot checks on the rendered site: S03E15 still carries its As told in interviews section; S01E01's Next is now S01E02, so the Phase 1 test set jump is gone; Chain of Command Part II renders "There are four lights" exactly as the transcript has it.
- Quote discipline held: episodes where a third line could not be verified ship with 2 quotes (Liaisons, Gambit Part I, The Survivors, The Hunted, Final Mission, Timescape, Silicon Avatar, Preemptive Strike, All Good Things Part 1). One quote was dropped at the merge: a Violations line sourced from a clip summary rather than a transcript, leaving that page with 1 solid quote. Two All Good Things and Thine Own Self lines rest on quote collections rather than a full transcript read; the Season 7 agent flagged them itself, and they are noted for the Phase 7 QA pass.
- Corrections caught during enrichment: the Code of Honor treaty line is Lutan's, not Picard's; Moriarty's "I think, therefore I am" belongs to Ship in a Bottle, not Elementary Dear Data, and appears only on the Season 6 page.

## The Phase 4 sizing fact
The 178 episode files carry 4,414 library links across 1,845 distinct names. Only 25 names have library entries so far. The plan estimated 400 to 480 library entries, which assumed curation. The honest position: most of the 1,845 are one appearance guest characters, planets and devices. Building a full entry for every name would be about 1,800 pages of thin content. The recommendation for Phase 4 is the SG-1 approach: full entries for recurring and notable names (roughly the plan's 400 to 480), one appearance names stay as plain text on the episode pages until an entry earns its place, and the validator's count check keeps every built entry exact.

## Next
Phase 4: library build with the curation above, entries written per category in agent waves, counts recomputed, zero junk entries.
