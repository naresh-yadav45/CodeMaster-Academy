export type Lang = 'c' | 'cpp' | 'java' | 'python' | 'javascript' | 'typescript';
export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LangMeta {
  id: Lang; name: string; short: string; color: string; ext: string; tagline: string; blurb: string;
  docs: string; docsLabel: string; version: string; run: string; install: string;
}
export interface Example { code: string; out: string }
export interface Topic {
  lang: Lang; slug: string; title: string; level: Level; mins: number;
  def: string; why: string; where: string; prereq: string[];
  syntax: string; breakdown: [string, string][]; steps: string[];
  basic: Example; lines: [string, string][];
  real: Example & { scenario: string };
  visual?: string; mistakes: string[]; errors: [string, string][]; practices: string[]; related: string[]; docs: string;
}
export interface TopicIn {
  t: string; lv: Level; m: number; d: string; y: string; w: string; p: string[];
  s: string; b: [string, string][]; st: string[];
  e1: [string, string]; ln: [string, string][];
  e2: [string, string, string]; vis?: string;
  mk: string[]; er: [string, string][]; bp: string[]; rel: string[]; doc: string;
}
export const slugify = (s: string) => s.toLowerCase().replace(/\+\+/g, 'pp').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const mk = (lang: Lang, x: TopicIn): Topic => ({
  lang, slug: slugify(x.t), title: x.t, level: x.lv, mins: x.m, def: x.d, why: x.y, where: x.w, prereq: x.p,
  syntax: x.s, breakdown: x.b, steps: x.st, basic: { code: x.e1[0], out: x.e1[1] }, lines: x.ln,
  real: { scenario: x.e2[0], code: x.e2[1], out: x.e2[2] }, visual: x.vis, mistakes: x.mk, errors: x.er, practices: x.bp, related: x.rel, docs: x.doc,
});
