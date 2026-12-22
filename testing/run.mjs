#!/usr/bin/env node
// Builds the same four-page site twice, once with plain Claude Code and once with the
// marathon-design skill, then hosts both locally. Run with --help for options.

import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createWriteStream, existsSync } from 'node:fs';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.dirname(HERE);
const OUTPUT = path.join(HERE, 'output');
const SKILL_DIR = path.join(REPO, 'skills', 'marathon-design');
const CLAUDE = process.env.CLAUDE_BIN || 'claude';
const PAGES = ['index.html', 'dashboard.html', 'blog.html', 'settings.html'];
const VARIANTS = [
  { id: 'baseline', label: 'Normal Claude Code' },
  { id: 'marathon', label: 'With marathon-design skill', skill: true },
];

const HELP = `Usage: node testing/run.mjs [options]

  --model <name>     Model for both builds (default: opus)
  --colors <text>    Colors to ask for, given to both builds
  --timeout <min>    Stop a build after this many minutes (default: 60)
  --serve            Skip building; host the most recent run again
  --run <id>         With --serve, host this run from testing/output/
  --port <number>    First of three ports to use (default: 4100)
  --no-open          Don't open the browser
  --help             Show this help

Set CLAUDE_BIN if the claude command isn't on your PATH.`;

const children = new Set();

function fail(message) {
  console.error(message);
  process.exit(1);
}

// ---------- Building ----------

async function build(variant, { runDir, brief, model, timeoutMs }) {
  // Build outside the repo, under a neutral name, so the baseline can't see the skill,
  // the README or even the repo's name.
  const work = await mkdtemp(path.join(tmpdir(), 'site-'));
  const prompt = variant.skill
    ? `Use the marathon-design skill for the visual design of this website.\n\n${brief}`
    : brief;

  const args = [
    '-p', '--verbose', '--output-format', 'stream-json',
    '--model', model,
    // Ignore the user's own settings, plugins and MCP servers: the skill should be
    // the only difference between the two builds.
    '--restricted', '--strict-mcp-config', '--no-session-persistence',
    '--tools', 'Read,Write,Edit,Glob,Grep,Skill',
    '--permission-mode', 'acceptEdits', '--permission-prompts', 'none',
  ];
  if (variant.skill) args.push('--plugin-dir', REPO, '--add-dir', SKILL_DIR);

  // Drop variables that tie a nested claude to a parent Claude Code session.
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) =>
    !/^(CLAUDECODE|CLAUDE_PID|CLAUDE_EFFORT|CLAUDE_AGENT_SDK_VERSION)$/.test(key) &&
    !/^CLAUDE_CODE_(SESSION|CHILD|MESSAGING|ENTRYPOINT|EXECPATH|HOST|STARTER|ENABLE_SDK)/.test(key)));

  const say = text => console.log(`[${variant.id}] ${text}`);
  const log = createWriteStream(path.join(runDir, `${variant.id}.log.jsonl`));
  const started = Date.now();
  let result = null, skillUsed = false, stderr = '', timedOut = false, availableSkills = [];

  const code = await new Promise((resolve, reject) => {
    const child = spawn(CLAUDE, args, { cwd: work, env, stdio: ['pipe', 'pipe', 'pipe'] });
    children.add(child);
    const timer = setTimeout(() => { timedOut = true; child.kill(); }, timeoutMs);
    const done = () => { clearTimeout(timer); children.delete(child); };
    child.on('error', error => { done(); reject(error); });
    child.on('close', exit => { done(); resolve(exit); });
    child.stderr.on('data', data => { stderr += data; });
    child.stdin.on('error', () => {}); // the process exiting early is reported by 'close'
    child.stdin.end(prompt);

    createInterface({ input: child.stdout }).on('line', line => {
      log.write(line + '\n');
      let event;
      try { event = JSON.parse(line); } catch { return; }
      if (event.type === 'system' && event.subtype === 'init') availableSkills = event.skills ?? [];
      if (event.type === 'result') result = event;
      if (event.type !== 'assistant') return;
      for (const item of event.message?.content ?? []) {
        if (item.type !== 'tool_use') continue;
        if (item.name === 'Skill') {
          say(`using skill ${item.input.skill}`);
          if (item.input.skill?.includes('marathon-design')) skillUsed = true;
        } else if (item.name === 'Write') {
          say(`writing ${path.basename(item.input.file_path ?? '')}`);
        }
      }
    });
  });
  log.end();

  const siteDir = path.join(runDir, variant.id);
  await cp(work, siteDir, { recursive: true });
  await rm(work, { recursive: true, force: true }).catch(() => {});

  const missing = PAGES.filter(page => !existsSync(path.join(siteDir, page)));
  const problems = [];
  if (timedOut) problems.push('timed out');
  else if (code !== 0 || !result || result.is_error) {
    problems.push(`claude failed: ${result?.result || stderr.trim() || `exit code ${code}`}`);
  }
  if (missing.length) problems.push(`missing pages: ${missing.join(', ')}`);
  if (variant.skill && !skillUsed) problems.push('the skill was never loaded, so this is not a valid test of it');
  if (!variant.skill && availableSkills.some(name => name.includes('marathon-design'))) {
    problems.push('the skill was available to the baseline, so the comparison is not clean');
  }

  const summary = {
    seconds: Math.round((Date.now() - started) / 1000),
    costUsd: result?.total_cost_usd ?? null,
    skillUsed, missing, problems,
  };
  say(problems.length ? `finished with problems: ${problems.join('; ')}` : `done in ${summary.seconds}s`);
  return summary;
}

async function buildAll(options) {
  const runId = new Date().toISOString().slice(0, 19).replace('T', '_').replaceAll(':', '-');
  const runDir = path.join(OUTPUT, runId);
  await mkdir(runDir, { recursive: true });
  let brief = await readFile(path.join(HERE, 'brief.md'), 'utf8');
  if (options.colors) brief += `\nUse these colors: ${options.colors}\n`;

  console.log(`Building both sites with ${options.model}. This can take a while.\n`);
  const results = await Promise.all(VARIANTS.map(variant =>
    build(variant, { ...options, runDir, brief })));

  const summary = {
    model: options.model,
    colors: options.colors ?? null,
    results: Object.fromEntries(VARIANTS.map((variant, i) => [variant.id, results[i]])),
  };
  await writeFile(path.join(runDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  if (results.every(r => r.missing.length === PAGES.length)) {
    fail(`\nNeither site was built. Logs are in ${runDir}`);
  }
  if (results.some(r => r.problems.length)) process.exitCode = 1;
  return runDir;
}

async function findRun(id) {
  if (id) {
    const known = existsSync(OUTPUT) ? await readdir(OUTPUT) : [];
    if (!known.includes(id)) fail(`No run called "${id}" in ${OUTPUT}`);
    return path.join(OUTPUT, id);
  }
  const runs = existsSync(OUTPUT) ? (await readdir(OUTPUT)).sort().reverse() : [];
  const latest = runs.find(run => existsSync(path.join(OUTPUT, run, 'summary.json')));
  if (!latest) fail('No finished runs yet. Run without --serve first.');
  return path.join(OUTPUT, latest);
}

// ---------- Hosting ----------

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

function staticHandler(root) {
  return async (req, res) => {
    try {
      const { pathname } = new URL(req.url, 'http://localhost');
      let file = path.join(root, decodeURIComponent(pathname));
      if (file !== root && !file.startsWith(root + path.sep)) throw new Error('outside root');
      if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
      const body = await readFile(file);
      res.writeHead(200, {
        'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found. If this is one of the four pages, the build did not create it.');
    }
  };
}

// Listens on this computer only, moving to the next port if one is taken.
function listen(handler, port) {
  return new Promise((resolve, reject) => {
    const server = createServer(handler);
    server.once('error', error => {
      if (error.code === 'EADDRINUSE' && port < 65535) resolve(listen(handler, port + 1));
      else reject(error);
    });
    server.listen(port, '127.0.0.1', () => resolve(server.address().port));
  });
}

function openBrowser(url) {
  const [command, args] = process.platform === 'win32' ? ['explorer.exe', [url]]
    : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]];
  spawn(command, args, { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
}

async function serve(runDir, { port, open }) {
  const sites = [];
  let next = port + 1;
  for (const { id, label } of VARIANTS) {
    const used = await listen(staticHandler(path.join(runDir, id)), next);
    sites.push({ id, label, url: `http://localhost:${used}/` });
    next = used + 1;
  }
  const template = await readFile(path.join(HERE, 'compare.html'), 'utf8');
  const html = template.replace('/*CONFIG*/null', () => JSON.stringify({ sites, pages: PAGES }));
  const comparePort = await listen((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  }, port);

  const compareUrl = `http://localhost:${comparePort}/`;
  console.log(`\nHosting ${path.relative(process.cwd(), runDir) || runDir}\n`);
  console.log(`  ${'Side by side'.padEnd(28)}${compareUrl}`);
  for (const site of sites) console.log(`  ${site.label.padEnd(28)}${site.url}`);
  console.log('\nPress Ctrl+C to stop.');
  if (open) openBrowser(compareUrl);
}

// ---------- Main ----------

let args;
try {
  args = parseArgs({
    allowNegative: true,
    options: {
      model: { type: 'string', default: 'opus' },
      colors: { type: 'string' },
      timeout: { type: 'string', default: '60' },
      serve: { type: 'boolean', default: false },
      run: { type: 'string' },
      port: { type: 'string', default: '4100' },
      open: { type: 'boolean', default: true },
      help: { type: 'boolean', default: false },
    },
  }).values;
} catch (error) {
  fail(`${error.message}\n\n${HELP}`);
}
if (args.help) {
  console.log(HELP);
  process.exit(0);
}
const port = Number(args.port);
const minutes = Number(args.timeout);
if (!Number.isInteger(port) || port < 1 || port > 65533) fail('--port must be a number from 1 to 65533.');
if (!(minutes > 0)) fail('--timeout must be a number of minutes above 0.');
if (args.run && !args.serve) fail('--run only works together with --serve.');

process.on('SIGINT', () => {
  for (const child of children) child.kill();
  process.exit(130);
});

try {
  const runDir = args.serve
    ? await findRun(args.run)
    : await buildAll({ model: args.model, colors: args.colors, timeoutMs: minutes * 60_000 });
  await serve(runDir, { port, open: args.open });
} catch (error) {
  for (const child of children) child.kill();
  if (error.code === 'ENOENT' && error.syscall?.startsWith('spawn')) {
    fail(`Couldn't find the "${CLAUDE}" command. Install Claude Code, or set CLAUDE_BIN to its full path.`);
  }
  throw error;
}
