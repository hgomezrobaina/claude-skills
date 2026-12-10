// node --test spec-tools.test.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import {
  DEFAULT_PATTERNS,
  brokenLinks,
  checkSpec,
  matchPatterns,
  parseAddedLines,
  parseBase,
  parsePatterns,
} from './spec-tools.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const PLAN_FILES = join(HERE, 'plan-files.sh');

test('parseBase lee repo@sha de la línea Base y de sus continuaciones', () => {
  const tasksText = '# T\n\n**Base:** `front@ee7769b43` · back@7d3a119df (dev)\n  cube@79428ea\n\nresto x@abcdef12345';
  assert.deepEqual(parseBase({ tasksText }), [
    { repo: 'front', sha: 'ee7769b43' },
    { repo: 'back', sha: '7d3a119df' },
    { repo: 'cube', sha: '79428ea' },
  ]);
});

test('parseBase sin línea Base devuelve vacío', () => {
  assert.deepEqual(parseBase({ tasksText: '# nada' }), []);
});

test('parseAddedLines numera las líneas añadidas por hunk', () => {
  const diffText = [
    'diff --git a/a.ts b/a.ts',
    '--- a/a.ts',
    '+++ b/a.ts',
    '@@ -1,0 +2,2 @@',
    '+uno',
    '+dos',
    '@@ -9 +10 @@',
    '-viejo',
    '+nuevo',
    'diff --git a/b.ts b/b.ts',
    '--- a/b.ts',
    '+++ /dev/null',
    '@@ -1 +0,0 @@',
    '-borrado',
  ].join('\n');
  assert.deepEqual(parseAddedLines({ diffText }), [
    { file: 'a.ts', line: 2, text: 'uno' },
    { file: 'a.ts', line: 3, text: 'dos' },
    { file: 'a.ts', line: 10, text: 'nuevo' },
  ]);
});

test('parsePatterns rechaza modos desconocidos y columnas faltantes', () => {
  assert.throws(() => {
    return parsePatterns({ text: 'x\tadded\t-\tfoo', source: 's' });
  }, /5 columnas/);
  assert.throws(() => {
    return parsePatterns({ text: 'x\tother\t-\tfoo\tmsg', source: 's' });
  }, /modo/);
});

// Un caso que debe saltar y uno que no, por cada patrón global.
const SAMPLES = {
  'any-unknown-never': { file: 'a.ts', hit: 'const x: any = 1;', miss: 'const many = 1; // any time' },
  'literal-type': { file: 'a.ts', hit: "type Step = 'plan' | 'pay';", miss: 'type Props = { a: string };' },
  'inline-type': { file: 'a.ts', hit: 'function f({ a }: { a: string }) {', miss: 'function f({ a }: Props) {' },
  'positional-params': { file: 'a.ts', hit: 'setRange(range: DateRange, preset: Key): State {', miss: 'setRange({ range }: Props): State {' },
  'enum-table': { file: 'a.ts', hit: 'const m: Record<CarStatus, string> = {};', miss: 'const m: Record<string, number> = {};' },
  'structured-string': { file: 'a.ts', hit: 'const k = `${list}.${name}`;', miss: 'const k = `Hola ${name}`;' },
  'untied-value': { file: 'a.ts', hit: '  value: number | string;', miss: '  value: number;' },
  'type-inheritance': { file: 'a.ts', hit: 'interface CarDetailResponse extends CarResponse {', miss: 'class SoldCar extends Car {' },
  'class-union': { file: 'a.ts', hit: 'type X = IposReview | OtherReview;', miss: 'type X = string | null;' },
  override: { file: 'a.ts', hit: '  override title(): string {', miss: '  title(): string {' },
  'static-service': { file: 'a.ts', hit: '  static execute(props: Props) {', miss: '  execute(props: Props) {' },
  'new-and-call': { file: 'a.ts', hit: 'new PaymentValidator({ a }).validate();', miss: 'const v = new PaymentValidator({ a });' },
  'mapper-side-effect': { file: 'payment-mapper.ts', hit: '    console.warn("x");', miss: '    return { a: dto.a };' },
  'optional-response': { file: 'car.response.ts', hit: '  name?: string;', miss: '  name: string | null;' },
  'callback-no-on': { file: 'a.tsx', hit: '  openModal: () => void;', miss: '  onOpenModal: () => void;' },
  'prefixed-props': { file: 'a.tsx', hit: '  nextText: string;', miss: '  next: NextButton;' },
  'money-arith': { file: 'a.ts', hit: 'const net = amount - fee;', miss: 'openReport("car.total-count");' },
  'block-comment': { file: 'a.ts', hit: '/**', miss: '/** Una línea. */' },
  shortcuts: { file: 'a.ts', hit: 'console.log(x);', miss: 'logger.info(x);' },
  'visual-scale': { file: 'a.tsx', hit: '<div className="p-[13px]">', miss: '<div className="p-4">' },
  'file-not-kebab': { name: 'src/utils/buildPerson.ts', ok: 'src/utils/build-person.ts' },
  'hook-ts': { name: 'src/hooks/useThing.ts', ok: 'src/hooks/useThing.tsx' },
  'provider-in-domain': { file: 'src/payment/domain/services/report.ts', hit: '  cloverPaymentId: string;', miss: '  amount: Decimal;' },
  'provider-file-in-domain': { name: 'src/payment/domain/services/report-clover-payment.ts', ok: 'src/payment/infrastructure/clover/clover-payment-gateway.ts' },
};

test('cada patrón global tiene muestra y salta solo donde debe', () => {
  const patterns = parsePatterns({ text: readFileSync(DEFAULT_PATTERNS, 'utf8'), source: DEFAULT_PATTERNS });
  assert.deepEqual(patterns.map((p) => {
    return p.id;
  }).sort(), Object.keys(SAMPLES).sort());
  for (const pattern of patterns) {
    const sample = SAMPLES[pattern.id];
    if (pattern.mode === 'files') {
      const hits = matchPatterns({ patterns: [pattern], repo: 'r', added: [], files: [sample.name, sample.ok] });
      assert.deepEqual(hits.map((h) => {
        return h.where;
      }), [`r/${sample.name}`], pattern.id);
      continue;
    }
    const added = [
      { file: sample.file, line: 1, text: sample.hit },
      { file: sample.file, line: 2, text: sample.miss },
    ];
    const hits = matchPatterns({ patterns: [pattern], repo: 'r', added, files: [] });
    assert.deepEqual(hits.map((h) => {
      return h.where;
    }), [`r/${sample.file}:1`], pattern.id);
  }
});

test('brokenLinks ignora externos, anclas y código', () => {
  const dir = mkdtempSync(join(tmpdir(), 'links-'));
  writeFileSync(join(dir, 'design.md'), 'x');
  const markdown = '[ok](./design.md#a) [web](https://x.y) [ancla](#b) `[no](./nope.md)` [roto](../../nope.md) [clip](./videos/E2E-1.mp4)';
  assert.deepEqual(brokenLinks({ file: join(dir, 'tasks.md'), markdown }), ['../../nope.md']);
});

test('checkSpec valida ubicación, nombres, importancia, base y pendientes', () => {
  const dir = mkdtempSync(join(tmpdir(), 'spec-'));
  const spec = join(dir, 'docs/specs/in-progress/9001-my-plan');
  mkdirSync(join(spec, 'diagrams'), { recursive: true });
  writeFileSync(join(spec, 'requirements.md'), '**Importancia:** media');
  writeFileSync(join(spec, 'tasks.md'), 'sin base');
  const files = ['requirements.md', 'tasks.md', 'pendientes.md', 'pending-items.md', 'diagrams/Plan US1.mmd', 'handoff/README.md'];
  const { errors } = checkSpec({ dir: spec, files });
  assert.equal(errors.length, 3, errors.join('\n'));
  assert.match(errors.join('\n'), /Plan US1/);
  assert.match(errors.join('\n'), /conviven/);
  assert.match(errors.join('\n'), /Base/);
  const pending = spec.replace('in-progress', 'pending/2-medium');
  mkdirSync(pending, { recursive: true });
  writeFileSync(join(pending, 'requirements.md'), '**Importancia:** media');
  const ok = checkSpec({ dir: pending, files: ['requirements.md', 'pending-items.md'] });
  assert.deepEqual(ok.errors, []);
  const bad = checkSpec({ dir: join(dir, 'docs/specs/pending/my-plan'), files: [] });
  assert.match(bad.errors.join('\n'), /no está en docs\/specs/);
});

test('review-diff de punta a punta sobre un repo temporal', () => {
  const root = mkdtempSync(join(tmpdir(), 'ws-'));
  const repo = join(root, 'app');
  mkdirSync(repo);
  const git = (args) => {
    return execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' });
  };
  git(['init', '-q']);
  git(['-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-q', '--allow-empty', '-m', 'base']);
  const sha = git(['rev-parse', '--short=10', 'HEAD']).trim();
  writeFileSync(join(repo, 'useThing.ts'), 'export const x: any = 1;\n');
  const spec = join(root, 'spec');
  mkdirSync(spec);
  writeFileSync(join(spec, 'tasks.md'), `**Base:** app@${sha}\n`);
  const out = execFileSync('bash', [PLAN_FILES, 'review-diff', spec], { cwd: root, encoding: 'utf8' });
  assert.match(out, /== any-unknown-never \(1\)/);
  assert.match(out, /app\/useThing\.ts:1: export const x: any = 1;/);
  assert.match(out, /== hook-ts \(1\)/);
});

test('next-slot y next-todo-slot cuentan hacia abajo', () => {
  const root = mkdtempSync(join(tmpdir(), 'slot-'));
  mkdirSync(join(root, 'specs/pending/1-urgent/9950-a'), { recursive: true });
  mkdirSync(join(root, 'specs/finished/9940-b'), { recursive: true });
  mkdirSync(join(root, 'todo/2-medium/9990-c'), { recursive: true });
  const run = (args) => {
    return execFileSync('bash', [PLAN_FILES, ...args], { encoding: 'utf8' }).trim();
  };
  assert.equal(run(['next-slot', join(root, 'specs')]), '9939');
  assert.equal(run(['next-todo-slot', join(root, 'todo')]), '9989');
});
