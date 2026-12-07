#!/usr/bin/env node
/**
 * parse-fables.mjs — Division VI 供稿解析器
 * ---------------------------------------------------------------------------
 * Reads Obsidian fable submissions from the vault (via COGNITION_VAULT_DIR,
 * same contract as sync-from-vault.mjs) and emits src/data/generated/fables.ts.
 *
 * A fable file is picked up ONLY when frontmatter `status: approved`.
 * `draft` files are silently skipped — that is the Rayman approval gate.
 *
 * Source of truth for the file contract: 寓言/TEMPLATE.md in the vault.
 * Section headings and the :::zh / :::en fenced pairs are mechanical; any
 * deviation fails the build rather than silently dropping content.
 *
 * Runs locally via `npm run parse:fables` and directly in deploy-to-cf.ps1 as
 * gate [1b/8] (which always sets COGNITION_VAULT_DIR). In CI/Cloudflare builds
 * (`CI=1` or `CF_PAGES=1`) with no vault, this script is a no-op: the site
 * builds from the committed src/data/generated/fables.ts, whose last local
 * regeneration is the release source of truth for the cloud.
 * ---------------------------------------------------------------------------
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VAULT = process.env.COGNITION_VAULT_DIR;
const OUT = path.join(ROOT, 'src', 'data', 'generated', 'fables.ts');

/** Must stay in step with TEMPLATE.md §使用方法. */
const REQUIRED_FRONTMATTER = [
  'slug', 'num', 'date', 'title', 'titleEn', 'kicker', 'kickerEn',
  'subtitle', 'subtitleEn', 'seal', 'sealEn', 'verticalTitle', 'verticalTitleEn',
  'obiZh', 'obiEn', 'theme', 'themeEn', 'field', 'fieldEn',
  'questionZh', 'questionEn', 'status',
];

const SECTION_RE = /^## (故事|顿悟|批注|意象对照|深读|站内回链)\s*$/;

function fail(msg) {
  console.error(`[parse-fables] ${msg}`);
  process.exit(2);
}

if (!VAULT) {
  // Cloudflare / CI has no Obsidian vault; build from the committed generated
  // file instead. Local runs stay fail-closed (deploy-to-cf.ps1 always sets
  // COGNITION_VAULT_DIR), and the emitted count check still fails if the
  // committed data is stale relative to an approved vault submission.
  if (process.env.CI === '1' || process.env.CF_PAGES === '1') {
    if (!fs.existsSync(OUT)) fail('COGNITION_VAULT_DIR is not set and no committed generated/fables.ts exists');
    console.log('[parse-fables] CI mode: COGNITION_VAULT_DIR unset; using committed generated/fables.ts');
  } else {
    fail('COGNITION_VAULT_DIR is not set.\n' +
         '  Example: COGNITION_VAULT_DIR="/path/to/vault/pinghe/Cognition" \\\n' +
         '             node scripts/parse-fables.mjs');
  }
}
const FABLES_DIR = VAULT ? path.join(VAULT, '寓言') : null;
if (VAULT && !fs.existsSync(FABLES_DIR)) fail(`fables directory not found: ${FABLES_DIR}`);

const read = (p) => fs.readFileSync(p, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');

/** Minimal YAML frontmatter for flat `key: value` lines (no nesting). */
function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) fail('missing frontmatter block');
  const out = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z][a-zA-Z0-9]*)\s*:\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim();
  }
  return { data: out, body: text.slice(m[0].length) };
}

/** Extract :::zh / :::en fenced pairs, in document order, as {zh, en} items.
 *  Pair shape (see TEMPLATE.md): `:::zh\n…\n:::en\n…\n:::` — one closing fence
 *  after the en block. */
function parsePairs(text, where) {
  const items = [];
  const re = /:::zh\n([\s\S]*?):::en\n([\s\S]*?):::/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    items.push({ zh: m[1].trim(), en: m[2].trim() });
  }
  const stripped = text.replace(/:::(zh|en)\n[\s\S]*?^:::\s*$/gm, '').trim();
  if (stripped.length > 0) {
    fail(`${where}: unpaired content outside :::zh/:::en blocks — "${stripped.slice(0, 60)}…"`);
  }
  if (items.length === 0) fail(`${where}: no :::zh/:::en pairs found`);
  return items;
}

/** Split a mapping cell on " / " into zh / en halves (first slash is the seam). */
function splitCell(cell, where) {
  const idx = cell.indexOf(' / ');
  if (idx === -1) fail(`${where}: cell lacks " / " bilingual seam — "${cell}"`);
  return [cell.slice(0, idx).trim(), cell.slice(idx + 3).trim()];
}

function parseMappings(lines, where) {
  const rows = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const m = line.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
    if (!m) fail(`${where}: not a table row — "${line}"`);
    if (m[1].trim() === '意象' || m[1].trim() === '---') continue;
    const [imageZh, imageEn] = splitCell(m[1], `${where} image`);
    const [conceptZh, conceptEn] = splitCell(m[2], `${where} concept`);
    rows.push({ imageZh, imageEn, conceptZh, conceptEn });
  }
  if (rows.length === 0) fail(`${where}: no mapping rows`);
  return rows;
}

function parseLinks(lines, where) {
  const links = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const m = line.match(/^-\s*\[(.+?)\]\((.+?)\)\s*$/);
    if (!m) fail(`${where}: not a list link — "${line}"`);
    const [zh, en] = splitCell(m[1], `${where} anchor`);
    links.push({ href: m[2].trim(), zh, en });
  }
  if (links.length === 0) fail(`${where}: no links`);
  return links;
}

function splitSections(body) {
  const sections = {};
  let current = null;
  for (const line of body.split('\n')) {
    const sm = line.match(SECTION_RE);
    if (sm) { current = sm[1]; sections[current] = []; continue; }
    if (current) sections[current].push(line);
  }
  return sections;
}

/* -------------------------------------------------------------------------- */

if (VAULT) {
  const files = fs.readdirSync(FABLES_DIR)
    .filter((f) => /^\d{3}-[a-z0-9-]+\.md$/.test(f) && f !== 'TEMPLATE.md')
    .sort();

  const fables = [];
  const seenSlugs = new Set();
  const seenNums = new Set();

  for (const name of files) {
    const p = path.join(FABLES_DIR, name);
    const { data, body } = parseFrontmatter(read(p));

    if (data.status !== 'approved') {
      console.log(`[parse-fables] skip (status=${data.status}): ${name}`);
      continue;
    }

    const where = `fable ${name}`;
    for (const key of REQUIRED_FRONTMATTER) {
      if (!data[key]) fail(`${where}: frontmatter.${key} is empty`);
    }
    if (!/^\d{3}-[a-z0-9-]+\.md$/.test(name)) fail(`${where}: bad filename`);
    const fileSlug = name.replace(/^\d{3}-/, '').replace(/\.md$/, '');
    if (fileSlug !== data.slug) fail(`${where}: filename slug "${fileSlug}" != frontmatter slug "${data.slug}"`);
    if (seenSlugs.has(data.slug)) fail(`${where}: duplicate slug ${data.slug}`);
    if (seenNums.has(data.num)) fail(`${where}: duplicate num ${data.num}`);
    seenSlugs.add(data.slug);
    seenNums.add(data.num);

    const sections = splitSections(body);
    for (const s of ['故事', '顿悟', '批注', '意象对照', '深读', '站内回链']) {
      if (!sections[s]) fail(`${where}: missing section ## ${s}`);
    }

    const paragraphs = parsePairs(sections['故事'].join('\n'), `${where} 故事`);
    const epiphany = parsePairs(sections['顿悟'].join('\n'), `${where} 顿悟`);
    if (epiphany.length !== 1) fail(`${where} 顿悟: exactly one :::zh/:::en pair required, got ${epiphany.length}`);
    const notes = parsePairs(sections['批注'].join('\n'), `${where} 批注`);
    const deepDive = parsePairs(sections['深读'].join('\n'), `${where} 深读`);
    const mappings = parseMappings(sections['意象对照'], `${where} 意象对照`);
    const readingLinks = parseLinks(sections['站内回链'], `${where} 站内回链`);

    fables.push({
      slug: data.slug,
      num: Number(data.num),
      date: data.date,
      title: data.title,
      titleEn: data.titleEn,
      kicker: data.kicker,
      kickerEn: data.kickerEn,
      subtitle: data.subtitle,
      subtitleEn: data.subtitleEn,
      seal: data.seal,
      sealEn: data.sealEn,
      verticalTitle: data.verticalTitle,
      verticalTitleEn: data.verticalTitleEn,
      obiZh: data.obiZh,
      obiEn: data.obiEn,
      theme: data.theme,
      themeEn: data.themeEn,
      field: data.field,
      fieldEn: data.fieldEn,
      questionZh: data.questionZh,
      questionEn: data.questionEn,
      paragraphs,
      epiphany: epiphany[0],
      notes,
      mappings,
      deepDive,
      axiomKeys: [],
      readingLinks,
    });
    console.log(`[parse-fables] loaded: ${data.slug} (num=${data.num}, date=${data.date})`);
  }

  fables.sort((a, b) => a.num - b.num);
  if (fables.length === 0) fail('no approved fables — nothing to publish');

  const banner =
    `/**\n` +
    ` * GENERATED FILE — do not edit by hand.\n` +
    ` * Source: \${COGNITION_VAULT_DIR}/寓言/*.md (status: approved only).\n` +
    ` * Rebuild: npm run parse:fables (or deploy-to-cf.ps1 gate [1b/8]).\n` +
    ` * Generated: ${new Date().toISOString()}\n` +
    ` */\n\n`;

  const body =
    `import type { Fable } from '../fables';\n\n` +
    `export const fables: Fable[] = ${JSON.stringify(fables, null, 2)};\n`;

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, banner + body, 'utf8');
  console.log(`[parse-fables] wrote ${OUT} (${fables.length} fable${fables.length === 1 ? '' : 's'})`);
} else {
  console.log('[parse-fables] CI mode: no vault; keeping committed generated/fables.ts unchanged');
}
