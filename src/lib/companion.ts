// Shared helpers for The Star Trek: The Next Generation Companion.
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export function humanDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return iso || '';
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}
export function firstSentence(text: string): string {
  const t = (text || '').trim();
  const m = /^.*?[.!?](?=\s|$)/.exec(t);
  return m ? m[0] : t;
}
export function slugifyName(name: string): string {
  return name.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
// Study questions for the Phase 1 test episodes. Phase 3 generates 3 per episode for all 178.
import questionsJson from '../data/questions.json';
export const questionsByCode = questionsJson as Record<string, string[]>;
