import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Phase 1 schemas for The Star Trek: The Next Generation Companion.
// Design rules carried from the SG-1 diagnostics:
// - An episode is only enriched when plot, appearances and production code are present (enforced in scripts/validate.mjs).
// - Library names come from a curated list, never raw wiki strings.
// - Episode links carry a type in the export layer: appears vs mentioned. Only appears counts.

const episodes = defineCollection({
  loader: glob({ pattern: '**/[!_]*.md', base: './src/content/episodes' }),
  schema: z.object({
    title: z.string(),
    code: z.string(),
    season: z.number(),
    episode: z.number(),
    overall: z.number().default(0),
    airDate: z.string().default(''),
    writer: z.string().default(''),
    director: z.string().default(''),
    productionCode: z.string().default(''),
    stardate: z.string().default(''),
    runtime: z.number().default(0),
    tvmazeRating: z.number().default(0),
    image: z.string().default(''),
    watched: z.boolean().default(false),
    watchedDate: z.string().default(''),
    rating: z.number().default(0),
    planets: z.array(z.string()).default([]),
    characters: z.array(z.string()).default([]),
    species: z.array(z.string()).default([]),
    starships: z.array(z.string()).default([]),
    technology: z.array(z.string()).default([]),
    locations: z.array(z.string()).default([]),
    arc: z.array(z.string()).default([]),
    concepts: z.array(z.string()).default([]),
  }),
});

const library = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/library' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    category: z.enum(['character', 'species', 'starship', 'planet', 'technology', 'arc', 'concept', 'location']),
    actor: z.string().default(''),
    faction: z.string().default(''),
    shipClass: z.string().default(''),
    firstEpisode: z.string().default(''),
    lastEpisode: z.string().default(''),
    episodeCount: z.number().default(0),
  }),
});

const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    role: z.string(),
    characterName: z.string().default(''),
    characterSlug: z.string().default(''),
    firstCredit: z.string().default(''),
    lastCredit: z.string().default(''),
    creditCount: z.number().default(0),
    interviewCount: z.number().default(0),
  }),
});

const moment = z.object({
  id: z.string(),
  speaker: z.string(),
  speakerSlug: z.string(),
  timestamp: z.string(),
  timestampVerified: z.boolean().default(false),
  hookLine: z.string(),
  claim: z.string(),
  format: z.enum(['Said It Show It', 'Claim Check', 'Story Behind the Scene']),
  episode: z.string(),
  scene: z.string(),
  verdict: z.string().default(''),
  verdictEvidence: z.string().default(''),
  clipStatus: z.enum(['idea', 'tellaAskReady', 'made', 'posted']).default('idea'),
  endCard: z.string().default(''),
  tellaAsk: z.string().default(''),
  facebookPost: z.string().default(''),
});

const interviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/interviews' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    series: z.string(),
    seriesEpisode: z.string().default(''),
    url: z.string(),
    platform: z.string().default(''),
    publishedDate: z.string().default(''),
    participants: z.array(z.string()).default([]),
    episodesDiscussed: z.array(z.string()).default([]),
    rightsNote: z.string().default(''),
    moments: z.array(moment).default([]),
  }),
});

export const collections = { episodes, library, people, interviews };
export type Moment = z.infer<typeof moment>;
