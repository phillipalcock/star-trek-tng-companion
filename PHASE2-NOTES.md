# Phase 2 notes, 7 Dec 2026

Done. Gate check passed, with the conflict log attached for Phil to see.

## What was built
- data/tvmaze-episodes.json: all 178 episodes from the TVMaze API (show 491), title, air date, runtime, rating, still, summary, in series order. Season counts 26, 22, 26, 26, 26, 26, 26.
- data/seasons/season-1.json to season-7.json: writer, director, production code and stardate for every episode, each cross-checked in Wikipedia's episode lists and Cygnus-X1 by one research agent per season.
- data/master-episodes.json and data/master-episodes.md: the merged master list, 178 rows, every field filled except stardate where none exists.
- data/conflict-log.md: every disagreement and how it was resolved.

## Gate check
- 178 rows, no missing credits. Writer, director and production code are filled for all 178. Air date, runtime, rating and still are filled for all 178.
- Stardate is empty for exactly 6 episodes, each documented as genuinely having none in the sources: S01E22 Symbiosis, S04E15 First Contact, S06E15 Tapestry, S07E02 Liaisons, S07E14 Sub Rosa, S07E26 All Good Things Part 2 (no separate stardate, the combined entry's 47988.1 sits on Part 1).
- Phase 1 anchors match: S01E01 and S03E15 in the master list agree with the published Phase 1 test pages on writer names, director, production code, stardate, air date and rating. The S03E15 writer string differs only in format (Story by and Teleplay by, against parentheses in Phase 1). Names are identical. The master format wins and the Phase 1 file will be harmonised when Phase 3 generates all episode files from the master list.
- 58 of 178 rows carry a note of some kind. Most are name forms (Rob vs Robert Bowman), pseudonym credits (Tracy Torme credited as Keith Mills and as Terry Devereaux, D. C. Fontana credited as J. Michael Bingham), or a verification gap where a Cygnus page header could not be read and other sources agreed unanimously. Those gaps are named per episode in the log, not hidden.

## Real disagreements, and how each was resolved
1. S01E19 Coming of Age stardate: Cygnus season list 41461.2 is a digit transposition. Corrected to 41416.2 (Wikidata, TMDB, episode guides).
2. S04E25 In Theory stardate: Cygnus 44923.3 is a digit transposition. Corrected to 44932.3 (Memory Alpha quoting the captain's log, Reactor, TMDB).
3. S04E14 Clues stardate: 44502.7 stands. The episode script on TrekCore opens with that log entry and Memory Alpha agrees. Wikipedia's article text, 44502.3, is the outlier.
4. S05E24 The Next Phase stardate: 45892.4 stands (Memory Alpha, Reactor, season sequence). Cygnus 45092.4 is a transposition.
5. S03E10 The Defector and S03E26 The Best of Both Worlds Part I stardates: the Cygnus episode pages repeat a neighbouring episode's stardate in error. Values taken from the Cygnus season list, 43462.5 and 43989.1.
6. S01E26 The Neutral Zone credits: the Cygnus episode page carries the credits of S01E25 Conspiracy in error. Wikipedia credits stand.
7. S06E25 Timescape air date: 14 June 1993 stands (TVMaze, Wikipedia). Cygnus gives 12 June.
8. S07E25 and S07E26 All Good Things production codes: 277 and 278 for the two part version. 747 is the combined two hour version's number, and 748 does not exist in any source checked. The Phase 2 brief's expectation of 747 and 748 was wrong and is corrected here.
9. Left open, recorded not resolved: S03E23 Sarek story credit. The Wikipedia table credits story and teleplay to Peter S. Beagle. Cygnus and the DVD credits support an unpublished story by Marc Cushman and Jake Jacobs under Beagle's teleplay. The master list follows the Wikipedia table and carries the full note, so it can be flipped in one edit if Phil prefers the on-screen form.

## Next
Phase 3 generates all 178 episode files from this master list, then enriches each with summary in our own words, plot in short chunks, quotes verified against transcripts, trivia and guest cast, in season batches with a verification agent per season.
