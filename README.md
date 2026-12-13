# 福山公墓普通辅助岗备考笔记

面向**广州市银河烈士陵园管理处（广州市福山公墓）2026年第一次编外普通辅助类人员招聘**的个人复习笔记与自测练习站点，基于 [VitePress](https://vitepress.dev/) 构建。

> **免责与口径说明**：本站为个人梳理的备考复习笔记，**非招聘单位指定教材或官方资料**；所有练习题与案例模拟均为原创编写，不代表正式考试题型、分值或评分标准。报考条件、时间与地点以招聘单位官方公告及正式通知为准。

---

## 内容模块一览

全站正文位于 `docs/` 目录，共 25 篇文档，涵盖备考指南、公共基础知识、岗位实务与结构化面试四大板块：

| 模块 | 文件列表 | 主要内容 |
| --- | --- | --- |
| **首页与指南** | `index.md`、`study.md`、`notice.md`、`plan.md` | 复习地图、公告报考核对、7 天学习节奏与复盘方法 |
| **时政专题** | `national.md`、`guangdong.md`、`guangzhou.md` | 二十大及二十届历次全会、2026 全国两会与经济工作会议、广东“百千万工程”与两业协同、广州惠民殡葬减免与清明祭扫安排（核对至 2026-12-13） |
| **法律基础** | `law.md`、`civil.md`、`admin-law.md`、`labor.md` | 法理效力位阶、宪法与刑法基础、个人信息保护、民法典（行为效力/物权/合同/侵权/婚姻继承）、行政处罚/强制/复议/诉讼、劳动法与劳动合同 |
| **综合常识** | `theory.md`、`policy.md`、`management.md`、`writing.md`、`quick.md` | 马哲与中特理论、经济常识与读表计算、行政管理与突发事件应对、15 种法定公文与格式规范、党史/人文/科技/地理速记 |
| **原创自测** | `practice.md`、`quiz.md` | 40 道前端互动专题练习（`PracticeSet.vue` + `questions.json`）与 36 道折叠解析综合自测 |
| **岗位实务** | `rules.md`、`standard.md`、`care.md`、`safety.md` | 《殡葬管理条例》、行业标准《骨灰寄存服务规范》（MZ/T 022—2025）、骨灰管护交接与场所安全疏导 |
| **结构化面试** | `interview.md`、`cases.md`、`mock.md` | 岗位认知与窗口沟通、现场情境与追问应对、两套完整模拟与录音自评清单 |

---

## 技术栈与项目结构

- **文档框架**：VitePress `^2.0.0-alpha.21`（仅单依赖，无多余运行时包）
- **交互与主题**：
  - `docs/.vitepress/config.mts`：中文导航、侧边栏、本地全文搜索（`provider: 'local'`）以及通过 `zh-anchors` / `zh-theme-labels` 定制的无障碍中文标签
  - `docs/.vitepress/theme/style.css`：浅色 / 深色双主题配色与长文阅读排版样式
  - `docs/.vitepress/theme/PracticeSet.vue` + `questions.json`：支持即时判题、解析展开、错题重做与本组重置的 Vue 练习组件

```text
.
├── AGENTS.md                       # 仓库内容核验与开发约定
├── package.json                    # 脚本与 VitePress 依赖
├── bun.lock                        # Bun 锁定依赖树
├── vercel.json                     # Vercel 静态部署配置
└── docs/                           # 站点源码目录
    ├── .vitepress/
    │   ├── config.mts              # 站点导航、搜索与中文化插件
    │   └── theme/
    │       ├── index.ts            # 主题入口
    │       ├── style.css           # 浅/深色主题样式
    │       ├── PracticeSet.vue     # 互动单选题组件
    │       └── questions.json      # 40 道专题练习题库（8 组 × 5 题）
    └── *.md                        # 各备考专题与自测文档
```

---

## 本地开发与构建

### 1. 环境准备

本地需安装 **Node.js**（推荐 LTS 版本）与 **Bun**（参考 [Bun 官方文档](https://bun.sh/)）：

```bash
# 验证环境
node -v
bun -v
```

### 2. 安装依赖与本地预览

在仓库根目录执行：

```bash
# 安装锁定版本依赖
bun install --frozen-lockfile

# 启动本地热更新开发服务器
bun run docs:dev
```

启动后访问终端输出的地址（通常为 `http://localhost:5173`）即可实时预览与编辑。

### 3. 生产构建与本地验证

提交或部署前建议先在本地完成静态构建并启动预览服务检查链接、搜索、答案折叠框、互动答题组件及浅/深色模式：

```bash
# 构建生产静态文件（输出至 docs/.vitepress/dist）
bun run docs:build

# 预览最近一次生产构建产物
bun run docs:preview
```

> 若本地仅安装了 Node.js / npm 而未安装 Bun，也可以使用 `npm install` 后运行 `npm run docs:dev`、`npm run docs:build` 与 `npm run docs:preview`（注意避免误提交新生成的 `package-lock.json`）。

---

## 部署教程

本项目打包产物为纯静态文件（位于 `docs/.vitepress/dist`），推荐使用仓库已配置好的 **Vercel**，也可托管到 **Cloudflare Pages**、**GitHub Pages** 或任意静态 Web 服务器。

### 方式一：部署到 Vercel（推荐，开箱即用）

仓库根目录已内置 [vercel.json](vercel.json)：

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": null,
  "installCommand": "bun install --frozen-lockfile",
  "buildCommand": "bun run docs:build",
  "outputDirectory": "docs/.vitepress/dist"
}
```

#### A. GitHub 仓库联动自动部署

1. 将本仓库推送至 GitHub（或其他受 Vercel 支持的 Git 托管平台）。
2. 登录 [Vercel 控制台](https://vercel.com/)，点击 **Add New... → Project**，导入该仓库。
3. 确认构建配置保持默认（由 `vercel.json` 自动接管）：
   - **Root Directory**：`.`（仓库根目录，**不要**改为 `docs`）
   - **Install Command**：`bun install --frozen-lockfile`
   - **Build Command**：`bun run docs:build`
   - **Output Directory**：`docs/.vitepress/dist`
4. 点击 **Deploy**，等待约数十秒即可获得可访问的 `*.vercel.app` 域名；此后每次向主分支推送代码都会自动触发重新构建部署。

#### B. 使用 Vercel CLI 手动部署

```bash
# 全局安装 Vercel CLI（如未安装）
bun add -g vercel

# 登录账号并预览部署
vercel

# 部署到生产环境
vercel --prod
```

---

### 方式二：部署到 Cloudflare Pages

1. 登录 Cloudflare Dashboard，进入 **Workers & Pages → Create → Pages → Connect to Git** 并选择仓库。
2. 填写构建设置：
   - **Framework preset**：`None`（或 `VitePress`）
   - **Build command**：`bun run docs:build`（或 `npx vitepress build docs`）
   - **Build output directory**：`docs/.vitepress/dist`
   - **Root directory**：留空（仓库根目录）
3. 保存并部署即可。

---

### 方式三：部署到 GitHub Pages

1. 若访问地址为子路径（例如 `https://<用户名>.github.io/<仓库名>/`），需先在 `docs/.vitepress/config.mts` 的 `defineConfig({...})` 中补充 `base` 配置：

   ```ts
   export default defineConfig({
     base: '/<仓库名>/',
     // 其余配置保持不变
   })
   ```

   （若使用自定义域名或部署在 `<用户名>.github.io` 根路径下，则无需设置 `base`。）
2. 在仓库中新增 `.github/workflows/deploy.yml`：

   ```yaml
   name: Deploy VitePress site to Pages

   on:
     push:
       branches: [main]
     workflow_dispatch:

   permissions:
     contents: read
     pages: write
     id-token: write

   concurrency:
     group: pages
     cancel-in-progress: false

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: oven-sh/setup-bun@v2
         - run: bun install --frozen-lockfile
         - run: bun run docs:build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: docs/.vitepress/dist
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       needs: build
       runs-on: ubuntu-latest
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

3. 在 GitHub 仓库 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**，推送后即可自动发布。

---

### 方式四：自建服务器（Nginx / Caddy）静态托管

在本地或 CI 中运行 `bun run docs:build` 后，将 `docs/.vitepress/dist` 目录内的全部文件上传至服务器（例如 `/var/www/fushan-notes`）。

**Nginx 示例配置**：

```nginx
server {
    listen 80;
    server_name your-domain.example;

    root /var/www/fushan-notes;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    error_page 404 /404.html;
}
```

---

## 内容维护与贡献规范

修改或扩充资料时请遵循 [AGENTS.md](AGENTS.md) 中的约定：

- **文件与格式**：Markdown 文件名采用小写短横线命名，每篇正文保持唯一一个 `# 一级标题`；TypeScript 配置使用 2 空格缩进且省略分号。
- **导航与链接同步**：新增或重命名文档时，同步更新 `docs/.vitepress/config.mts` 的 `sidebar` 与站内相关引用链接。
- **互动题库维护**：编辑 `docs/.vitepress/theme/questions.json` 时，确保每道题包含 `title`、`options`（4 项数组）、`answer`（`0` 至 `3` 的正确索引）及 `reason`（解析）。
- **合规与隐私边界**：引述政策法规时核对原文链接与生效日期；严禁将真实身份证件、报名表、个人联系方式或真实家属业务记录提交到仓库中。
