#!/usr/bin/env node
// Checks the structure of the hand-written intent, and repairs moved links.
//
//   links      Every relative link or image must point at a file or folder
//              that exists, and a #fragment must match a heading in the
//              target. (`npm run check:links`)
//   names      A folder's summary is `_<folder>.md` (a variant suffix is
//              fine: `_<folder>.ux.md`). (`npm run check:names`)
//   fix-links  Rewrites links whose target file is missing, when there is
//              exactly one answer. (`npm run fix:links`) See "repair" below.
//
// Usage: node scripts/check-intent.mjs [links|names|fix-links] [root-directory]
//
//   No command runs both checks. The root directory defaults to the repo
//   this script lives in. A first argument that is not a command is the
//   root directory; write `./links` for a directory that has a command's
//   name.
//
// Exit code: the checks exit 1 when there are findings, else 0. `fix-links`
// exits 0 whatever it repaired. A bad command line exits 2.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const COMMANDS = ['links', 'names', 'fix-links'];
const USAGE = 'usage: node scripts/check-intent.mjs [links|names|fix-links] [root-directory]';

const args = process.argv.slice(2);
const command = COMMANDS.includes(args[0]) ? args.shift() : null;
if (args.length > 1) usageError(`unexpected argument: ${args[1]}`);
const root = path.resolve(
  args[0] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'),
);
if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
  usageError(`not a directory: ${args[0]}`);
}

function usageError(message) {
  console.error(`check-intent: ${message}`);
  console.error(USAGE);
  process.exit(2);
}

const INTENT = '_intent';
const ROOT_FILES = ['README.md', 'AGENTS.md'];
const SKIPPED_FOLDERS = new Set(['skills', 'node_modules']);

// Links that are optional by design, as `<file> -> <target as written>`.
// They are neither reported nor repaired.
const OPTIONAL_LINKS = new Set([
  'AGENTS.md -> ./AGENTS.ai.md', // "Read AGENTS.ai.md if it exists"
]);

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
const INLINE_LINK = new RegExp(String.raw`\]\(\s*${DEST}${TITLE}\s*\)`, 'dg');
const REFERENCE = new RegExp(String.raw`^ {0,3}\[[^\]]+\]:\s*${DEST}${TITLE}\s*$`, 'd');

/**
 * Every link target in a file, as `{ line, target, start, end,
 * inAngleBrackets }`: the line number, the target as written, and the
 * columns it occupies on that line.
 */
function linksOf(file) {
  const out = [];
  const lines = proseLines(fs.readFileSync(file, 'utf8'));
  const push = (i, m) => {
    const group = m[1] !== undefined ? 1 : 2;
    const [start, end] = m.indices[group];
    out.push({ line: i + 1, target: m[group], start, end, inAngleBrackets: group === 1 });
  };
  lines.forEach((raw, i) => {
    const line = withoutInlineCode(raw);
    const ref = REFERENCE.exec(line);
    if (ref) {
      push(i, ref);
      return;
    }
    for (const m of line.matchAll(INLINE_LINK)) push(i, m);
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

/**
 * Every link that points at nothing, as `{ file, line, kind, written,
 * wrotePath, link, message }`. `kind` is 'missing' when the target file is
 * not there, 'heading' when the file is there and the #fragment is not.
 */
function linkFindings() {
  const findings = [];
  for (const file of scanned) {
    for (const link of linksOf(file)) {
      const { line, target } = link;
      const written = target.replace(/\\(.)/g, '$1').trim();
      if (written === '') continue;
      if (/^[a-z][a-z0-9+.-]*:/i.test(written) || written.startsWith('//')) continue;
      if (OPTIONAL_LINKS.has(`${rel(file)} -> ${written}`)) continue;

      const at = written.indexOf('#');
      const fragment = at === -1 ? null : decode(written.slice(at + 1));
      const wrotePath = decode((at === -1 ? written : written.slice(0, at)).split('?')[0]);
      const finding = { file, line, written, wrotePath, link };

      let dest = file;
      if (wrotePath !== '') {
        dest = wrotePath.startsWith('/')
          ? path.join(root, wrotePath)
          : path.resolve(path.dirname(file), wrotePath);
        if (!fs.existsSync(dest)) {
          findings.push({
            ...finding,
            kind: 'missing',
            message: `${rel(file)}:${line}: link target not found: ${written}`,
          });
          continue;
        }
      }
      if (fragment === null || fragment === '') continue;
      if (!dest.endsWith('.md') || !fs.statSync(dest).isFile()) continue;
      if (!anchorsOf(dest).has(fragment)) {
        const where = dest === file ? 'this file' : rel(dest);
        findings.push({
          ...finding,
          kind: 'heading',
          message: `${rel(file)}:${line}: no heading for #${fragment} in ${where}`,
        });
      }
    }
  }
  return findings;
}

const checkLinks = () => linkFindings().map((f) => f.message);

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

// ----------------------------------------------------------------- repair
//
// `fix-links` rewrites a link whose target file is missing, when exactly one
// replacement can be worked out. Replacements come from:
//
//   a. a missing extension: the path as written, plus `.md`, exists;
//   b. the target was moved: git records the path the link points at being
//      renamed, perhaps several times, and where it ended up exists now;
//   c. the linking file was moved and its links were not adjusted: read from
//      a folder the linking file used to live in, the link points at a path
//      that exists now, or at one that was renamed (as in b) to one that
//      does.
//
// No replacement, or more than one, and the link is left for an author; so
// is a link to a heading that is not there. Only the path inside the link's
// target is rewritten: the link text, a `?query`, a `#fragment` and the rest
// of the line stay as they were. The new path is relative to the linking
// file's folder (it keeps a leading `./`, or a leading `/`, if the old one
// had it). Without git, only (a) is done.

/**
 * Every rename git has recorded, oldest first, as absolute paths; null when
 * this is not a git repo or git fails.
 */
function renameHistory() {
  const git = (...gitArgs) =>
    execFileSync('git', ['-C', root, ...gitArgs], {
      encoding: 'utf8',
      maxBuffer: 1 << 28,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  let prefix, log;
  try {
    prefix = git('rev-parse', '--show-prefix').trim();
    log = git('log', '--reverse', '--name-status', '-M', '--diff-filter=R', '--format=', '-z');
  } catch {
    return null;
  }
  // Git names paths from the top of its work tree, which may be above root.
  const top = path.resolve(root, ...prefix.split('/').filter(Boolean).map(() => '..'));
  const renames = [];
  const byFrom = new Map();
  const byTo = new Map();
  const index = (map, key, i) => map.set(key, [...(map.get(key) ?? []), i]);
  const fields = log.split('\0');
  for (let f = 0; f + 2 < fields.length; f++) {
    if (!/^\s*R\d*$/.test(fields[f])) continue;
    const from = path.join(top, fields[f + 1]);
    const to = path.join(top, fields[f + 2]);
    f += 2;
    index(byFrom, from, renames.length);
    index(byTo, to, renames.length);
    renames.push({ from, to });
  }
  return { renames, byFrom, byTo };
}

/**
 * Where a renamed path ended up: the last path of every chain of renames
 * that starts at `p`. `after` is the rename the chain has already followed.
 */
function movedTo(history, p, after = -1, out = new Set()) {
  for (const i of history.byFrom.get(p) ?? []) {
    if (i <= after) continue;
    const { to } = history.renames[i];
    const movedAgain = (history.byFrom.get(to) ?? []).some((j) => j > i);
    if (movedAgain) movedTo(history, to, i, out);
    else out.add(to);
  }
  return out;
}

/** Every path a file had before its current one, walking its renames back. */
function earlierPaths(history, file, before = Infinity, out = []) {
  for (const i of history.byTo.get(file) ?? []) {
    if (i >= before) continue;
    const { from } = history.renames[i];
    out.push(from);
    earlierPaths(history, from, i, out);
  }
  return out;
}

/** The distinct paths a link with a missing target could point at instead. */
function replacementsFor(finding, history) {
  const { file, wrotePath } = finding;
  const rooted = wrotePath.startsWith('/');
  const resolveFrom = (dir) =>
    rooted ? path.join(root, wrotePath) : path.resolve(dir, wrotePath);
  const found = new Set();

  const here = resolveFrom(path.dirname(file));
  const withExtension = `${here}.md`;
  if (!wrotePath.endsWith('/') && fs.existsSync(withExtension) && fs.statSync(withExtension).isFile()) {
    found.add(withExtension); // (a)
  }
  if (history === null) return [...found];

  const follow = (p) => {
    for (const to of movedTo(history, p)) if (fs.existsSync(to)) found.add(to);
  };
  follow(here); // (b)
  if (!rooted) {
    const folders = new Set(earlierPaths(history, file).map((p) => path.dirname(p)));
    folders.delete(path.dirname(file));
    for (const dir of folders) {
      const there = resolveFrom(dir); // (c)
      if (fs.existsSync(there)) found.add(there);
      else follow(there);
    }
  }
  return [...found];
}

/** A path as it can be written inside a link target. */
function escapePath(p, inAngleBrackets) {
  const unsafe = inAngleBrackets ? /[%?#<>]/g : /[%?#<>()\\\s]/g;
  return p.replace(unsafe, (c) =>
    c.charCodeAt(0) < 128
      ? `%${c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')}`
      : encodeURIComponent(c),
  );
}

/** The link's target as written, with its path changed to point at `dest`. */
function targetFor(finding, dest) {
  const { file, link, wrotePath } = finding;
  const lead = /^\s*/.exec(link.target)[0];
  const cut = link.target.search(/[?#]/);
  const rest = cut === -1 ? '' : link.target.slice(cut);
  let p;
  if (wrotePath.startsWith('/')) {
    p = `/${rel(dest)}`;
  } else {
    p = path.relative(path.dirname(file), dest).split(path.sep).join('/') || '.';
    if (wrotePath.startsWith('./') && !p.startsWith('../')) p = `./${p}`;
  }
  return `${lead}${escapePath(p, link.inAngleBrackets)}${rest}`;
}

function fixLinks() {
  const history = renameHistory();
  const repairs = new Map(); // file -> [{ link, target }]
  for (const finding of linkFindings()) {
    if (finding.kind !== 'missing') continue;
    const where = `${rel(finding.file)}:${finding.line}`;
    const found = replacementsFor(finding, history);
    if (found.length > 1) {
      const options = found.map((p) => rel(p)).sort().join(' or ');
      console.log(`left ${where}: ${finding.link.target} could be ${options}`);
    }
    if (found.length !== 1) continue;
    const target = targetFor(finding, found[0]);
    repairs.set(finding.file, [...(repairs.get(finding.file) ?? []), { link: finding.link, target }]);
    console.log(`fixed ${where}: ${finding.link.target} -> ${target}`);
  }

  let fixed = 0;
  for (const [file, list] of repairs) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    // Right to left, so the columns of the links still to do stay true.
    list.sort((a, b) => b.link.line - a.link.line || b.link.start - a.link.start);
    for (const { link, target } of list) {
      const line = lines[link.line - 1];
      if (line.slice(link.start, link.end) !== link.target) {
        throw new Error(`${rel(file)}:${link.line}: the link is not where it was read`);
      }
      lines[link.line - 1] = line.slice(0, link.start) + target + line.slice(link.end);
      fixed++;
    }
    fs.writeFileSync(file, lines.join('\n'));
  }

  if (history === null) {
    console.log('fix-links: no git history here, so only missing extensions were looked for');
  }
  anchorCache.clear();
  const left = linkFindings().length;
  console.log(
    `fix-links: fixed ${plural(fixed, 'link')}, ${plural(left, 'link finding')} left for an author`,
  );
}

// ----------------------------------------------------------------- report

function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

if (command === 'fix-links') {
  fixLinks();
  process.exit(0);
}

const groups = [];
if (command !== 'names') groups.push(['links', checkLinks()]);
if (command !== 'links') groups.push(['folder summary names', checkSummaryNames()]);
let total = 0;
for (const [title, findings] of groups) {
  if (findings.length === 0) continue;
  total += findings.length;
  console.log(`${title}:`);
  for (const f of findings) console.log(`  ${f}`);
}
console.log(`check-intent: ${plural(total, 'issue')} in ${plural(scanned.length, 'file')}`);
process.exit(total === 0 ? 0 : 1);
