# Help build OpenWorld · 一起来造岛

**What would make one island feel more like yours?** A sketch, an observation on a phone or a small animation are welcome. Use fictional records and remove identifying details from screenshots. [File an issue](https://github.com/chaos-xxl/openworld/issues) or [send mobile feedback](https://github.com/chaos-xxl/openworld/issues/new?template=mobile.md).

分享草图、手机体验或动画想法都可以。请用虚构样例，不要在反馈里上传自己的快照、记录、密钥或含个人信息的图片。涉及记忆服务和协议本身的改动，请到 [Protocol Chaos](https://github.com/chaos-xxl/protocol-chaos/blob/main/CONTRIBUTING.md)。安全问题请[私下报告](SECURITY.md)。

## Run locally

Use Node.js 22.12+ or 24 for development. Install only the viewer dependencies. The root is a private task runner. The published CLI is built in `fangcun/user`.

~~~sh
npm ci --prefix fangcun/viewer
npm test
npm run build:site
node fangcun/user/serve.mjs
~~~

Visit [the fictional bay](http://127.0.0.1:5176/b/?world=diver&lang=en) or [the café](http://127.0.0.1:5176/b/?world=cafe&lang=zh). Use an explicit `world` in local URLs. [Source map](fangcun/README.md) · [Composition](fangcun/user/COMPOSE.md) · [Desktop and mobile](fangcun/desktop/README.md) · [Public site](site/README.md).

- Keep changes focused. Include the world, angle, time and a before/after image for visual changes. Check all eight worlds from four sides. Aim for 60 fps, deterministic motion and low overhead.
- Use procedural shapes and materials. For the scene, avoid new downloads, models and texture files. Document third-party code, modifications and licenses in [NOTICE](NOTICE) and the [distributed notice](fangcun/user/NOTICE).
- Keep the public gallery restricted to the fictional samples. Verify that scenery and private files stay separate. Keep the Skill’s copy of `JUDGE.md` in sync with the CLI.
- To check the actual package, run `npm run pack:cli`. Inspect the tarball and install it in an empty workspace before proposing a release. No publish is part of these checks.

Contributions are made under [Apache 2.0](LICENSE). Please follow our [code of conduct](CODE_OF_CONDUCT.md).
