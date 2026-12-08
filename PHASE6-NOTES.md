# Phase 6 Notes, Site Build Completion

Built and verified locally on 8 December 2026. Not deployed. No repo created.

## What was completed

The Phase 1 skeleton pages were still placeholders or carried SG-1 text. Phase 6 finished them:

- Start Here: the full 20 essential episodes page, chosen from the site's own data only. Method adjusted honestly after the first run: TNG has 29 story arcs, so a pure best-per-arc list overshot 20 and a pure arc list shut out The Best of Both Worlds (Q Who, 9.3, beat it as the Borg Threat arc's offer, 9.2). Final method, stated on the page: premiere and finale always in, the five highest TVMaze rated episodes overall next, then arc offers in rating order, then highest rated fill. The 20: Farpoint, Datalore, A Matter of Honor, The Measure of a Man, Q Who, Deja Q, Yesterday's Enterprise, Sins of the Father, The Best of Both Worlds Parts I and II, The Wounded, Redemption II, Unification II, Time's Arrow, True Q, Chain of Command Part II, Face of the Enemy, Timescape, Preemptive Strike, All Good Things Part II.
- Timeline: all 7 seasons with premiere and finale air dates and titles, episode counts, and stardate ranges computed from the episode data.
- Study Room: real counts read from the episode files, 0 of 178 watched, 534 preset study questions, per season breakdown with start links.
- AI Studio: full page with six lanes and copy-ready prompts inline: image (scene, character, map), NotebookLM slide deck, audio overview, video overview, shorts pack, and lane 4 Make the clip, which works from the moments on episode pages and the Moments queue. House rules carried over: in-universe descriptions only, no actor likenesses, nothing invented.
- Downloads page: rebuilt to list all 7 season packs and the interviews pack (121 moments, 25 sources), with single sheets explained.

## Retheme and stale copy sweep

The clone had never been fully rethemed. Fixed: the Base footer still described Stargate SG-1 and 213 episodes, linked "New to SG-1?", credited the Stargate Wiki and the SG-1 TVMaze page, and named the SG-1 repo; all now TNG, with TVMaze show 491, Chakoteya and Memory Alpha credits, the TNG repo name, and a sister site link to the SG-1 Companion. The large text toggle's storage key renamed from sg1-large-text to tng-large-text. Stale "Phase 1 test set" copy removed from the Episodes, Library, People, Interviews and Moments indexes and detail pages, and from EpisodeView ("overall in this Phase 1 test set"). A full sweep of the built site finds no stale text left.

## Faults found by the Phase 6 checks and fixed

- Every episode page had two h1 headings: EpisodeView renders one, and every episode file's body also began with a Markdown title line. Title lines removed from all 178 files; the downloads generator now prepends the title to each study sheet so the sheets keep theirs.
- One broken internal link in 534 pages: Daniel Stewart's people page linked to a Batai library entry that does not exist. The people template now links a character name only when the library entry exists.
- Final link check across all 534 built pages: zero broken internal links. One h1 per page, viewport and skip link present, no images without alt attributes on the sampled pages.
- Search index covers 523 entries: 178 episodes, 282 library entries, all 38 people, 25 interviews. (The Phase 5 count of 39 people pages included the People index page itself; there are 38 people.)

## Build state

Validation passed: 178 episodes, 121 interview moments, library counts match episode files. 534 pages built. Downloads regenerated: 178 episode sheets, 7 season packs, 121 interview moments in the pack.

## Next

Phase 7 is the SG-1 style diagnostics run across 10 areas, producing a numbered fix list, fixes applied and re-verified before any deploy. Phase 8 (GitHub repo and Vercel import) needs Phil in Chrome for the same two steps as SG-1.
