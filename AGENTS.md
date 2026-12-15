# Repository Guidelines

## 项目结构与语言 / Structure and Language

本站为**公共基础知识**系统学习笔记与原创自测站点。站点正文、导航、搜索、错误页和无障碍文本使用简体中文。维护指南保留中英双语。

Keep the public site in Simplified Chinese and this guide bilingual. Edit the homepage in `docs/index.md`, navigation and search in `docs/.vitepress/config.mts`, and both color schemes in `docs/.vitepress/theme/style.css`.

- 导览与复盘 / Study map and plan — `index.md`, `study.md`, `plan.md`
- 政治与公文 / Politics and official writing — `politics.md`, `writing.md`
- 历史与人文 / History and humanities — `history.md`, `humanities.md`
- 经济与管理 / Economy and management — `economy.md`, `management.md`
- 地理与科技 / Geography and technology — `geography.md`, `technology.md`
- 法律专题 / Law — `constitution.md`, `criminal.md`, `civil.md`, `admin-law.md`, `labor.md`
- 时政热点 / Current affairs — `national.md`, `guangdong.md`, `guangzhou.md`
- 基层治理与实务 / Grassroots governance and emergency practice — `governance.md`, `emergency-office.md`
- 原创自测 / Practice and quizzes — `practice.md`, `quiz.md`

## 内容核验 / Editorial Checks

优先使用现行法律法规与官方公开资料，保留适用日期和限定条件。标明原创练习，禁止臆测考题或官方评分规则，不提交个人敏感信息。

Check primary legal sources and effective dates. Label original practice questions clearly and never commit personal documents.

## 开发与部署 / Development and Deployment

在仓库根目录使用可用的 Node.js 和 Bun。Run these commands from the repository root with Node.js and Bun on PATH.

- `bun install --frozen-lockfile` 安装锁定依赖 / Install pinned dependencies.
- `bun run docs:dev` 本地开发 / Start live editing.
- `bun run docs:build` 生产构建 / Build the static site.
- `bun run docs:preview` 预览最近构建 / Serve the latest build.

部署时以仓库根目录为项目目录，沿用 `vercel.json`。Keep Vercel’s root at the repository root and publish `docs/.vitepress/dist`. Exclude generated files, caches, and credentials from commits.

## 风格与验证 / Style and Verification

文件名用小写短横线，每篇一个一级标题。配置缩进两空格，脚本省略分号。新增章节同步更新目录和相关链接。

Use lowercase hyphenated filenames, one article title, two-space indentation and semicolon-free TypeScript. Update related navigation. No automated test suite or linter is configured.

提交前构建并预览，检查目录、锚点、中文搜索、答案展开、移动菜单与浅深色模式。核对答案与引用条文。

Build before submission. Check links, search, answer panels, mobile navigation and both themes. Recheck translations after theme upgrades. Prefer short imperative commit subjects.
