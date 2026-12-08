# Phase 7 Notes, Diagnostics and Fixes

Run and fixed locally on 8 December 2026. Not deployed. No repo created.
Method: the SG-1 10 area diagnostic, run by two agents (quote verification, download correctness) plus scripted checks against the master data and the built site.

## The 10 areas

1. Persistence and data truth: PASS. All 178 episode files match the verified master list on every field (title, air date, writer, director, production code, runtime, rating, stardate): zero differences. No empty images, no zero ratings. The only missing stardates are the 6 documented in Phase 2.
2. Schema: PASS. Validator green; no field is silently defaulting over a real gap.
3. Enrichment honesty: PASS after fixes 3 to 5 below. 25 quotes checked against the Chakoteya transcripts across 8 episodes: 22 confirmed word for word, 3 wording faults found and corrected, no wrong speakers, none invented. Both lines Phase 3 flagged as resting only on quote collections were checked against the transcripts and are CONFIRMED: the Q verdict line in All Good Things Part 1 is word for word, and the Troi line in Thine Own Self is an exact excerpt. Both flags are cleared. Record correction: the Phase 3 flag pointed at S07E17; Thine Own Self is S07E16 (S07E17 is Masks, whose three quotes were also checked and confirmed).
4. Junk entries: PASS. All 282 library names audited: none overlong, no raw wiki strings, no duplicates.
5. Link types: PASS. Library counts are computed from episode files and re-verified by the validator every build; membership was restored exactly from the Phase 4 build in the Phase 5 repair.
6. Image loading: PASS. A random sample of 12 TVMaze stills across all seasons returned HTTP 200 for every one; every episode carries an image.
7. Search accuracy: PASS. Sample queries (borg, picard, yesterday, darmok, crosby, holodeck, episode codes) return the right episodes, library entries, people and interviews. Index holds 523 entries.
8. Download correctness: PASS after fixes 1 and 6. An agent read 5 episode sheets, 2 season packs and the interviews pack line by line against the sources: every section verbatim, season packs complete and in order, pack count 121 of 121, no garbling anywhere.
9. Build log: PASS. Clean build, no warnings, dist 11 MB.
10. Mobile rendering: PASS after fix 7. Viewport, skip link, one h1 per page and alt attributes verified in Phase 6; the one gap was table density at phone widths.

## The fix list, all applied and re-verified

1. Empty timestamps rendered as dangling punctuation in four places: episode moment cards (a trailing separator plus a note claiming a timestamp was "not yet verified against the recording" for print sources that never had one), the Moments page, study sheets ("at :") and the interviews pack ("· ·"). Fixed in EpisodeView, the Moments page and the downloads generator. Print moments now carry an honest note: "Print source: no timestamp given. This moment is paraphrased from the published source linked on the interview page." Video moments with unverified timestamps keep the original warning, and verified timestamps are untouched.
2. Speaker name inconsistency: "D.C. Fontana" in two interview files against "D. C. Fontana" in the third and in her people entry. Normalised everywhere, including the source JSON.
3. Cause and Effect (S05E18): the abandon ship quote was shown as a completed repeat; in every loop of the episode the explosion cuts it off. Corrected to the transcript form, ending "Repeat, all hands abandon..."
4. Tapestry (S06E15): the Q quote spliced two separate lines with a Picard line between them. Replaced with the single exact line: "Welcome to the afterlife, Jean-Luc. You're dead."
5. Thine Own Self (S07E16): the Crusher quote dropped words. Corrected to the transcript: "It's not every doctor who gets to command a starship, even if it is the night shift."
6. Study sheets carried no facts block, while the Downloads page said they carry the facts (the SG-1 sheets do carry one). The generator now adds the facts block to every sheet: season and episode, first aired, production code, writer, director, runtime, TVMaze rating, and stardate where one exists. The page copy is now true.
7. Timeline table at phone widths: the small screen media query now tightens table font and cell padding.

## Known open items, deliberate

- S03E23 Sarek story credit: the Phase 2 conflict left open on purpose, with the note carried in the master data.
- Crosby moments 2 to 5: timestamps unverified, flagged on the page, awaiting a check against the recording itself.
- Print source moments carry clip status "idea" until a video source exists. That is the design, not a gap.

## Build state after fixes

Validation passed: 178 episodes, 121 interview moments, library counts match. 534 pages. Downloads regenerated with facts blocks: 178 sheets, 7 season packs, 121 moments.

## Next

Phase 8 is deploy: create the GitHub repo phillipalcock/star-trek-tng-companion and import it into Vercel, both in Phil's Chrome (the connector cannot create repos and lacks Vercel team access, the same two steps as SG-1), push in batches with SHA verification, then verify the live site page by page.
