#!/usr/bin/env node
/**
 * Lodestar UI installer.
 *
 * Installs the lodestar-ui Agent Skill into one or more AI coding harnesses.
 * Zero dependencies. Node.js 18+.
 *
 *   npx -y github:ItsVilax/lodestar-ui install
 *   npx -y github:ItsVilax/lodestar-ui install --harness claude-code,codex,dsh
 *   npx -y github:ItsVilax/lodestar-ui install --project
 *   npx -y github:ItsVilax/lodestar-ui status
 *   npx -y github:ItsVilax/lodestar-ui remove --harness claude-code
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(PKG_ROOT, 'package.json'), 'utf8'));
const SKILL_NAME = 'lodestar-ui';
const REPO = 'ItsVilax/lodestar-ui';
const RAW_CATALOG = `https://raw.githubusercontent.com/${REPO}/main/catalog`;
const HOME = os.homedir();
const CWD = process.cwd();
const IS_WIN = process.platform === 'win32';
const COLOR = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;
const paint = (code, s) => (COLOR ? `\x1b[${code}m${s}\x1b[0m` : s);
const bold = (s) => paint('1', s);
const dim = (s) => paint('2', s);
const green = (s) => paint('32', s);
const red = (s) => paint('31', s);
const yellow = (s) => paint('33', s);
const cyan = (s) => paint('36', s);

/**
 * Skill discovery directories, verified against each harness's docs (Dec 2026).
 * global/project values are relative to the home directory / current directory.
 */
const HARNESSES = {
  'claude-code': {
    label: 'Claude Code',
    global: ['.claude/skills'],
    project: ['.claude/skills'],
  },
  codex: {
    label: 'OpenAI Codex',
    global: ['.agents/skills'],
    project: ['.agents/skills'],
  },
  opencode: {
    label: 'OpenCode',
    global: ['.config/opencode/skills'],
    project: ['.opencode/skills'],
  },
  antigravity: {
    label: 'Google Antigravity',
    global: ['.gemini/config/skills'],
    project: ['.agents/skills'],
  },
  dsh: {
    label: 'DeepSeek Harness (DSH)',
    global: ['.dsh/skills'],
    project: ['.dsh/skills'],
  },
  hermes: {
    label: 'Hermes Agent',
    global: ['.hermes/skills'],
    project: ['.agents/skills'],
  },
  agents: {
    label: 'Universal Agent Skills (.agents)',
    global: ['.agents/skills'],
    project: ['.agents/skills'],
  },
};

const ALIASES = {
  claude: 'claude-code',
  'claude-code': 'claude-code',
  codex: 'codex',
  openai: 'codex',
  opencode: 'opencode',
  antigravity: 'antigravity',
  'antigravity-cli': 'antigravity',
  google: 'antigravity',
  dsh: 'dsh',
  deepseek: 'dsh',
  'deepseek-harness': 'dsh',
  hermes: 'hermes',
  'hermes-agent': 'hermes',
  agents: 'agents',
  universal: 'agents',
  generic: 'agents',
};

const DEFAULT_HARNESSES = ['claude-code', 'codex', 'opencode', 'antigravity', 'dsh', 'hermes', 'agents'];

const HELP = `${bold('Lodestar UI')} — cross-platform UX/UI design knowledge base for AI agents.

${bold('Usage')}
  lodestar-ui [install] [options]    Install the skill (default: global, all harnesses)
  lodestar-ui status [options]       Show where the skill is installed
  lodestar-ui remove [options]       Uninstall from selected harnesses
  lodestar-ui harnesses              List supported harnesses and paths

${bold('Options')}
  -g, --global              Install for the current user (default)
      --project             Install into the current project instead
  -a, --harness <list>      Comma-separated harness ids, or "all" (default: all)
      --dir <skills-dir>    Extra custom skills directory (repeatable)
      --from <path>         Use a local skill directory as the source
      --dry-run             Show what would change without writing files
  -h, --help                Show this help
  -v, --version             Print version

${bold('Harnesses')}
  ${Object.keys(HARNESSES).join(', ')}  (aliases: claude, deepseek, hermes-agent, universal, …)

${bold('Examples')}
  ${dim('# Install into every supported harness (global)')}
  npx -y github:${REPO} install
  ${dim('# Only Claude Code, Codex and DeepSeek Harness')}
  npx -y github:${REPO} install --harness claude-code,codex,dsh
  ${dim('# Project-local install for OpenCode and Claude Code')}
  npx -y github:${REPO} install --project --harness opencode,claude-code
  ${dim('# Custom skills directory')}
  npx -y github:${REPO} install --dir ./my-skills/
  ${dim('# Or use the open Agent Skills CLI (78+ agents)')}
  npx skills add ${REPO} -g -a claude-code -a codex -a opencode -y
`;

function expandHome(p) {
  if (p === '~') return HOME;
  if (p.startsWith('~/') || p.startsWith('~\\')) return path.join(HOME, p.slice(2));
  return p;
}

function prettyPath(p) {
  const rel = path.relative(HOME, p);
  if (rel && !rel.startsWith('..') && !path.isAbsolute(rel)) return `~/${rel.split(path.sep).join('/')}`;
  return p;
}

function parseArgs(argv) {
  const opts = {
    command: 'install',
    global: false,
    project: false,
    harnesses: [],
    dirs: [],
    from: null,
    dryRun: false,
    help: false,
    version: false,
  };
  const commands = new Map([
    ['install', 'install'],
    ['i', 'install'],
    ['add', 'install'],
    ['remove', 'remove'],
    ['rm', 'remove'],
    ['uninstall', 'remove'],
    ['status', 'status'],
    ['ls', 'status'],
    ['list', 'status'],
    ['harnesses', 'harnesses'],
    ['help', 'help'],
  ]);
  let i = 0;
  if (argv[0] && commands.has(argv[0])) {
    opts.command = commands.get(argv[0]);
    i = 1;
  }
  const need = (flag) => {
    const v = argv[++i];
    if (!v || v.startsWith('-')) fail(`Option ${flag} needs a value.`);
    return v;
  };
  for (; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-g' || a === '--global') opts.global = true;
    else if (a === '--project' || a === '-p') opts.project = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '-h' || a === '--help') opts.help = true;
    else if (a === '-v' || a === '--version') opts.version = true;
    else if (a === '-a' || a === '--harness' || a === '--agent') {
      for (const part of need(a).split(',')) {
        const id = part.trim().toLowerCase();
        if (id) opts.harnesses.push(id);
      }
    } else if (a === '--dir') {
      opts.dirs.push(path.resolve(CWD, expandHome(need(a))));
    } else if (a === '--from') {
      opts.from = path.resolve(CWD, expandHome(need(a)));
    } else if (a.startsWith('--harness=')) {
      for (const part of a.slice('--harness='.length).split(',')) if (part.trim()) opts.harnesses.push(part.trim().toLowerCase());
    } else if (a.startsWith('--dir=')) {
      opts.dirs.push(path.resolve(CWD, expandHome(a.slice('--dir='.length))));
    } else {
      fail(`Unknown option: ${a}\nRun "lodestar-ui --help" for usage.`);
    }
  }
  if (opts.global && opts.project) fail('Use either --global or --project, not both.');
  return opts;
}

function fail(msg) {
  console.error(`${red('✗')} ${msg}`);
  process.exit(2);
}

function resolveHarnesses(list) {
  const out = [];
  const push = (id) => {
    if (!out.includes(id)) out.push(id);
  };
  if (!list.length) DEFAULT_HARNESSES.forEach(push);
  for (const raw of list) {
    if (raw === 'all' || raw === '*') {
      DEFAULT_HARNESSES.forEach(push);
      continue;
    }
    const id = ALIASES[raw] || raw;
    if (!HARNESSES[id]) {
      fail(`Unknown harness "${raw}". Supported: ${Object.keys(HARNESSES).join(', ')} (or "all").`);
    }
    push(id);
  }
  return out;
}

function getTargets(opts, harnessIds) {
  const scope = opts.project ? 'project' : 'global';
  const base = scope === 'project' ? CWD : HOME;
  const targets = [];
  const seen = new Map();
  const add = (dir, label) => {
    const dest = path.resolve(dir, SKILL_NAME);
    const key = IS_WIN ? dest.toLowerCase() : dest;
    if (seen.has(key)) {
      const prev = seen.get(key);
      if (!prev.labels.includes(label)) prev.labels.push(label);
      return;
    }
    const t = { dest, labels: [label] };
    seen.set(key, t);
    targets.push(t);
  };
  for (const id of harnessIds) {
    for (const rel of HARNESSES[id][scope]) add(path.join(base, rel), HARNESSES[id].label);
  }
  for (const dir of opts.dirs) add(dir, 'Custom directory');
  return { scope, targets };
}

async function fetchSkillFromGitHub() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lodestar-ui-'));
  try {
    const indexRes = await fetch(`${RAW_CATALOG}/index.json`);
    if (!indexRes.ok) throw new Error(`catalog/index.json → HTTP ${indexRes.status}`);
    const index = await indexRes.json();
    const entry = (index.skills || []).find((s) => s.name === SKILL_NAME);
    if (!entry || !Array.isArray(entry.files) || !entry.files.includes('SKILL.md')) {
      throw new Error('catalog/index.json has no lodestar-ui entry');
    }
    for (const file of entry.files) {
      const encoded = file.split('/').map(encodeURIComponent).join('/');
      const res = await fetch(`${RAW_CATALOG}/${SKILL_NAME}/${encoded}`);
      if (!res.ok) throw new Error(`${file} → HTTP ${res.status}`);
      const out = path.join(tmp, ...file.split('/'));
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
    }
    return { dir: tmp, version: entry.version || null, cleanup: () => fs.rmSync(tmp, { recursive: true, force: true }) };
  } catch (e) {
    fs.rmSync(tmp, { recursive: true, force: true });
    throw e;
  }
}

async function resolveSource(opts) {
  if (opts.from) {
    if (!fs.existsSync(path.join(opts.from, 'SKILL.md'))) fail(`No SKILL.md found in --from ${opts.from}`);
    return { dir: opts.from, version: 'local', cleanup: () => {} };
  }
  const bundled = path.join(PKG_ROOT, 'skills', SKILL_NAME);
  if (fs.existsSync(path.join(bundled, 'SKILL.md'))) return { dir: bundled, version: pkg.version, cleanup: () => {} };
  console.log(`${dim('•')} Bundled skill not found; downloading from GitHub…`);
  return fetchSkillFromGitHub();
}

function installedVersion(dest) {
  try {
    const raw = fs.readFileSync(path.join(dest, 'SKILL.md'), 'utf8');
    const front = (raw.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
    const metaBlock = /^metadata:\s*\r?\n((?:[ \t]+.*\r?\n?)+)/m.exec(front);
    if (metaBlock) {
      const inMeta = /^\s+version:\s*["']?([^"'\r\n]+)["']?/m.exec(metaBlock[1]);
      if (inMeta) return inMeta[1].trim();
    }
    const standalone = /^version:\s*["']?([^"'\r\n]+)["']?/m.exec(front);
    return standalone ? standalone[1].trim() : 'installed';
  } catch {
    return null;
  }
}

async function cmdInstall(opts) {
  const ids = resolveHarnesses(opts.harnesses);
  const { scope, targets } = getTargets(opts, ids);
  if (!targets.length) fail('No targets selected.');
  let src;
  try {
    src = await resolveSource(opts);
  } catch (e) {
    fail(`Could not obtain the skill source: ${e.message}`);
  }
  console.log(`${bold('Lodestar UI')} ${dim(`v${pkg.version}`)} → ${scope} install (${targets.length} location${targets.length === 1 ? '' : 's'})`);
  for (const t of targets) {
    const names = t.labels.join(' + ');
    if (opts.dryRun) {
      console.log(`  ${cyan('•')} would install for ${names} → ${prettyPath(t.dest)}`);
      continue;
    }
    try {
      fs.rmSync(t.dest, { recursive: true, force: true });
      fs.mkdirSync(path.dirname(t.dest), { recursive: true });
      fs.cpSync(src.dir, t.dest, { recursive: true });
      console.log(`  ${green('✓')} ${names} → ${prettyPath(t.dest)}`);
    } catch (e) {
      console.error(`  ${red('✗')} ${names} → ${prettyPath(t.dest)}: ${e.message}`);
      process.exitCode = 1;
    }
  }
  src.cleanup();
  if (opts.dryRun) {
    console.log(dim('\nDry run — nothing was written.'));
  } else if (!process.exitCode) {
    console.log(green(`\nDone. Start a new session in your harness and ask a design question, or invoke /${SKILL_NAME}.`));
  }
}

function cmdStatus(opts) {
  const ids = resolveHarnesses(opts.harnesses);
  const scopes = opts.project ? ['project'] : opts.global ? ['global'] : ['global', 'project'];
  console.log(`${bold('Lodestar UI')} ${dim(`v${pkg.version}`)} — installation status`);
  for (const scope of scopes) {
    const base = scope === 'project' ? CWD : HOME;
    console.log(`\n${bold(scope === 'global' ? 'Global (all projects)' : `Project (${prettyPath(CWD)})`)}`);
    const rows = [];
    const seen = new Map();
    for (const id of ids) {
      const h = HARNESSES[id];
      for (const rel of h[scope]) {
        const dest = path.resolve(base, rel, SKILL_NAME);
        const key = IS_WIN ? dest.toLowerCase() : dest;
        if (seen.has(key)) {
          seen.get(key).push(h.label);
        } else {
          const row = { dest, labels: [h.label] };
          seen.set(key, row.labels);
          rows.push(row);
        }
      }
    }
    for (const dir of opts.dirs) {
      const dest = path.resolve(dir, SKILL_NAME);
      rows.push({ dest, labels: ['Custom directory'] });
    }
    for (const row of rows) {
      const v = installedVersion(row.dest);
      const mark = v ? green('✓ installed') : dim('· not installed');
      console.log(`  ${mark}${v && v !== 'installed' ? dim(` (v${v})`) : ''}  ${row.labels.join(' + ')} — ${prettyPath(row.dest)}`);
    }
  }
}

function cmdRemove(opts) {
  const ids = resolveHarnesses(opts.harnesses);
  const { scope, targets } = getTargets(opts, ids);
  console.log(`${bold('Lodestar UI')} — remove from ${scope} locations`);
  for (const t of targets) {
    const names = t.labels.join(' + ');
    if (!fs.existsSync(t.dest)) {
      console.log(`  ${dim('·')} not installed: ${names} — ${prettyPath(t.dest)}`);
      continue;
    }
    if (opts.dryRun) {
      console.log(`  ${cyan('•')} would remove ${names} — ${prettyPath(t.dest)}`);
      continue;
    }
    try {
      fs.rmSync(t.dest, { recursive: true, force: true });
      console.log(`  ${green('✓')} removed ${names} — ${prettyPath(t.dest)}`);
    } catch (e) {
      console.error(`  ${red('✗')} failed ${names} — ${prettyPath(t.dest)}: ${e.message}`);
      process.exitCode = 1;
    }
  }
}

function cmdHarnesses() {
  console.log(bold('Supported harnesses\n'));
  for (const [id, h] of Object.entries(HARNESSES)) {
    console.log(`${bold(id)}  ${dim('— ' + h.label)}`);
    console.log(`  global:  ${h.global.map((p) => `~/${p}/${SKILL_NAME}`).join(', ')}`);
    console.log(`  project: ${h.project.map((p) => `./${p}/${SKILL_NAME}`).join(', ')}`);
  }
  console.log(`\n${dim('Aliases: ' + Object.entries(ALIASES).filter(([k, v]) => k !== v).map(([k, v]) => `${k}→${v}`).join(', '))}`);
  console.log(dim('Other Agent Skills harnesses (Cursor, Gemini CLI, Copilot, Cline, Windsurf, Zed, …): use `npx skills add ItsVilax/lodestar-ui -g -a <agent>`.'));
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.version) {
    console.log(pkg.version);
    return;
  }
  if (opts.help || opts.command === 'help') {
    console.log(HELP);
    return;
  }
  if (opts.command === 'install') return cmdInstall(opts);
  if (opts.command === 'status') return cmdStatus(opts);
  if (opts.command === 'remove') return cmdRemove(opts);
  if (opts.command === 'harnesses') return cmdHarnesses();
  fail(`Unknown command: ${opts.command}`);
}

main().catch((e) => {
  console.error(`${red('✗')} ${e.stack || e.message}`);
  process.exit(1);
});
