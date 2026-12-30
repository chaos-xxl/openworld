// 离线预览和公开站点共用这八组虚构记录。不要在这里读取本机事情库或接受外部路径。
import { readFileSync } from 'node:fs';
import { drawingWorld, storiesFor } from '../core/stories.js';
import { landmarkNames } from '../core/world.js';
import { checkItemSource } from '../core/check.js';


const from = f => new URL(f, import.meta.url);
const read = f => readFileSync(from(f), 'utf8');
export const samples = {};
const trails = JSON.parse(read('trails.json'));
const guides = JSON.parse(read('keepsakes.json'));
for (const example of ['cafe', 'diver', 'ranger', 'illustrator', 'gardener', 'newmom', 'skier', 'runner']) {
  const raw = JSON.parse(read(example + '/world.json'));
  if (raw.source?.fictional !== true) throw new Error('样例没有虚构标记：' + example);
  const world = drawingWorld(raw), items = {};
  for (const name of landmarkNames(world)) {
    if (!/^[a-z0-9_]+$/.test(name)) throw new Error('请检查地标名');
    const src = read(example + '/user/items/' + name + '.js');
    if (checkItemSource(src).length) throw new Error('请检查地标：' + name);
    items[name] = src;
  }
  const past = [];
  const stories = storiesFor(raw, JSON.parse(read(example + '/matters.json')), {
    details: true, trail: trails[example], guide: guides[example], past,
  });
  samples[example] = { world, example, items, stories, past };
}
