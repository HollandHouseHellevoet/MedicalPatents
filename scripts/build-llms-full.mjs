#!/usr/bin/env node
/**
 * Build-time script: generates public/llms-full.txt and copies it into
 * dist/llms-full.txt. llms-full.txt is the concatenated long-form companion
 * to llms.txt — it gives LLM crawlers the full text of every meaningful
 * page in one fetch. Run automatically as part of `npm run build`.
 */
import { readFile, writeFile, readdir, stat, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const CONTENT_ROOT = join(ROOT, 'src', 'content');
const OUT_PUBLIC = join(ROOT, 'public', 'llms-full.txt');
const OUT_DIST = join(ROOT, 'dist', 'llms-full.txt');

const SITE_URL = 'https://www.medicalpatents.com';

const SECTIONS = [
  { dir: 'services', label: 'Services', urlPrefix: '/services' },
  { dir: 'industries', label: 'Industries', urlPrefix: '/industries' },
  { dir: 'insights', label: 'Insights', urlPrefix: '/insights' },
];

const HEADER = `# MedicalPatents.com — Full Content Index

This file is a long-form companion to /llms.txt intended for LLM crawlers
that can ingest larger context. It contains the full body text of every
meaningful page on the site, concatenated in section order. The authoritative
source for each page is the URL that immediately precedes the content block.

Operated by: Lexigent LLC
Attorney: John Behles, Esq. — Registered U.S. Patent Attorney, Mechanical Engineer
Focus: Medical device patents and medtech intellectual property

-------------------------------------------------------------------------------
`;

/** Parse a minimal YAML frontmatter block (no multiline string support). */
function parseFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: src };

  const [, yaml, body] = m;
  const data = {};
  let currentKey = null;
  let arrayTarget = null;

  for (const rawLine of yaml.split('\n')) {
    if (!rawLine.trim()) continue;

    // array continuation: "  - value" or "  - key: value"
    const arrMatch = rawLine.match(/^\s+-\s+(.*)$/);
    if (arrMatch && arrayTarget) {
      arrayTarget.push(arrMatch[1]);
      continue;
    }

    const kv = rawLine.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      const raw = kv[2].trim();
      if (raw === '' || raw === '>-' || raw === '>' || raw === '|') {
        // block scalar or array start — scan ahead
        data[currentKey] = '';
        arrayTarget = null;
      } else if (raw.startsWith('[')) {
        data[currentKey] = raw;
        arrayTarget = null;
      } else {
        const stripped = raw.replace(/^['"]|['"]$/g, '');
        data[currentKey] = stripped;
        arrayTarget = null;
      }
    }
  }

  return { data, body: body.trim() };
}

/** Strip MDX import lines and JSX components from body text. */
function stripMdx(body) {
  return body
    .replace(/^import\s[^\n]*\n/gm, '')
    .replace(/<[A-Z][^>]*\/>/g, '')
    .replace(/<[A-Z][^>]*>[\s\S]*?<\/[A-Z][^>]*>/g, '')
    .replace(/^\s*\n/gm, '\n')
    .trim();
}

async function readSectionEntries(sectionDir) {
  const dir = join(CONTENT_ROOT, sectionDir);
  if (!existsSync(dir)) return [];
  const entries = [];
  for (const name of await readdir(dir)) {
    if (!name.endsWith('.mdx') && !name.endsWith('.md')) continue;
    const path = join(dir, name);
    const info = await stat(path);
    if (!info.isFile()) continue;
    const raw = await readFile(path, 'utf8');
    const { data, body } = parseFrontmatter(raw);
    entries.push({
      slug: name.replace(/\.(mdx|md)$/, ''),
      title: data.title || name,
      description: data.description || '',
      order: Number(data.order ?? 99),
      publishedDate: data.publishedDate || '',
      body: stripMdx(body),
    });
  }
  entries.sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return (a.publishedDate || '').localeCompare(b.publishedDate || '');
  });
  return entries;
}

async function main() {
  let out = HEADER + '\n';

  for (const section of SECTIONS) {
    const entries = await readSectionEntries(section.dir);
    if (entries.length === 0) continue;

    out += `\n## ${section.label}\n\n`;
    for (const entry of entries) {
      const url = `${SITE_URL}${section.urlPrefix}/${entry.slug}`;
      out += `### ${entry.title}\n\n`;
      out += `URL: ${url}\n`;
      if (entry.description) out += `Summary: ${entry.description}\n`;
      if (entry.publishedDate) out += `Published: ${entry.publishedDate}\n`;
      out += `\n${entry.body}\n\n`;
      out += '-------------------------------------------------------------------------------\n\n';
    }
  }

  await writeFile(OUT_PUBLIC, out, 'utf8');
  if (existsSync(join(ROOT, 'dist'))) {
    await mkdir(dirname(OUT_DIST), { recursive: true });
    await writeFile(OUT_DIST, out, 'utf8');
  }

  console.log(
    `[llms-full] wrote ${out.length.toLocaleString()} chars to ${OUT_PUBLIC}` +
      (existsSync(OUT_DIST) ? ` and ${OUT_DIST}` : ''),
  );
}

main().catch((err) => {
  console.error('[llms-full] failed:', err);
  process.exit(1);
});
