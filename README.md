<h1 align="center">OpenWorld · 方寸</h1>

<p align="center"><strong>Turn the things you’ve told your AI assistant into a tiny 3D world you can explore.</strong></p>
<p align="center">What would your life look like as an island?<br>Follow a light in a window or click a camera on the pier to rediscover the stories you chose to put there.</p>

<p align="center"><strong><a href="https://chaos-xxl.github.io/openworld/?world=diver&amp;lang=en#people">Visit eight islands</a></strong> · <a href="#your-own-world">Build yours</a> · <a href="#build-it-with-us">Join in</a> · <a href="docs/README.zh-CN.md">中文</a></p>

<p align="center">
  <a href="https://chaos-xxl.github.io/openworld/?world=diver&amp;lang=en#people">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="docs/media/openworld/overview.avif">
      <img src="docs/media/openworld/overview.jpg" width="100%" alt="An island, a forest and a snow-covered mountain shaped by three sets of memories. Visit the gallery.">
    </picture>
  </a>
</p>

<a name="eight-people-eight-worlds"></a>

**Choose a place to start.** [Watch the rain over the bay](https://chaos-xxl.github.io/openworld/worlds/diver.html?world=diver&lang=en&weather=rain&from=people), [visit a café on the waterfront](https://chaos-xxl.github.io/openworld/worlds/cafe.html?world=cafe&lang=en&from=people) or [walk into a forest in ink](https://chaos-xxl.github.io/openworld/worlds/ranger.html?world=ranger&lang=en&style=paper&from=people). Turn the scene, zoom in and click a little red dot to see why something is there.

All eight people and their records are fictional. **Explore in the browser without installing anything, signing in or connecting your memories.**

## Your own world

### Start with a single note

You need [Node.js 20+](https://nodejs.org/). No modeling software, API key or memory service required. Save this as `notes.json` in a new folder. The example is a family photo that moved to Sunday.

~~~json
{"notes":[{"id":"photo-1","title":"A family photo at the beach","item":"camera","caption":"Sunday at the beach. Bring Dad’s old camera."}]}
~~~

~~~sh
npx protocol-chaos-fangcun@latest --input notes.json --private --captions --out photo.html
~~~

Open **`photo.private.html`** in your browser and click the camera. Add `?lang=en` for English controls. Keep the text in any language. To start in the woods, try `--theme forest` with another output name.

| File | What it holds |
| --- | --- |
| `photo.private.html` | A scene with the title and selected caption in plain text. Keep it private. |
| `photo.html` | The same scenery without the note. Check for identifying details before sharing. |

Prefer separate records? Use `--explore` in place of `--private`. The companion `.local.json` contains plain text. You can [try the same example in Chinese](examples/photo.json).

### Build from conversations

[Protocol Chaos](https://github.com/chaos-xxl/protocol-chaos) lets an assistant keep track of ongoing plans across chats. With your permission, an assistant can group the records you choose. The largest group shapes the landscape, and others add buildings and objects. OpenWorld reads the selected snapshot and renders the world locally. [See how the records shape a scene](docs/openworld-guide.md).

<details>
<summary><strong>Copy a request for your assistant</strong> · macOS or Linux, Node.js 20+</summary>

~~~text
Read https://github.com/chaos-xxl/openworld/blob/main/integrations/skills/openworld/SKILL.md
Check whether Protocol Chaos is connected. Show me a dry run and wait for my approval before setup or import.
Run npx protocol-chaos-fangcun@latest guide and follow the guide for this version.
Use only the records I select. Ask before including updates or captions in plain text.
Show me which file opens my world and which files I should keep private.
~~~

</details>

Your assistant may send the text it reads to its model provider. Connecting a memory service can enable future recording and background organization. [Review setup, permissions and how to disconnect](https://github.com/chaos-xxl/protocol-chaos/blob/main/server/README.md#installer).

## Explore your world

- **Follow a story.** Find a familiar object, read the note beside it and follow links to earlier memories when available.
- **Change the atmosphere.** Bring in rain, send a gust through the trees or switch between ink and clay. Hide the markers for a quiet view.
- **Keep it nearby.** [Desktop and mobile builds](fangcun/desktop/README.md) can take a scenery file. [More controls and privacy options](fangcun/user/README.md).

<details>
<summary>See the weather change and the world fold into a desktop window</summary>

<p align="center">
  <a href="https://chaos-xxl.github.io/openworld/worlds/diver.html?world=diver&amp;lang=en&amp;weather=rain">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="docs/media/openworld/weather.avif">
      <img src="docs/media/openworld/weather.jpg" width="100%" alt="Rain over a clay island and a change to pen and ink.">
    </picture>
  </a>
</p>
<p align="center">
  <a href="fangcun/desktop/README.md">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="docs/media/openworld/desktop-en.avif">
      <img src="docs/media/openworld/desktop-en.jpg" width="100%" alt="The world folds into a desktop corner.">
    </picture>
  </a>
</p>

</details>

## Build it with us

What would you put on your island? [Share a sketch, a suggestion or a mobile test](https://github.com/chaos-xxl/openworld/issues). If you’d like to follow the project, **[star OpenWorld](https://github.com/chaos-xxl/openworld)**.

~~~sh
git clone https://github.com/chaos-xxl/openworld.git
cd openworld
npm ci --prefix fangcun/viewer
npm test
node fangcun/user/serve.mjs
~~~

Open [a fictional island on localhost](http://127.0.0.1:5176/b/?world=diver&lang=en). For source work use Node.js 22.12+ or 24. [Code map](fangcun/README.md) · [Build the gallery](site/README.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

**Already using OpenWorld?** Keep the `protocol-chaos-fangcun` package, your files and your existing memory repository. [What moved](docs/migration.md) · [npm](https://www.npmjs.com/package/protocol-chaos-fangcun) · [Assistant Skill](integrations/skills/openworld/SKILL.md)

## Credits

OpenWorld was created by [Xue Xinglong](https://github.com/chaos-xxl) and grew out of [Protocol Chaos](https://github.com/chaos-xxl/protocol-chaos). [Apache 2.0](LICENSE). The scene runs on [three.js](https://threejs.org/). The ink outlines, hatching, water strokes and paper texture adapt [Little City’s renderer](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render) by [Derek Yao](https://github.com/yaoderek) and contributors. The pixel style draws on [Pixel Plays](https://github.com/amirmushichge/pixel-plays) by Amir Mushich. [Credits, modifications and MIT terms](NOTICE).
