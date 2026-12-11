import { parse, initSync } from '@retorquere/bibtex-parser';
import fs from 'node:fs';
import { createRequire } from 'node:module';

let ready = false;
function init() {
  if (ready) return;
  const wasm = createRequire(import.meta.url).resolve('@retorquere/bibtex-parser/bibtex_parser_bg.wasm');
  initSync({ module: fs.readFileSync(wasm) });
  ready = true;
}

export interface Pub {
  key: string; title: string; authors: string; venue: string;
  year: number; doi?: string; url?: string; pdf?: string; dataset?: string; code?: string; raw: string;
}

const field = (e: any, k: string): string | undefined => {
  const v = e.fields[k];
  return typeof v === 'string' ? v : undefined;
};

export function loadPublications(): Pub[] {
  init();
  const src = fs.readFileSync('src/data/publications.bib', 'utf8');
  // fieldMode 'literal' keeps titles exactly as typed (no automatic sentence-casing).
  const { entries } = parse(src, { fieldMode: { title: 'literal' } });
  return entries
    .map((e: any) => ({
      key: e.key,
      title: field(e, 'title') ?? '',
      authors: (Array.isArray(e.fields.author) ? e.fields.author : [])
        .map((a: any) => [a.firstName, a.lastName].filter(Boolean).join(' '))
        .join(', '),
      venue: field(e, 'journal') ?? field(e, 'booktitle') ?? field(e, 'publisher') ?? '',
      year: Number(field(e, 'year') ?? 0),
      doi: field(e, 'doi'),
      url: field(e, 'url'),
      // Optional extra links: add `dataset = {https://huggingface.co/datasets/...}` and/or `code = {https://github.com/...}`.
      dataset: field(e, 'dataset'),
      code: field(e, 'code'),
      // Drop the PDF in public/papers/<key>.pdf and the link appears; no BibTeX edit needed.
      pdf: fs.existsSync(`public/papers/${e.key}.pdf`) ? `/papers/${e.key}.pdf` : undefined,
      raw: (e.input as string | undefined)?.trim() ?? '',
    }))
    .sort((a, b) => b.year - a.year);
}
