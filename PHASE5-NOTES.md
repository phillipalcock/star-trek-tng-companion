# Phase 5 Notes, Interview Corpus Launch Set

Built and verified locally on 7 December 2026. Not deployed. No repo created.

## What was built

- 24 new interview sources added by 12 extraction agents, alongside the Phase 1 Crosby exemplar: 25 sources, 121 moments in total (116 new).
- Sources: Chaos on the Bridge, The Center Seat (TNG episode "Queue for Q"), Gendel on The Inner Light, Menosky on Darmok, Piller on The Best of Both Worlds, Hurley on Q Who, Snodgrass on The Measure of a Man, Crosby on Skin of Evil, Moore on Tapestry, Braga on Cause and Effect, Chain of Command accounts (Stewart, Cox, Warner), Behr and Moore on Yesterday's Enterprise, Frakes on The Offspring, Unification accounts (Nimoy, Berman, Piller, Lenard), Doohan and Moore on Relics, Echevarria on Lower Decks, Moore on The Pegasus, Braga on Parallels, Farpoint production accounts (Fontana, Roddenberry, Justman), Moore and Braga on All Good Things, Piller on Family, Moore on Sins of the Father, Stewart on The Inner Light, Time's Arrow accounts.
- 33 new people entries created (writers, directors, producers, actors, hosts), 39 people pages in total. One duplicate removed: two Fontana slugs from different agents merged to d-c-fontana.
- Build passes: validation green (178 episodes, 121 interview moments, library counts match), 534 pages. Interview sections render on episode pages; the two documentary sources carry drafted Facebook posts, the print sources carry clip status "idea" honestly.

## Grounding standard, and where it bit

Every moment is paraphrased from text the agent actually opened. Exact quote hooks only where the words appear in the source read. Print sources carry no timestamps. Where no primary interview exists in readable form (Menosky, Piller, Hurley), the entry is framed as documented production accounts and says so in its source note. Weak spots flagged by the agents themselves: one Echevarria moment rests on a secondary summary; one Nimoy quote rests partly on search result text after a rate limit; the Menosky entry rests on a feature quoting his published book interviews. All are named in the files' rights notes.

## Fault found and fixed during this phase

Two Phase 5 agents independently reported garbled Plot sections in episode files. Root cause: most Phase 3 enrichment agents wrote the plot as one long string rather than a list of paragraphs, and the Phase 3 generator iterated it character by character, producing one character per line on about 159 episode pages. The Phase 3 and 4 spot checks missed it because they checked the two hand kept pages and index pages, not generated Plot bodies.

Fix applied: all 176 generated episode files regenerated with correct paragraph handling; link lists then restored exactly (library entry membership rebuilt from the Phase 4 build's own library pages, other names from the original enrichment data); TVMaze's "Captain Morgan Batestone" corrected to Bateson at the source. The validator now fails the build if an episode body contains more than five single character lines, so this fault cannot ship silently again.

## Left for later phases

- Facebook drafts for the print source moments, when Phil wants clip candidates from them.
- The two quote collection lines flagged in Phase 3 remain on the Phase 7 QA list.
- Interview tranches beyond the launch 25: The 7th Rule alone supports 100+ more, run as small waves of about 10 sources.
