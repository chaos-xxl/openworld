import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { samples } from '../fangcun/user/examples/samples.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => readFileSync(join(root, name), 'utf8');
const repo = 'https://github.com/chaos-xxl/openworld';

test('旧包名、命令和配套说明指向独立的方寸仓库', () => {
  const pkg = JSON.parse(read('fangcun/user/package.json'));
  assert.equal(pkg.name, 'protocol-chaos-fangcun');
  assert.equal(pkg.bin.fangcun, 'fangcun.mjs');
  assert.equal(pkg.repository.url, 'git+' + repo + '.git');
  assert.equal(pkg.repository.directory, 'fangcun/user');
  assert.equal(pkg.homepage, 'https://chaos-xxl.github.io/openworld/');
  assert.equal(read('fangcun/user/JUDGE.md'), read('integrations/skills/openworld/references/JUDGE.md'));
});

test('公开演示只取八组虚构样例，入口、旧书签和每个独立世界都能找到方寸', () => {
  const names = Object.keys(samples);
  assert.equal(names.length, 8);
  for (const path of ['index.html', 'worlds/first.html', ...names.map(name => `worlds/${name}.html`)]) {
    assert(read('site/' + path).includes(`id="project"`), path);
    assert.match(read('site/' + path), /<a id="project"[^>]*href="https:\/\/github\.com\/chaos-xxl\/openworld"/);
  }
  const index = read('site/index.html');
  for (const name of names) {
    assert.equal(samples[name].example, name);
    assert(read(`site/worlds/${name}.html`).includes(`data-world="${name}"`));
    assert(index.includes(`data-world="${name}"`));
    assert(index.includes(`media/portrait-${name}.webp`));
  }
  assert(index.replaceAll('<wbr>', '').includes(repo + '/blob/main/integrations/skills/openworld/SKILL.md'));
  assert(read('site/site.js').includes('https://api.github.com/repos/chaos-xxl/openworld'));
});

test('只给一条记录时，私人页带选中的图注，风景页没有标题、原编号或图注', t => {
  const box = mkdtempSync(join(tmpdir(), 'openworld-note-'));
  t.after(() => rmSync(box, { recursive: true, force: true }));
  const fixture = join(root, 'examples/photo.json');
  const { notes: [note] } = JSON.parse(read('examples/photo.json'));
  execFileSync(process.execPath, [
    join(root, 'fangcun/user/fangcun.mjs'), '--input', fixture, '--private', '--captions', '--out', join(box, 'photo.html'),
  ], { env: { ...process.env, HOME: box, FANGCUN_DATA: box } });
  const story = readFileSync(join(box, 'photo.private.html'), 'utf8');
  const view = readFileSync(join(box, 'photo.html'), 'utf8');
  assert(story.includes(note.title) && story.includes(note.caption));
  for (const value of [note.id, note.title, note.caption]) assert(!view.includes(value));
});
