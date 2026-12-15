# 公共基础知识

面向**公共基础知识**系统学习与复习的个人笔记与自测站点，基于 [VitePress](https://vitepress.dev/) 构建。全站按十大核心学科编排，同时保留最新时政热点并补充劳动法、科技地理常识与原创互动练习。

> **口径说明**：本站为个人整理的公共基础知识学习笔记与原创练习题，仅供复习参考，不代表任何考试的官方教材、题型或分值分布。

---

## 内容模块一览

全站正文位于 `docs/` 目录，共 23 篇文档，按“六大部分 + 时政热点 + 基层实务补充 + 原创自测”编排：

| 模块 | 文件列表 | 主要内容 |
| --- | --- | --- |
| **首页与导览** | `index.md`、`study.md`、`plan.md` | 知识地图、六大部分索引、七天梳理与错题复盘 |
| **第一部分 · 政治** | `politics.md` | 马哲、唯物辩证法、毛泽东思想、邓论/三个代表/科学发展观、中特重点与新时代思想、中共党史 |
| **第二部分 · 公文** | `writing.md` | 公文概述、15 种法定公文、公文格式、行文规则与公文处理 |
| **第三部分 · 历史人文** | `history.md`、`humanities.md` | 中国古代史与近现代史、新中国成立；古代思想、史学、文学、书画戏曲、传统节日、年龄代称 |
| **第四部分 · 经济管理** | `economy.md`、`management.md` | 政经、社会主义市场经济、微观与宏观经济；管理学概述、行政管理、公共管理与危机应对 |
| **第五部分 · 地理科技** | `geography.md`、`technology.md` | 常见天体与地球、地球概述与中国地理；理化常识、人体与能源常识、大国重器 |
| **第六部分 · 法律** | `constitution.md`、`criminal.md`、`civil.md`、`admin-law.md`、`labor.md` | 宪法（含法理）、刑法（含修十一）、民法典七编、行政法（含新行政复议法）、劳动法补充 |
| **时政热点** | `national.md`、`guangdong.md`、`guangzhou.md` | 国家重要会议与年度政策、广东战略与两业协同、广州民生与治理机制（核对至 2026-12-13） |
| **基层治理与实务** | `governance.md`、`emergency-office.md` | 综治“1+6+N”体系、人民调解与信访条例；现场应急处置流程、实务应用文写作与办公软件保密常识 |
| **原创自测** | `practice.md`、`quiz.md` | 40 道前端互动专题练习（`PracticeSet.vue` + `questions.json`）与 36 道折叠解析综合单选 |

---

## 技术栈与项目结构

- **文档框架**：VitePress `^2.0.0-alpha.21`（单依赖，零多余运行时包）
- **交互与主题**：
  - `docs/.vitepress/config.mts`：中文导航、侧边栏、本地全文搜索（`provider: 'local'`）以及无障碍中文标签插件
  - `docs/.vitepress/theme/style.css`：浅色 / 深色双主题配色与长文阅读排版
  - `docs/.vitepress/theme/PracticeSet.vue` + `questions.json`：即时判题、解析展开、错题重做与本组重置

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
    └── *.md                        # 公共基础知识各专题与自测文档
```

---

## 本地开发与部署

在仓库根目录执行（需安装 Node.js 与 Bun）：

```bash
# 安装锁定依赖
bun install --frozen-lockfile

# 本地开发预览
bun run docs:dev

# 生产构建（输出至 docs/.vitepress/dist）
bun run docs:build

# 预览最近构建
bun run docs:preview
```

仓库根目录已内置 `vercel.json`，可直接推送至 GitHub/GitLab 并在 Vercel 一键导入部署，也可将 `docs/.vitepress/dist` 托管至 Cloudflare Pages、GitHub Pages 或任意静态服务器。
