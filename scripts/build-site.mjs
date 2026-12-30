// 只从已知的公开资源和虚构样例组装站点。不要复制查看器的 dist 或用户目录。
import assert from 'node:assert/strict';
import { copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { samples } from '../fangcun/user/examples/samples.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'dist/site');
const names = Object.keys(samples);
assert.equal(names.length, 8);
const assets = [
  '.nojekyll', 'index.html', 'site.css', 'site.js', 'ambient.js', 'og.jpg', 'media/github.svg',
  'worlds/first.html', 'worlds/viewer.css', 'worlds/viewer.js', 'worlds/en.json',
  ...names.flatMap(name => [
    `media/${name}.mp4`, `media/${name}.jpg`, `media/${name}-thumb.jpg`, `media/portrait-${name}.webp`,
    `worlds/${name}.html`,
  ]),
];
const copies = new Map(assets.map(name => [name, 'site/' + name]));
copies.set('worlds/openworld.js', 'fangcun/user/dist/fangcun.js');
copies.set('NOTICE.txt', 'NOTICE');
copies.set('LICENSE.txt', 'LICENSE');

// 反复构建也要防止把输出目录中混入的额外文件带上站点。
const outputs = new Set([...copies.keys(), 'worlds/examples.json']);
const folders = new Set(['media', 'worlds']);
if (existsSync(out)) {
  assert(lstatSync(out).isDirectory(), 'Expected dist/site to be a directory');
  for (const name of readdirSync(out, { recursive: true })) {
    const key = name.replaceAll('\\', '/');
    const stat = lstatSync(join(out, name));
    assert(stat.isDirectory() ? folders.has(key) : stat.isFile() && outputs.has(key), 'Unexpected site entry: ' + key);
  }
}
for (const [key, src] of copies) {
  const source = join(root, src);
  assert(lstatSync(source).isFile(), 'Missing regular file: ' + src);
  mkdirSync(dirname(join(out, key)), { recursive: true });
  copyFileSync(source, join(out, key));
}
writeFileSync(join(out, 'worlds/examples.json'), JSON.stringify(samples, null, 2) + '\n');
console.log(`dist/site · ${names.length} fictional worlds · ${outputs.size} files`);
