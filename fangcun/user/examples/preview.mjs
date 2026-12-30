#!/usr/bin/env node
// 给本地评审用的离线样例。只从仓库已知目录取材，不接受世界、快照或人物路径。
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { samples } from './samples.mjs';

const out = process.argv[2];
if (!/\.html$/i.test(out || '')) throw new Error('用法：node examples/preview.mjs <输出文件.html>');
const from = f => new URL(f, import.meta.url);
const read = f => readFileSync(from(f), 'utf8');
execFileSync(process.execPath, [fileURLToPath(from('../build.mjs'))], { stdio: 'inherit' });
const code = read('../dist/fangcun.js').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const data = JSON.stringify(samples).replace(/</g, '\\u003c');
writeFileSync(out, `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>方寸 · 八个小世界</title>
<style>html,body{margin:0;height:100%;background:#efe9e1}body{display:grid;place-items:center;overflow:hidden}</style>
</head><body>
<script id="fangcun-data" type="application/json"></script>
<script>
{
  const all = ${data};
  const id = new URLSearchParams(location.search).get('world');
  const el = document.getElementById('fangcun-data');
  el.dataset.example = Object.hasOwn(all, id) ? id : 'cafe';
  el.textContent = JSON.stringify(all[el.dataset.example]);
}
</script>
<script type="module">${code}</script>
</body></html>
`);
console.log('八个虚构世界已打包到 ' + out);
