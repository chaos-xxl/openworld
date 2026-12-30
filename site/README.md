# OpenWorld gallery · 在线演示

[Visit](https://chaos-xxl.github.io/openworld/?world=diver&lang=en#people) · [中文](https://chaos-xxl.github.io/openworld/?world=diver&lang=zh#people) · [GitHub](https://github.com/chaos-xxl/openworld)

~~~sh
npm ci --prefix fangcun/viewer
npm run build:site
python3 -m http.server 4178 --bind 127.0.0.1 --directory dist/site
~~~

From the repository root, build with Node.js 22.12+ or 24. [Preview the fictional gallery](http://127.0.0.1:4178/?world=diver&lang=en#people). The [build](../scripts/build-site.mjs) copies only the public assets on its list and generates the eight scenes from [fictional records](../fangcun/user/examples/README.md).

## Release separately from npm

1. Start from a clean checkout of the desired revision. Run `npm test` and `npm run build:site`. Review `dist/site`, including `.nojekyll`, `NOTICE.txt` and `LICENSE.txt`. Never publish the viewer’s output or the whole working tree.
2. In a separate clean checkout of the existing `gh-pages` branch, replace only the reviewed public site files with the contents of `dist/site`. Review the staged diff including removed files, commit and fast-forward the branch. GitHub Pages serves its root. The test workflow never publishes.
3. Check the two languages, `#people`, `#make`, `#join`, direct world links, weather and art style. Check the GitHub link in the gallery and every standalone viewer. To undo a bad release, revert that site commit, inspect and fast-forward again.

站点只发布 `dist/site` 里面的公开文件。请勿复制预览器输出、个人页或本机配套记录。旧书签的兼容入口由原站保留。新链接统一使用 `/openworld/`。
