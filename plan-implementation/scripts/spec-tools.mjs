#!/usr/bin/env node
// Herramientas de spec que plan-files.sh delega:
//   review-diff <spec> [--patterns <tsv>]... [--root <dir>]
//   links-check <spec>
//   spec-check <spec>
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const DEFAULT_PATTERNS = join(HERE, 'review-patterns.tsv');
const MAX_FILE_BYTES = 1024 * 1024;

// ---------- review-diff ----------

export function parsePatterns({ text, source }) {
  const patterns = [];
  text.split('\n').forEach((raw, index) => {
    const line = raw.replace(/\r$/, '');
    if (line.trim() === '' || line.trimStart().startsWith('#')) {
      return;
    }
    const cols = line.split('\t');
    if (cols.length < 5) {
      throw new Error(`${source}:${index + 1}: hacen falta 5 columnas separadas por TAB`);
    }
    const [id, mode, pathRegex, regex, ...message] = cols;
    if (mode !== 'added' && mode !== 'files') {
      throw new Error(`${source}:${index + 1}: modo «${mode}» desconocido (added | files)`);
    }
    patterns.push({
      id,
      mode,
      path: pathRegex === '-' ? null : new RegExp(pathRegex),
      regex: new RegExp(regex),
      message: message.join('\t'),
    });
  });
  return patterns;
}

export function parseBase({ tasksText }) {
  const lines = tasksText.split('\n');
  const start = lines.findIndex((line) => {
    return line.includes('**Base:**');
  });
  if (start === -1) {
    return [];
  }
  const block = [];
  for (let i = start; i < lines.length; i += 1) {
    if (i > start && lines[i].trim() === '') {
      break;
    }
    block.push(lines[i]);
  }
  const found = block.join(' ').matchAll(/([A-Za-z0-9._-]+)@([0-9a-f]{7,40})\b/g);
  const bases = [];
  for (const match of found) {
    bases.push({ repo: match[1], sha: match[2] });
  }
  return bases;
}

export function parseAddedLines({ diffText }) {
  const added = [];
  let file = null;
  let lineNo = 0;
  for (const line of diffText.split('\n')) {
    if (line.startsWith('+++ ')) {
      file = line === '+++ /dev/null' ? null : line.replace(/^\+\+\+ b\//, '');
      continue;
    }
    if (line.startsWith('@@')) {
      const hunk = line.match(/\+(\d+)/);
      lineNo = hunk ? Number(hunk[1]) : 0;
      continue;
    }
    if (file === null || line.startsWith('--- ')) {
      continue;
    }
    if (line.startsWith('+')) {
      added.push({ file, line: lineNo, text: line.slice(1) });
      lineNo += 1;
    } else if (!line.startsWith('-') && !line.startsWith('\\')) {
      lineNo += 1;
    }
  }
  return added;
}

function git({ dir, args }) {
  return execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
}

function resolveRepo({ root, name }) {
  const candidates = [join(root, name), root];
  for (const dir of candidates) {
    if (!existsSync(dir)) {
      continue;
    }
    try {
      const top = git({ dir, args: ['rev-parse', '--show-toplevel'] }).trim();
      if (basename(top) === name) {
        return top;
      }
    } catch {
      // no es un repo: se prueba el siguiente candidato
    }
  }
  return null;
}

function collectRepoChanges({ dir, sha }) {
  const diff = git({ dir, args: ['diff', '--no-color', '--no-ext-diff', '-U0', sha] });
  const added = parseAddedLines({ diffText: diff });
  const files = git({ dir, args: ['diff', '--name-only', '--diff-filter=AR', sha] }).split('\n').filter(Boolean);
  const untracked = git({ dir, args: ['ls-files', '--others', '--exclude-standard'] }).split('\n').filter(Boolean);
  for (const file of untracked) {
    files.push(file);
    const full = join(dir, file);
    if (statSync(full).size > MAX_FILE_BYTES) {
      continue;
    }
    const content = readFileSync(full, 'utf8');
    if (content.includes('\u0000')) {
      continue;
    }
    content.split('\n').forEach((text, index) => {
      added.push({ file, line: index + 1, text });
    });
  }
  return { added, files };
}

export function matchPatterns({ patterns, repo, added, files }) {
  const hits = [];
  for (const pattern of patterns) {
    if (pattern.mode === 'files') {
      for (const file of files) {
        if (pattern.regex.test(file) && (pattern.path === null || pattern.path.test(file))) {
          hits.push({ id: pattern.id, where: `${repo}/${file}`, text: '' });
        }
      }
      continue;
    }
    for (const entry of added) {
      if (pattern.path !== null && !pattern.path.test(entry.file)) {
        continue;
      }
      if (pattern.regex.test(entry.text)) {
        hits.push({ id: pattern.id, where: `${repo}/${entry.file}:${entry.line}`, text: entry.text.trim().slice(0, 160) });
      }
    }
  }
  return hits;
}

function reviewDiff(argv) {
  const spec = argv[0];
  if (!spec) {
    fail('Uso: review-diff <spec> [--patterns <tsv>]... [--root <dir>]');
  }
  const sources = [DEFAULT_PATTERNS];
  let root = process.cwd();
  for (let i = 1; i < argv.length; i += 1) {
    if (argv[i] === '--patterns') {
      sources.push(argv[i + 1]);
      i += 1;
    } else if (argv[i] === '--root') {
      root = resolve(argv[i + 1]);
      i += 1;
    } else {
      fail(`Argumento desconocido: ${argv[i]}`);
    }
  }
  const patterns = sources.flatMap((source) => {
    return parsePatterns({ text: readFileSync(source, 'utf8'), source });
  });
  const tasks = join(spec, 'tasks.md');
  if (!existsSync(tasks)) {
    fail(`No existe ${tasks}.`);
  }
  const bases = parseBase({ tasksText: readFileSync(tasks, 'utf8') });
  if (bases.length === 0) {
    fail('tasks.md no tiene una línea **Base:** con repo@sha.');
  }
  const messages = new Map(patterns.map((pattern) => {
    return [pattern.id, pattern.message];
  }));
  const all = [];
  for (const base of bases) {
    const dir = resolveRepo({ root, name: base.repo });
    if (dir === null) {
      console.error(`⚠ no encontré el repo ${base.repo} desde ${root}; queda fuera.`);
      continue;
    }
    const changes = collectRepoChanges({ dir, sha: base.sha });
    all.push(...matchPatterns({ patterns, repo: base.repo, ...changes }));
  }
  const byId = new Map();
  for (const hit of all) {
    const list = byId.get(hit.id) ?? [];
    list.push(hit);
    byId.set(hit.id, list);
  }
  for (const [id, hits] of byId) {
    console.log(`\n== ${id} (${hits.length}) — ${messages.get(id)}`);
    for (const hit of hits) {
      console.log(hit.text === '' ? `  ${hit.where}` : `  ${hit.where}: ${hit.text}`);
    }
  }
  console.log(`\n${all.length} señales en ${byId.size} patrones. Son heurísticas: cada una se revisa a mano y la relectura de cada archivo sigue haciendo falta.`);
}

// ---------- links-check ----------

function walk({ dir, skip }) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) {
      continue;
    }
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      out.push(...walk({ dir: full, skip }));
    } else {
      out.push(full);
    }
  }
  return out;
}

export function findLinks({ markdown }) {
  const links = [];
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const match of withoutCode.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    links.push(match[1]);
  }
  return links;
}

export function brokenLinks({ file, markdown }) {
  const broken = [];
  for (const target of findLinks({ markdown })) {
    if (/^(https?:|mailto:|#)/.test(target) || /(^|\/)videos\//.test(target)) {
      continue;
    }
    const path = decodeURIComponent(target.split('#')[0].split('?')[0]);
    if (path === '') {
      continue;
    }
    if (!existsSync(resolve(dirname(file), path))) {
      broken.push(target);
    }
  }
  return broken;
}

function linksCheck(argv) {
  const spec = argv[0];
  if (!spec || !existsSync(spec)) {
    fail('Uso: links-check <spec>');
  }
  let count = 0;
  for (const file of walk({ dir: spec, skip: new Set(['videos', 'node_modules']) })) {
    if (!file.endsWith('.md')) {
      continue;
    }
    for (const target of brokenLinks({ file, markdown: readFileSync(file, 'utf8') })) {
      console.log(`✗ ${relative(spec, file)}: ${target}`);
      count += 1;
    }
  }
  if (count > 0) {
    console.log(`${count} enlaces rotos.`);
    process.exit(1);
  }
  console.log('✓ enlaces relativos al día');
}

// ---------- spec-check ----------

const LOCATION = /docs\/specs\/(pending\/(1-urgent|2-medium|3-low)|in-progress|finished)\/\d{4}-[a-z0-9]+(-[a-z0-9]+)*$/;
const NAME = /^[a-z0-9][a-z0-9.-]*$/;
const NAME_EXCEPTIONS = new Set(['README.md', 'README.pdf']);

export function checkSpec({ dir, files }) {
  const errors = [];
  const warnings = [];
  if (!LOCATION.test(dir)) {
    errors.push('la carpeta no está en docs/specs/{pending/<nivel>,in-progress,finished}/<orden>-<slug> en kebab-case');
  }
  for (const file of files) {
    const parts = file.split('/');
    if (parts[0] === 'videos' || parts[0] === 'mockup') {
      continue;
    }
    for (const part of parts) {
      if (!NAME.test(part) && !NAME_EXCEPTIONS.has(part)) {
        errors.push(`nombre fuera de kebab-case/inglés: ${file}`);
        break;
      }
    }
  }
  const has = (name) => {
    return files.includes(name);
  };
  const read = (name) => {
    return readFileSync(join(dir, name), 'utf8');
  };
  if (!has('requirements.md')) {
    errors.push('falta requirements.md');
  } else if (!read('requirements.md').includes('**Importancia:**')) {
    errors.push('requirements.md no tiene **Importancia:**');
  }
  if (has('pendientes.md') && has('pending-items.md')) {
    errors.push('conviven pendientes.md y pending-items.md: queda uno solo (pending-items.md)');
  } else if (has('pendientes.md')) {
    warnings.push('usa el nombre viejo pendientes.md (aceptado en specs anteriores al 2026-12-10)');
  }
  if (has('changed-files.md')) {
    errors.push('changed-files.md está descartado (Decisión 2026-11-04)');
  }
  const started = /\/(in-progress|finished)\//.test(dir);
  if (started && has('tasks.md') && !read('tasks.md').includes('**Base:**')) {
    errors.push('el spec ya arrancó y tasks.md no tiene **Base:**');
  }
  return { errors, warnings };
}

function specCheck(argv) {
  const spec = argv[0];
  if (!spec || !existsSync(spec)) {
    fail('Uso: spec-check <spec>');
  }
  const dir = resolve(spec);
  const files = walk({ dir, skip: new Set(['node_modules']) }).map((file) => {
    return relative(dir, file);
  });
  const { errors, warnings } = checkSpec({ dir, files });
  for (const warning of warnings) {
    console.log(`⚠ ${warning}`);
  }
  for (const error of errors) {
    console.log(`✗ ${error}`);
  }
  if (errors.length > 0) {
    process.exit(1);
  }
  console.log('✓ forma del spec correcta');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const COMMANDS = { 'review-diff': reviewDiff, 'links-check': linksCheck, 'spec-check': specCheck };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const command = COMMANDS[process.argv[2]];
  if (!command) {
    fail(`Uso: spec-tools.mjs ${Object.keys(COMMANDS).join(' | ')} …`);
  }
  command(process.argv.slice(3));
}
