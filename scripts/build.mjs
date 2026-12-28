#!/usr/bin/env node
/**
 * Lodestar UI build script.
 *
 * Syncs the canonical skill in skills/lodestar-ui to:
 *   - plugins/lodestar-ui/skills/lodestar-ui   (Claude Code plugin)
 *   - catalog/lodestar-ui + catalog/index.json (OpenCode HTTP catalog)
 *
 * Validates the Agent Skills frontmatter and portability limits.
 * Run with --check to verify everything is in sync (used in CI).
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILL = 'lodestar-ui';
const SRC = path.join(ROOT, 'skills', SKILL);
const PLUGIN_DEST = path.join(ROOT, 'plugins', SKILL, 'skills', SKILL);
const CATALOG_DIR = path.join(ROOT, 'catalog');
const CATALOG_DEST = path.join(CATALOG_DIR, SKILL);
const CATALOG_INDEX = path.join(CATALOG_DIR, 'index.json');
const CHECK = process.argv.includes('--check');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

const errors = [];
const info = [];

function walk(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, base));
    else if (entry.isFile()) out.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return out.sort();
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function sameDir(a, b) {
  if (!fs.existsSync(b)) return false;
  const fa = walk(a);
  const fb = walk(b);
  if (fa.join('\n') !== fb.join('\n')) return false;
  return fa.every((f) => sha256(path.join(a, f)) === sha256(path.join(b, f)));
}

function copyFresh(src, dest) {
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
}

// --- Validate the source skill (Agent Skills spec + Antigravity read limits) ---
function validate() {
  if (!fs.existsSync(SRC)) {
    errors.push(`Source directory not found: ${SRC}`);
    return null;
  }
  const files = walk(SRC);
  if (!files.includes('SKILL.md')) {
    errors.push('skills/lodestar-ui/SKILL.md is missing');
    return null;
  }

  const raw = fs.readFileSync(path.join(SRC, 'SKILL.md'), 'utf8');
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!fm) {
    errors.push('SKILL.md has no YAML frontmatter');
  } else {
    const front = fm[1];
    const body = raw.slice(fm[0].length);
    const nameM = /^name:\s*(.+?)\s*$/m.exec(front);
    const name = nameM ? nameM[1].replace(/^['"]|['"]$/g, '') : '';
    if (name !== SKILL) errors.push(`SKILL.md name must be "${SKILL}" (found "${name || 'missing'}")`);
    if (name.length > 64) errors.push('SKILL.md name exceeds 64 characters');
    const descM = /^description:\s*(.+?)\s*$/m.exec(front);
    const desc = descM ? descM[1].replace(/^['"]|['"]$/g, '') : '';
    if (!desc) errors.push('SKILL.md description is missing');
    else if (desc.length > 1024) errors.push(`SKILL.md description is ${desc.length} chars (max 1024)`);
    const bodyBytes = Buffer.byteLength(body, 'utf8');
    if (bodyBytes > 24000) errors.push(`SKILL.md body is ${bodyBytes} bytes (Antigravity preloaded limit: 24,000)`);
    info.push(`SKILL.md: name=${name}, description=${desc.length} chars, body=${bodyBytes} bytes`);
  }

  for (const f of files) {
    const full = path.join(SRC, f);
    const size = fs.statSync(full).size;
    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/).length;
    if (lines > 800) errors.push(`${f}: ${lines} lines (per-read limit is 800)`);
    if (size > 46080) errors.push(`${f}: ${size} bytes (per-read limit is 45 KiB)`);
  }
  info.push(`Skill files: ${files.length} (${files.filter((f) => f.startsWith('references/')).length} references)`);
  return files;
}

// --- Validate Claude plugin manifests against package version ---
function validateManifests() {
  const pluginJson = path.join(ROOT, 'plugins', SKILL, '.claude-plugin', 'plugin.json');
  const marketplaceJson = path.join(ROOT, '.claude-plugin', 'marketplace.json');
  try {
    const plugin = JSON.parse(fs.readFileSync(pluginJson, 'utf8'));
    if (plugin.name !== SKILL) errors.push('plugin.json: name must be lodestar-ui');
    if (plugin.version !== pkg.version) errors.push(`plugin.json: version ${plugin.version} != package.json ${pkg.version}`);
    const market = JSON.parse(fs.readFileSync(marketplaceJson, 'utf8'));
    const entry = (market.plugins || []).find((p) => p.name === SKILL);
    if (!entry) errors.push('marketplace.json: no lodestar-ui plugin entry');
    if (market.owner?.name !== pkg.author) errors.push('marketplace.json: owner.name does not match package author');
    info.push(`Manifests: plugin ${plugin.name}@${plugin.version}, marketplace ${market.name}`);
  } catch (e) {
    errors.push(`Manifest check failed: ${e.message}`);
  }
}

const files = validate();
validateManifests();

for (const line of info) console.log(`• ${line}`);
if (errors.length) {
  console.error('\n✗ Validation failed:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const catalogIndex = `${JSON.stringify({ skills: [{ name: SKILL, version: pkg.version, files }] }, null, 2)}\n`;

if (CHECK) {
  let ok = true;
  if (!sameDir(SRC, PLUGIN_DEST)) {
    ok = false;
    console.error(`✗ Out of sync: plugins/${SKILL}/skills/${SKILL} — run "npm run build"`);
  }
  if (!sameDir(SRC, CATALOG_DEST)) {
    ok = false;
    console.error(`✗ Out of sync: catalog/${SKILL} — run "npm run build"`);
  }
  const currentIndex = fs.existsSync(CATALOG_INDEX) ? fs.readFileSync(CATALOG_INDEX, 'utf8') : '';
  if (currentIndex !== catalogIndex) {
    ok = false;
    console.error('✗ Out of sync: catalog/index.json — run "npm run build"');
  }
  if (!ok) process.exit(1);
  console.log(green('✓ Everything is in sync.'));
  process.exit(0);
} else {
  copyFresh(SRC, PLUGIN_DEST);
  copyFresh(SRC, CATALOG_DEST);
  fs.mkdirSync(CATALOG_DIR, { recursive: true });
  fs.writeFileSync(CATALOG_INDEX, catalogIndex);
  console.log(green(`✓ Synced skill to plugin and catalog (v${pkg.version}, ${files.length} files).`));
}

function green(s) {
  return process.stdout.isTTY && !process.env.NO_COLOR ? `\x1b[32m${s}\x1b[0m` : s;
}
