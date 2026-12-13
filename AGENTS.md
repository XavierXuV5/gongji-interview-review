# Repository Guidelines

## 项目结构与语言 / Structure and Language

本站服务于广州市银河烈士陵园管理处（广州市福山公墓）普通辅助岗备考。站点正文、导航、搜索、错误页和无障碍文本使用简体中文。维护指南保留中英双语。

Keep the public site in Simplified Chinese and this guide bilingual. Edit the homepage in `docs/index.md`, navigation and search in `docs/.vitepress/config.mts`, and both color schemes in `docs/.vitepress/theme/style.css`.

- 公告与计划 / Recruitment and planning — `notice.md`, `plan.md`
- 公基入口与时政 / Study map and current affairs — `study.md`, `national.md`, `guangdong.md`, `guangzhou.md`
- 法律 / Law — `law.md`, `civil.md`, `admin-law.md`, `labor.md`
- 综合与自测 / Theory and practice — `theory.md`, `policy.md`, `management.md`, `writing.md`, `quick.md`, `practice.md`, `quiz.md`
- 岗位实务 / Workplace practice — `rules.md`, `standard.md`, `care.md`, `safety.md`
- 结构化面试 / Interview practice — `interview.md`, `cases.md`, `mock.md`

## 内容核验 / Editorial Checks

先核对招聘正文和附件，保留来源链接、适用日期和限定条件。口径有差异时并列说明。优先使用现行法规和广州民政公开资料。标明原创模拟，禁止臆测考题、内部分工、收费、办理手续或评分规则。不要提交证件、真实家属信息或报名材料。

Check primary sources and effective dates. Flag conflicting wording and distinguish official requirements from advice. Label invented scenarios and use fictional records. Never commit personal documents.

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

Build before submission. Check links, search, answer panels, mobile navigation and both themes. Recheck translations after theme upgrades. Prefer short imperative commit subjects. Include affected pages, source changes, validation results, related issues and screenshots for layout changes in pull requests.
