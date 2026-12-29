#!/usr/bin/env node
// Checks the structure of the hand-written intent. It reports; it fixes nothing.
//
//   1. Links: every relative link or image must point at a file or folder
//      that exists, and a #fragment must match a heading in the target.
//   2. Folder summary names: a folder's summary is `_<folder>.md`
//      (a variant suffix is fine: `_<folder>.ux.md`).
//
// Usage: node scripts/check-intent.mjs [root-directory]
// Exit code 1 when there are findings, else 0.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(
  process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'),
);
const INTENT = '_intent';
const ROOT_FILES = ['README.md', 'AGENTS.md'];
const SKIPPED_FOLDERS = new Set(['skills', 'node_modules']);

const rel = (p) => path.relative(root, p).split(path.sep).join('/');
const isGenerated = (name) => name.endsWith('.ai.md') || name.endsWith('.gen.md');

// ---------------------------------------------------------------- walking

/** Every folder under `_intent/` that is checked, the top one included. */
function intentFolders() {
  const out = [];
  const top = path.join(root, INTENT);
  if (!fs.existsSync(top)) return out;
  const visit = (dir) => {
    out.push(dir);
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (SKIPPED_FOLDERS.has(entry.name)) continue;
      // A real folder only: a linked folder is somebody else's tree.
      if (entry.isDirectory()) visit(path.join(dir, entry.name));
    }
  };
  visit(top);
  return out;
}

function filesIn(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .sort();
}

const folders = intentFolders();
const scanned = [
  ...ROOT_FILES.map((f) => path.join(root, f)).filter((f) => fs.existsSync(f)),
  ...folders.flatMap((dir) =>
    filesIn(dir)
      .filter((n) => n.endsWith('.md') && !isGenerated(n))
      .map((n) => path.join(dir, n)),
  ),
];

// --------------------------------------------------------------- markdown

/**
 * The file's lines with fenced code blocks and inline code blanked out, so
 * that nothing inside code is read as a link or a heading. Line numbers and
 * columns are kept.
 */
function proseLines(text) {
  const lines = text.split(/\r?\n/);
  const out = [];
  let fence = null; // { char, length } while inside a fenced block
  for (const line of lines) {
    const open = /^ {0,3}(`{3,}|~{3,})/.exec(line);
    if (fence) {
      if (
        open &&
        open[1][0] === fence.char &&
        open[1].length >= fence.length &&
        line.slice(open[0].length).trim() === ''
      ) {
        fence = null;
      }
      out.push('');
      continue;
    }
    if (open) {
      fence = { char: open[1][0], length: open[1].length };
      out.push('');
      continue;
    }
    out.push(line);
  }
  return out;
}

/** Blank out inline code spans, keeping every column where it was. */
function withoutInlineCode(line) {
  return line.replace(/(`+)(?!`)([\s\S]*?[^`])\1(?!`)/g, (m) => ' '.repeat(m.length));
}

/** GitHub's anchor for a heading's text. */
function slug(heading) {
  let t = heading;
  t = t.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1'); // images keep their words
  t = t.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'); // links keep their words
  t = t.replace(/\[([^\]]*)\]\[[^\]]*\]/g, '$1');
  t = t.replace(/<[^>]+>/g, ''); // inline html
  t = t.replace(/`/g, '');
  t = t.replace(/\*+/g, '');
  t = t.replace(/~~/g, '');
  // Underscores that mark emphasis go; the ones inside a word stay.
  t = t.replace(/(^|[^\p{L}\p{N}_])_+(?=\S)/gu, '$1');
  t = t.replace(/(\S)_+(?=$|[^\p{L}\p{N}_])/gu, '$1');
  t = t.trim().toLowerCase();
  t = t.replace(/[^\p{L}\p{N}\p{M}\p{Pc} -]/gu, '');
  return t.replace(/ /g, '-');
}

const anchorCache = new Map();

/** Every anchor a markdown file offers: its headings, and explicit html ids. */
function anchorsOf(file) {
  if (anchorCache.has(file)) return anchorCache.get(file);
  const anchors = new Set();
  const seen = new Map();
  const add = (text) => {
    const base = slug(text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    anchors.add(n === 0 ? base : `${base}-${n}`);
  };
  const lines = proseLines(fs.readFileSync(file, 'utf8'));
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const hash = /^ {0,3}#{1,6}(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/.exec(line);
    if (hash) {
      add(hash[1] ?? '');
    } else if (
      i + 1 < lines.length &&
      line.trim() !== '' &&
      /^ {0,3}(=+|-+)[ \t]*$/.test(lines[i + 1]) &&
      !/^ {0,3}([-*+>]|\d+[.)])[ \t]/.test(line) &&
      (i === 0 || lines[i - 1].trim() === '')
    ) {
      add(line.trim()); // an underlined heading
    }
    for (const m of line.matchAll(/<[a-z][^>]*?\b(?:id|name)=["']([^"']+)["']/gi)) {
      anchors.add(m[1]);
    }
  }
  anchorCache.set(file, anchors);
  return anchors;
}

// A link's destination: `<in angle brackets>` or a run with no spaces
// (balanced round brackets allowed), then an optional title.
const DEST = String.raw`(?:<([^>\n]*)>|((?:\\.|[^\s()\\]|\([^\s()]*\))*))`;
const TITLE = String.raw`(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?`;
const INLINE_LINK = new RegExp(String.raw`\]\(\s*${DEST}${TITLE}\s*\)`, 'g');
const REFERENCE = new RegExp(String.raw`^ {0,3}\[[^\]]+\]:\s*${DEST}${TITLE}\s*$`);

/** Every link target in a file, as `{ line, target }`. */
function linksOf(file) {
  const out = [];
  const lines = proseLines(fs.readFileSync(file, 'utf8'));
  lines.forEach((raw, i) => {
    const line = withoutInlineCode(raw);
    const ref = REFERENCE.exec(line);
    if (ref) {
      out.push({ line: i + 1, target: ref[1] ?? ref[2] });
      return;
    }
    for (const m of line.matchAll(INLINE_LINK)) {
      out.push({ line: i + 1, target: m[1] ?? m[2] });
    }
  });
  return out;
}

function decode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

// ----------------------------------------------------------------- checks

function checkLinks() {
  const findings = [];
  for (const file of scanned) {
    for (const { line, target } of linksOf(file)) {
      const written = target.replace(/\\(.)/g, '$1').trim();
      if (written === '') continue;
      if (/^[a-z][a-z0-9+.-]*:/i.test(written) || written.startsWith('//')) continue;

      const at = written.indexOf('#');
      const fragment = at === -1 ? null : decode(written.slice(at + 1));
      const wrotePath = decode((at === -1 ? written : written.slice(0, at)).split('?')[0]);

      let dest = file;
      if (wrotePath !== '') {
        dest = wrotePath.startsWith('/')
          ? path.join(root, wrotePath)
          : path.resolve(path.dirname(file), wrotePath);
        if (!fs.existsSync(dest)) {
          findings.push(`${rel(file)}:${line}: link target not found: ${written}`);
          continue;
        }
      }
      if (fragment === null || fragment === '') continue;
      if (!dest.endsWith('.md') || !fs.statSync(dest).isFile()) continue;
      if (!anchorsOf(dest).has(fragment)) {
        const where = dest === file ? 'this file' : rel(dest);
        findings.push(`${rel(file)}:${line}: no heading for #${fragment} in ${where}`);
      }
    }
  }
  return findings;
}

function checkSummaryNames() {
  const findings = [];
  for (const dir of folders) {
    const folder = path.basename(dir);
    // The top folder's own name starts with the underscore already.
    const stem = folder.startsWith('_') ? folder : `_${folder}`;
    const names = filesIn(dir);
    for (const name of names) {
      if (!name.startsWith('_')) continue;
      if (name.split('.')[0] !== stem) {
        findings.push(
          `${rel(path.join(dir, name))}:1: starts with "_" but is not named for its folder; expected ${stem}.md`,
        );
      }
    }
    if (dir === path.join(root, INTENT)) continue;
    if (names.includes(`${folder}.md`) && !names.includes(`${stem}.md`)) {
      findings.push(
        `${rel(path.join(dir, `${folder}.md`))}:1: looks like the folder summary; expected it to be named ${stem}.md`,
      );
    }
  }
  return findings;
}

// ----------------------------------------------------------------- report

const groups = [
  ['links', checkLinks()],
  ['folder summary names', checkSummaryNames()],
];
let total = 0;
for (const [title, findings] of groups) {
  if (findings.length === 0) continue;
  total += findings.length;
  console.log(`${title}:`);
  for (const f of findings) console.log(`  ${f}`);
}
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
console.log(`check-intent: ${plural(total, 'issue')} in ${plural(scanned.length, 'file')}`);
process.exit(total === 0 ? 0 : 1);
