import assert from 'node:assert/strict';
import { readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFileSync(path, 'utf8');
const json = path => JSON.parse(read(join(root, path)));
const claude = json('.claude-plugin/plugin.json');
const codex = json('.codex-plugin/plugin.json');
const cursor = json('.cursor-plugin/plugin.json');
const skillRoot = join(root, 'skills');

test('both marketplaces install the same plugin from this checkout', () => {
  const marketplaces = [
    json('.claude-plugin/marketplace.json'),
    json('.agents/plugins/marketplace.json'),
  ];
  for (const catalog of marketplaces) {
    assert.equal(catalog.name, 'kapso-skills');
    assert.equal(catalog.plugins.length, 1);
    const [entry] = catalog.plugins;
    assert.equal(entry.name, 'kapso');
    const source = typeof entry.source === 'string' ? entry.source : entry.source.path;
    assert.equal(realpathSync(resolve(root, source)), realpathSync(root));
  }
});

test('all hosts use one skill tree and one credential-free Project MCP connection', () => {
  for (const manifest of [claude, codex, cursor]) {
    assert.equal(manifest.name, 'kapso');
    assert.equal(manifest.version, claude.version);
    assert.equal(resolve(root, manifest.skills ?? './skills'), skillRoot);
    assert.equal(resolve(root, manifest.mcpServers ?? './.mcp.json'), join(root, '.mcp.json'));
  }
  assert.deepEqual(json('.mcp.json'), {
    mcpServers: { kapso: { type: 'http', url: 'https://api.kapso.ai/mcp' } },
  });
});

test('individual installs preserve skill names and resolve every local link', () => {
  const dirs = readdirSync(skillRoot, { withFileTypes: true }).filter(entry => entry.isDirectory());
  for (const name of ['start-kapso', 'integrate-whatsapp', 'automate-whatsapp',
    'integrate-whatsapp-calling', 'observe-whatsapp']) {
    assert.ok(dirs.some(entry => entry.name === name), name);
  }
  function checkLinks(file, boundary) {
    for (const [, target] of read(file).matchAll(/\]\(([^)#\s]+)/g)) {
      if (target.startsWith('https://')) continue;
      const path = realpathSync(resolve(dirname(file), target));
      assert.ok(path.startsWith(realpathSync(boundary) + sep), target);
    }
  }
  checkLinks(join(root, 'README.md'), root);
  for (const { name } of dirs) {
    const dir = join(skillRoot, name);
    const path = join(dir, 'SKILL.md');
    const frontmatter = read(path).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)?.[1];
    assert.equal(frontmatter?.match(/^name: (.+)$/m)?.[1], name);
    assert.match(frontmatter, /^description: \S.+/m);
    checkLinks(path, dir);
  }
});
