# The Star Trek: The Next Generation Companion
## Comprehensive Build Plan
Created: 7 December 2026, for Phil Alcock
Status: PLAN ONLY. No site built yet. Awaiting Phil's go on Phase 1.
Live SG-1 reference: https://stargate-sg1-companion.vercel.app/
Proposed live address: star-trek-tng-companion.vercel.app
Proposed repo: phillipalcock/star-trek-tng-companion

---

## 1. What you built for SG-1, analysed from the live site and the code

I read the live site page by page and the full source in ~/workspace/stargate-sg1-study-database/ on 7 Dec 2026.

### Stack that worked, to reuse exactly
- Framework: Astro 5, static site, no paid database
- Code and data: GitHub, free public repo (828 files pushed in 4 batches)
- Hosting: Vercel Hobby, free, Astro preset, build `npm run build`, output `dist`, every push to main redeploys
- Build pipeline: `node scripts/validate.mjs && node scripts/generate-downloads.mjs && node scripts/generate-search-index.mjs && astro build`
- Content: Markdown files in `src/content/episodes/` and `src/content/library/`, typed by Zod schemas in `src/content.config.ts`
- One big export JSON in `data/` as the single source the pages read for plot, quotes, trivia and guest cast
- Images: TVMaze stills, hotlinked, credited on the page. No images stored in the repo

### Scale of SG-1, checked
- 213 episodes, 10 seasons, 588 to 589 pages built
- 370 library entries in the export, 350 shown after zero-episode entries are suppressed
- 3,444 episode to library links
- 639 preset study questions, 3 per episode
- 213 Markdown study sheets plus 10 season packs, generated on every build so they cannot drift

### Page system, checked live
1. `/` Opens straight at S01E01 Children of the Gods. No landing page, no Mission Board. That decision is locked in for TNG too.
2. `/episodes/[code]` EpisodeView, 783 lines: facts line, still, Summary, Plot in short collapsible chunks, Quotes, Trivia, Guest cast with library links, Study questions, Download study sheet button, Recreate it with AI section, Prev and Next.
3. `/episodes/` All episodes grouped by season, with season story arcs, highest rated in the season, season pack download, and a card per episode (still, code, date, runtime, rating, one line of story). Filters by season, arc and character.
4. `/library/` and `/library/[slug]` Categories: Characters, Story arcs, Races and factions, Planets, Technology, Philosophy concepts, Locations. Each entry: short description, longer note, first and last episode, episode count, full episode list, all cross linked.
5. `/study-room/` Watched count, questions count, per season progress and start links. On the static Vercel version the personal tracker is read only from the files (0 of 213 watched), the live editing lived in the Muse space version.
6. `/timeline/` Season premiere, finale and episode counts table.
7. `/downloads/` Every episode sheet and season pack as .md, free, for Obsidian, Notion or any notes app.
8. `/start-here/` The 20 essential episodes, chosen from the site's own data only: premiere and finale always in, best rated episode per arc, then highest rated overall, back in series order.
9. `/ai-studio/` How to use the per episode AI prompts: Nano Banana Pro scene, character and map images, NotebookLM slide deck, audio overview, video overview, and a shorts pack.
10. Header on every page: search (from generated search-index.json), large text toggle, reading progress bar.

### Episode file schema, SG-1 (frontmatter)
title, code, season, episode, airDate, writer, director, productionCode, runtime, tvmazeRating, image, watched, watchedDate, rating, planet[], characters[], races[], technology[], arc[], concepts[]
Body: Summary, Plot, then the export supplies quotes, trivia, guest cast and questions at render time.

### Library file schema, SG-1 (frontmatter)
name, slug, category, actor, faction, gateAddress, firstEpisode, lastEpisode, episodeCount
Body: one line description, longer note, Episodes list.

### Lessons from the SG-1 diagnostics, to design out from day 1 for TNG
The 7 Dec diagnostics found, and the 17 fixes fixed, these. TNG starts with them already applied:
- Failed wiki fetches were marked enriched and froze empty. Rule: an episode is only marked enriched when plot, appearances and production code are all present, and the validator fails the build otherwise.
- Junk library entries from raw wiki strings (a planet called Planet, a race called The Trust). Rule: curated allow list for library names, no raw string becomes an entry without a check.
- Production codes shuffled in Season 10. Rule: production codes cross checked against a second source.
- Mentioned only characters linked as appearing. Rule: links carry a type, appears vs mentioned, and only appears counts in episodeCount.
- No indexes, all 213 cards rendered at once, unscoped refetches. On a static site this becomes: paginate or group by season (already done), lazy load stills, keep the search index small.
- No error boundary. Rule: validator script runs first in the build and stops it on any malformed file.

### What SG-1 does NOT have, that TNG must add
- No interview layer at all. No people who made the show, no behind the scenes sources, no link from what an actor said to the scene they described.
- No clip or Facebook layer. The SG-1 AI Studio makes images and decks. It does not make your Said It Show It clips or their Facebook posts.
- Those two gaps are the whole reason the TNG site is not just a clone. They are designed in Section 4 below.

---

## 2. What TNG is, in numbers

- Star Trek: The Next Generation, 7 seasons, 178 episodes, 28 Sep 1987 to 23 May 1994
- Season counts: S1 26, S2 22, S3 26, S4 26, S5 26, S6 26, S7 26. Total 178.
  Note: Encounter at Farpoint is 1 production episode shown as a double length premiere, and All Good Things is the double length finale. TVMaze and Memory Alpha count these slightly differently. The count rule must be fixed in Phase 1 and written on the site footer, exactly as SG-1 explained its 213 vs 214 count.
- That is 35 fewer episodes than SG-1, but the library is larger: more recurring species, ships, planets and technology, and 7 seasons of a much bigger guest cast.
- Main cast core: Picard, Riker, Data, Worf, La Forge, Troi, Dr Crusher, Wesley Crusher, Yar (S1), Pulaski (S2), Guinan recurring.
- Expected site scale at the same density as SG-1: about 520 to 560 pages, 178 episode sheets plus 7 season packs, 400 to 480 library entries, about 3,200 to 3,800 episode to library links, 534 study questions at 3 per episode, before the interview layer.

---

## 3. Sources, and the verification rule

Same rule as your other work: every episode fact checked in at least 2 independent sources, 3 for dates you will post about. No fact from a search snippet alone.

### Episode and library facts
1. Memory Alpha (memory-alpha.fandom.com) Primary for plot, appearances, production, species, ships, technology. This is the TNG equivalent of the Stargate Wiki role in SG-1.
2. TVMaze API. Stills, air dates, runtime, ratings, guest cast. Same source as SG-1, so the image pipeline is identical.
3. Wikipedia episode lists per season. Air dates, writers, directors, production codes cross check.
4. Chakoteya.net transcripts (Star Trek Minutiae). For checking a quoted line and for finding the exact scene an interview describes. Short verified quotes only, with attribution. No transcript copying into the repo.
5. IMDb via episode pages where a credit is disputed. Cross check only, never the sole source.

### Interview sources, in priority order
1. The 7th Rule (T7R). Episode by episode reviews with the original cast and crew. Your exemplar pair already uses T7R #275, Denise Crosby on Yesterday's Enterprise. This is the spine of the interview layer.
2. Official and archival interviews: Star Trek official site interviews, DVD and Blu-ray commentaries and featurettes, The Next Generation Companion by Larry Nemecek, Captains' Logs by Edward Gross and Mark A. Altman, The Fifty-Year Mission by Gross and Altman.
3. Cast and crew podcasts and long form interviews: The Delta Flyers, The Shuttlepod Show, TrekCulture interviews, Mission Log, Gates McFadden Investigates, The Nacelle Company and documentary material (The Center Seat, Chaos on the Bridge).
4. YouTube interviews you already work with for Said It Show It. Each one logged with its exact URL, date and participants before any moment is taken from it.

### Rights and quoting rule, applies to every interview item
From your Tella Star Trek docs, carried over unchanged:
- Paraphrase by default. Short quotes only, under 25 words, with speaker, interview name and timestamp.
- Every interview moment carries a Rights check line: source, what was taken (paraphrase or short quote), and link.
- No transcript dumps, no long extracts, no episode clip hosting on the site. The site links to the interview and describes the scene. Your clips live in Tella and on Facebook, not in this repo.
- AI Studio prompts keep the SG-1 rule: characters described in universe only, original faces, no likeness of any real actor.

---

## 4. The new part: the interview layer

This is the design that makes the TNG Companion different. Three new collections, all Markdown, all cross linked both ways.

### 4.1 New collection: people
The makers, separate from library characters. A character entry is Data. A people entry is Brent Spiner.
Fields: name, slug, role (actor, writer, director, producer, composer, designer), characterPlayed (link to library character, if any), birthNote (one line, only if relevant), firstCredit, lastCredit, creditCount, interviewCount.
Body: short bio in your own words, what they brought to the show, Episodes credited list, Interviews list (auto from links).

### 4.2 New collection: interviews
One file per interview, commentary or oral history chapter used.
Fields: title, slug, series (for example The 7th Rule), episodeNumber (for example T7R #275), url, platform (YouTube, podcast, Blu-ray, book), publishedDate, participants[] (people slugs), episodesDiscussed[] (episode codes), momentCount, rightsNote.
Body: one paragraph on what the interview covers, then the moment list (Section 4.3), then a Source and rights section with the link.

### 4.3 New collection: interview moments, the heart of the site
One moment is one thing a person said about one scene in one episode. Moments live inside the interview file as a structured list, and are also indexed for episode pages.
Fields per moment:
- id (for example t7r275-m1)
- speaker (people slug)
- timestamp (in the interview, for example 00:13:12)
- hookLine: the strongest single line, in short quote or close paraphrase. This is the line your hook rule uses: every Said It Show It clip opens on this line in the first 2 seconds.
- claim: what they said, paraphrased in plain language, 2 to 4 sentences
- format: one of Said It Show It, Claim Check, Story Behind the Scene (your three Tella formats)
- episode: the TNG episode code it is about
- scene: where in the episode, in words (for example Enterprise-C bridge, Castillo asks Yar how to say the technobabble), plus episode timestamp if verified
- verdict (Claim Check only): CONFIRMED, NOT QUITE, or EVEN BETTER THAN HE REMEMBERED, with one line of evidence from the episode
- clipStatus: idea, tellaAskReady, made, posted, with the Facebook post link when posted
- facebookPost: the draft post text in your standing format, when drafted

Exemplar already done, to be moment set number 1:
T7R #275 Denise Crosby on S03E15 Yesterday's Enterprise, 5 moments already identified (technobabble at 00:13:12, made by you on 7 Dec; turbolift with Data at 00:28:12; Garrett entrance at 00:19:59; prune juice at 00:24:36; Guinan final line at 00:08:37), with Tella asks and Facebook posts already drafted in the exemplar file. Those 5 become the test data for the whole interview system before any other interview is processed.

### 4.4 Where interview material shows on the site
1. On each episode page, a new section under Trivia: **As told in interviews**. Each item: speaker name and photo free text line, hook line, claim in brief, interview name and timestamp, link to the interview page, and clip status if you have made it. An episode with no interview moments shows nothing, not a placeholder.
2. On each people page: **Interviews** list and **Moments** list.
3. New top level page `/interviews/` All interviews grouped by series (The 7th Rule first), each with participants, episodes discussed and moment count.
4. New top level page `/interviews/[slug]` The full moment list for that interview, each moment linked to its episode, with the ready to paste Tella ask for Said It Show It moments.
5. New top level page `/moments/` A searchable index of every moment, filterable by speaker, episode, season and format. This is your clip factory queue: filter to tellaAskReady and you have the next clips to make.
6. Study sheets and downloads: the interview moments for that episode are added to its .md sheet, in their own section, so a NotebookLM deck can use them.
7. AI Studio, TNG version: a fourth lane added, **Make the clip**. From a moment: the Tella ask, the hook line, the end card line draft, and the Facebook post draft, all copy ready. This joins the existing image, deck, audio and video lanes.

### 4.5 How an interview gets in, the standing workflow
This is your Said It Show It workflow, widened to feed the site as well as Tella:
1. Pick the interview. Log it (title, URL, participants, episodes discussed) before watching.
2. Extract moments: watch or read the transcript, note timestamp, speaker, hook line and claim for each moment. 3 to 5 moments per interview is the target, same as your clip rule.
3. Verify each moment against the episode: find the scene, confirm the claim, set the verdict for Claim Check moments. Two sources for any production fact claimed.
4. Write the interview file and its moments. Run the validator.
5. The episode page, people page, moments index and download sheet update automatically from those files on the next build.
6. For each Said It Show It moment, generate the Tella ask and the Facebook post draft, in your standing formats, hook line first.
Nothing is published to Facebook or Tella from the site build. The site prepares, you make and post.

---

## 5. Site design changes from SG-1

Keep: white background, no spoiler blur, opens at S01E01 Encounter at Farpoint, episodes one by one with Prev and Next, same header, search, large text toggle and progress bar, same download system.
Change:
- Name: The Star Trek: The Next Generation Companion
- Colours: keep the SG-1 layout and type system, shift the accent palette to a restrained TNG set (deep burgundy, gold, and the SG-1 blue kept for links) defined as CSS variables in Base.astro, so the two sites feel like a family without copying LCARS gimmicks. No dark theme. Readability first, same as SG-1 after its roast.
- Library categories for TNG: Characters, Species and factions, Starships, Planets, Technology, Story arcs, Philosophy and Prime Directive concepts, Locations (Ten Forward, Holodeck, Bridge, Engineering and other recurring sets and places).
- Story arcs to seed: The Borg Arc, Q Continuum, Klingon Civil War and Worf's Honour, Data Becoming Human, The Romulan Cold War, The Maquis Lead In (to DS9), Picard's Leadership, Family and Relationships.
- Start Here: the 20 essential TNG episodes, same selection method from the site's own data.
- Footer count note explaining the 178 count and the double length episodes.

---

## 6. Data model summary, TNG

episodes (178 files): SG-1 fields, with planet[] widened to locations[] plus planets kept, races[] renamed species[], and added: stardate (string, as given on screen, empty where none), interviewMomentCount (generated).
library (estimated 400 to 480 files): SG-1 fields, gateAddress dropped, added: shipClass where relevant, faction kept.
people (estimated 60 to 90 files): new, Section 4.1.
interviews (Phase 1 target 25 interviews, growing): new, Section 4.2, with moments embedded.
Plus the same generated outputs: search-index.json (now including people, interviews and moments), episode sheets, season packs, and a new interviews pack download (all moments for a season in one .md).

Schemas are enforced in content.config.ts and scripts/validate.mjs, extended from the SG-1 versions. A build with a missing plot, a moment with no episode, or an interview with no source URL fails validation and does not deploy.

---

## 7. The work plan, in phases

### Phase 0. Audit (DONE, 7 Dec 2026, this plan)
Live site read, code read, counts checked, diagnostics lessons listed. No agents needed beyond this analysis.

### Phase 1. Design freeze and test data (about 12 agents)
- Fix the episode count rule, the schema files, the colour variables, the interview moment format.
- Build the 5 exemplar moments (Crosby, Yesterday's Enterprise) as real files and prove every page type renders them: episode page section, people page, interview page, moments index, download sheet, AI Studio clip lane.
- Write the TNG README, DEPLOY.md and the interview intake checklist.
- Gate: you approve the exemplar episode page with its interview section before any bulk work starts. This is the single most important check in the whole project.

### Phase 2. Episode foundation (about 18 agents)
- Build the verified master episode list: 178 rows, title, season, episode, air date, writer, director, production code, stardate, runtime, TVMaze rating and still. Each row checked in Memory Alpha and Wikipedia or TVMaze, conflicts logged and resolved, not averaged.
- Split: 1 agent per season for drafting (7), 1 agent per season for independent verification (7), 2 agents for the master list merge and conflict log, 2 agents for stills and ratings from TVMaze.
- Gate: counts per season match Section 2, zero unresolved date or production code conflicts.

### Phase 3. Episode enrichment (about 26 agents)
Per episode: summary in own words, full plot in short chunks, quotes (short, verified against Chakoteya), trivia, guest cast.
- Split by season in batches of about 13 episodes: 14 drafting agents, 7 verification agents (one per season, checking plots against Memory Alpha and quotes against transcripts), 3 agents for guest cast linking, 2 agents for trivia sourcing.
- Rule from SG-1: no episode marked enriched until plot, appearances and production code are all present.

### Phase 4. Library build (about 16 agents)
- Characters (about 120 entries), Species and factions (about 60), Starships (about 50), Planets (about 120), Technology (about 60), Concepts (about 30), Locations (about 25), Story arcs (about 12 long entries).
- Split: 8 drafting agents by category, 4 linking agents to build episode to library links and compute counts, 2 agents to kill junk and duplicate entries (the SG-1 lesson), 2 verification agents sampling every category.
- Gate: zero library entries with 0 episodes shown in public lists or search, every count recomputed from links, not typed by hand.

### Phase 5. Interview corpus (about 20 agents, and ongoing)
This is the largest open ended phase. It runs after the site skeleton exists, and keeps growing after launch.
- First tranche, launch set: 25 interviews. The 7th Rule reviews for the highest value episodes first (Yesterday's Enterprise done as exemplar, then Best of Both Worlds, The Inner Light, Darmok, Cause and Effect, Chain of Command, Tapestry, All Good Things and 6 more), plus Chaos on the Bridge, The Center Seat TNG episode, and the main cast commentaries for the pilot and finale.
- Split: 10 extraction agents (2 to 3 interviews each: timestamps, hook lines, claims), 5 verification agents (check each moment against its episode scene), 3 agents to write Tella asks and Facebook drafts for Said It Show It moments, 2 agents for rights notes and source logging.
- Each later tranche of 10 interviews is about 8 agents. There is material for well over 100 interviews in The 7th Rule alone, so this phase is deliberately built as a repeatable pipeline, not a one off.

### Phase 6. Site build (about 6 agents)
- Clone the SG-1 Astro project, rename, retheme, extend schemas and validator, add people, interviews and moments pages, add the As told in interviews episode section, add the Make the clip AI Studio lane, extend search index and download generators (episode sheets gain interview sections, new interviews pack).
- Split: 2 agents on templates and components, 1 on generators and validator, 1 on search and downloads, 1 on Start Here, Timeline and Study Room equivalents, 1 on accessibility and mobile checks.
- Gate: local build passes with the full 178 episodes and the launch interview set, page count and link checks logged.

### Phase 7. QA, the SG-1 diagnostics run, repeated (about 6 agents)
Run the same 10 area diagnostic used on SG-1: persistence and data truth, schema, enrichment honesty, junk entries, link types (appears vs mentioned), image loading, search accuracy, download correctness (open 5 sheets and 2 season packs and read them), build log, mobile rendering.
- Output: a numbered fix list, like the 17 SG-1 fixes. Fixes applied, build rerun, live preview checked page by page before deploy.

### Phase 8. Deploy (about 2 agents, plus you for 2 clicks)
- Create GitHub repo phillipalcock/star-trek-tng-companion in your Chrome (the connector cannot create repos, same as SG-1), push in batches with SHA verification, import into Vercel in your Chrome (the connector lacks team access, same as SG-1), Astro preset, build npm run build, output dist.
- Verify live: opens at S01E01, Next loads S01E02, Episodes, Library, Interviews, Moments, Study Room, Timeline, Downloads all load, one episode sheet, one season pack and one interviews pack download return real files.

### Phase 9. Launch extras (about 4 agents)
- Cross link from the SG-1 Companion footer to the TNG Companion and back (sister sites).
- A Facebook launch post draft in your standing format, and the first 5 clip queue surfaced from the Moments page for your Tella work.
- Add the new site to your Creator HQ notes and the Star Trek goal files.

### Agent total
Phase 1: 12, Phase 2: 18, Phase 3: 26, Phase 4: 16, Phase 5 launch tranche: 20, Phase 6: 6, Phase 7: 6, Phase 8: 2, Phase 9: 4. Total about 110 agent assignments across the whole build, run in waves of 10 to 20 at a time so each wave can be checked. Your limit of 100 covers everything except later interview tranches, which run as their own small waves when you add interviews. No wave starts until the previous gate passes.

---

## 8. Risks and honest limits

1. Interview volume is the risk, not the site. The site for 178 episodes is a known job, SG-1 proved it. Interviews are unbounded. The plan controls this with the 25 interview launch set and the repeatable tranche pipeline.
2. Timestamps from third party summaries (including Gemini notes, as with the Crosby moments) are marked unverified until an agent checks them against the actual interview. The validator carries that flag onto the page as a small note, so nothing unverified is presented as checked.
3. Copyright: paraphrase first, short quotes only, links to sources, no transcripts, no hosted clips. Stills from TVMaze credited, as SG-1.
4. Two parters and double length episodes can silently break counts, Prev and Next order and season packs. The Phase 2 conflict log exists for exactly this.
5. GitHub push and Vercel import need you signed in in Chrome for the same two steps as SG-1. Everything else is agent work.
6. The static site's Study Room is a read out, not a live tracker. If you want watched, rating and notes editing on the live site itself, that is a separate later decision, it was the Muse space version that did that for SG-1.

---

## 9. Decisions needed from you before Phase 1

1. Name and address: The Star Trek: The Next Generation Companion at star-trek-tng-companion.vercel.app. Recommended, matches SG-1 exactly.
2. Scope for launch interviews: the 25 interview launch set in Phase 5, starting with The 7th Rule. Alternative is interviews later, site first with the 5 Crosby moments only. Recommended: launch set, because interviews are the point of this site.
3. TNG only, or room for DS9, Voyager and the films later as sister sections? Recommended: build TNG only, but keep the repo and schema names series neutral where it costs nothing, so a DS9 companion can clone it the same way.

---

## 10. What happens next

On your go, Phase 1 starts: schemas, the Crosby exemplar as real data, and one full episode page (S03E15 Yesterday's Enterprise, the episode with the most interview material ready) plus one pilot page (S01E01 Encounter at Farpoint, with no interview section, to prove the empty case) for your approval. Nothing bulk is built until you approve those two pages.
