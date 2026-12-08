# Phase 4 notes, 7 Dec 2026

Done. Gate check passed.

## What was built
- Curation from the real numbers: of 1,845 distinct names in the episode files, the library takes every name appearing in 2 or more episodes (243), all 29 story arcs, a hand picked set of notable one appearance names (Hugh, Lal, Kamin, Armus, Boothby, Bruce Maddox, Berlinghoff Rasmussen, Alidar Jarok, Amanda Rogers, the Ancient Humanoid and their like), and the 25 Phase 1 entries.
- 10 writing agents, grouped by category, wrote the entries from context files carrying each name's real episode list and TVMaze actor data: data/library/entries-*.json.
- Normalisation pass before generation: 6 variant pairs merged into canonical names, with the episode files corrected to match (14 files touched): Tractor Beam, Cloaking Device, Observation Lounge, Phaser, Photon Torpedo, Honor. No duplicate pages.
- 282 library entries generated at src/content/library/, each with category, actor, faction, ship class where established, and first episode, last episode and episode count computed from the episode files themselves. The 25 Phase 1 entries got real bodies, replacing their placeholder text.

## Verification
- Build passes end to end: validation passed (178 episodes, 5 interview moments, library counts match episode files), downloads regenerated, 478 pages built (up from 221).
- Sample checks on the rendered site: the Data entry shows 175 episodes, the Natasha Yar entry links S03E15, the library holds 282 entry pages plus its index.
- Actor discipline: every character actor is confirmed or honestly blank. Two blanks stand: Palmer, a background crew name with no confirmable performer, and Spot, played by several cats with no single credited performer. Factions left blank where no affiliation honestly fits (Lore, Minuet, Armus, Moriarty and others).

## Entry counts by category
92 characters, 56 concepts, 38 technology, 29 arcs, 25 locations, 19 species, 17 planets, 12 starships. Total 282 after the 6 merges, against 288 written.

## What is not in the library, by design
About 1,560 one appearance names stay as plain text on the episode pages. They can be promoted later if a name earns an entry, the same way the SG-1 library grew. The validator's count check keeps every built entry exact, and a name with no entry simply does not link.

## Next
Phase 5: the interview corpus. Launch set of 25 interviews starting with The 7th Rule, moments verified against their episode scenes, each moment carrying its Tella ask and Facebook draft fields, aimed first at the highest value episodes: Yesterday's Enterprise (done, the Crosby exemplar), The Best of Both Worlds, The Inner Light, Darmok, Cause and Effect, Chain of Command, Tapestry, All Good Things, plus Chaos on the Bridge, The Center Seat TNG episode, and the main cast commentaries for the pilot and the finale.
