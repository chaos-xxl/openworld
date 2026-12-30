<h1 align="center">方寸 · OpenWorld</h1>

<p align="center"><strong>把你和 AI 助手聊过的事，变成一座可以亲自走近的 3D 小岛。</strong></p>
<p align="center">如果把你的生活画成一座岛，它会是什么样？<br>顺着窗口的灯光找过去，点开码头边的相机，看看当初为什么想去那片海。</p>

<p align="center"><strong><a href="https://chaos-xxl.github.io/openworld/?world=diver&amp;lang=zh#people">在线参观八座岛</a></strong> · <a href="#你自己的世界">生成自己的岛</a> · <a href="#一起来造岛吧">一起来造岛吧</a> · <a href="../README.md">English</a></p>

<p align="center">
  <a href="https://chaos-xxl.github.io/openworld/?world=diver&amp;lang=zh#people">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="media/openworld/overview.avif">
      <img src="media/openworld/overview.jpg" width="100%" alt="三组不同的生活记录，长成了森林、海岛和雪山。点击进入八位岛主的世界。">
    </picture>
  </a>
</p>

<a name="八个人八个世界"></a>

## 一起来参观几位使用者的岛屿

有的人是[下着雨的海湾](https://chaos-xxl.github.io/openworld/worlds/diver.html?world=diver&lang=zh&weather=rain&from=people)，有的人是[临海的咖啡馆](https://chaos-xxl.github.io/openworld/worlds/cafe.html?world=cafe&lang=zh&from=people)，有的人是[藏着一间书房的森林](https://chaos-xxl.github.io/openworld/worlds/ranger.html?world=ranger&lang=zh&style=paper&from=people)。转一转，拉近看看，点一个小红点，就知道这件东西为什么出现在这里。

八位岛主和他们的故事都是虚构的。**点开就能逛，不用安装、登录或交出个人记录。**

<a name="如何生成自己的世界"></a>

## 你自己的世界

### 先带一件事上岛

有 [Node.js 20 或更新版本](https://nodejs.org/) 就能做。不用学建模，也不用先装记忆服务或准备模型密钥。

比如，原本约好周六带爸妈去海边拍照，赶上下雨，改到了周日。你最怕临出门忘了爸爸那台老相机。在新文件夹里把下面这段存成 `notes.json`，就能让这件事出现在岛上。

~~~json
{"notes":[{"id":"photo-1","title":"给爸妈拍一张海边合影","item":"camera","caption":"周日去海边，带上爸爸的老相机。"}]}
~~~

~~~sh
npx protocol-chaos-fangcun@latest --input notes.json --private --captions --out photo.html
~~~

打开 **`photo.private.html`**，找到那台相机，点开就能读到这句话。想住在林子里，可以加 `--theme forest`，再换个输出文件名。[下载示例清单](../examples/photo.json)

| 生成的文件 | 打开能看到什么 |
| --- | --- |
| `photo.private.html` | 有标题和选中的图注，内容是明文，请自己保管。 |
| `photo.html` | 同一座岛，只带风景。分享前检查物件和地标是否会暴露隐私。 |

如果想分开保存，把 `--private` 换成 `--explore`。文字放在同名的 `.local.json` 里，也是明文。

### 想看看许多件事放在一起是什么样子

[Protocol Chaos 混沌协议](https://github.com/chaos-xxl/protocol-chaos/blob/main/docs/README.zh-CN.md)让助手跨对话记住同一件事。你挑出愿意带上岛的记录，助手把相关的事情归到一起。内容最多的一组决定地形，另外几组给这里添上建筑和物件。方寸只读这份选好的快照，在本机画出场景。[看三组记录怎样长成不同的世界](openworld-guide.zh-CN.md)

<details>
<summary><strong>把这段话发给能在电脑上运行命令的助手</strong> · macOS 或 Linux，Node.js 20+</summary>

~~~text
先读 https://github.com/chaos-xxl/openworld/blob/main/integrations/skills/openworld/SKILL.md
帮我看看有没有接入 Protocol Chaos。需要安装或导入时，先预演，等我同意。
运行 npx protocol-chaos-fangcun@latest guide，按这一版的说明生成世界。
只用我选定的记录。要在本机明文保存近况或图注，先问我。
交付时告诉我应该打开哪一份，哪些文件要自己保管。
~~~

</details>

接入后，助手可能在以后的对话中继续记录，也可能在后台整理。助手读到的文字可能会交给模型服务商处理。[了解接入、授权与怎样断开](https://github.com/chaos-xxl/protocol-chaos/blob/main/docs/README.zh-CN.md#接入助手)

## 浏览和回看

- **沿着一件事往回走。** 从熟悉的物件读起，有关联的往事时，还可以走到地下，找回差点忘掉的细节。
- **给小岛换一场天气。** 下一阵雨，吹一阵风，在黏土和手绘之间切换。想安静看风景，点「沉浸」收起圆点和图注。
- **把它留在身边。** 风景还能带到[桌角和手机](../fangcun/desktop/README.md)。[更多操作与隐私说明](../fangcun/user/README.md)

<details>
<summary>看一场雨，看看小岛怎么收进桌角</summary>

<p align="center">
  <a href="https://chaos-xxl.github.io/openworld/worlds/diver.html?world=diver&amp;lang=zh&amp;weather=rain">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="media/openworld/weather.avif">
      <img src="media/openworld/weather.jpg" width="100%" alt="海面开始下雨，小岛从黏土切换到手绘。">
    </picture>
  </a>
</p>
<p align="center">
  <a href="../fangcun/desktop/README.md">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="media/openworld/desktop-zh.avif">
      <img src="media/openworld/desktop-zh.jpg" width="100%" alt="小岛在完整视图和桌角小窗之间切换。">
    </picture>
  </a>
</p>

</details>

## 一起来造岛吧

你的岛上还缺什么？[来讲讲想法，画张草图，或者告诉我们哪一步在手机上不好用](https://github.com/chaos-xxl/openworld/issues)。想看它慢慢长成什么样，欢迎给[方寸点个 Star](https://github.com/chaos-xxl/openworld)。

~~~sh
git clone https://github.com/chaos-xxl/openworld.git
cd openworld
npm ci --prefix fangcun/viewer
npm test
node fangcun/user/serve.mjs
~~~

源码开发推荐 Node.js 22.12 以上或 24。启动后打开[本地虚构海岛](http://127.0.0.1:5176/b/?world=diver&lang=zh)。[代码地图](../fangcun/README.md) · [构建宣传页](../site/README.md) · [参与开发](../CONTRIBUTING.md) · [反馈安全问题](../SECURITY.md)

**已经在用方寸？** 继续用 `protocol-chaos-fangcun` 和原来的文件，无需搬迁事情库。[拆仓前后对照](migration.md) · [npm](https://www.npmjs.com/package/protocol-chaos-fangcun) · [助手 Skill](../integrations/skills/openworld/SKILL.md)

## 致谢

[Xue Xinglong](https://github.com/chaos-xxl) 创建了方寸，最初和 [Protocol Chaos](https://github.com/chaos-xxl/protocol-chaos) 在同一仓库开发。项目采用 [Apache 2.0](../LICENSE)，用 [three.js](https://threejs.org/) 渲染。手绘风的描边、排线、水面笔触和纸纹改编自 [Derek Yao](https://github.com/yaoderek) 和贡献者的 [Little City 渲染代码](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render)。像素风借鉴了 Amir Mushich 的 [Pixel Plays](https://github.com/amirmushichge/pixel-plays)。[完整署名、改动与 MIT 许可](../NOTICE)
