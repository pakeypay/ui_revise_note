# 年级口径改造 · 批次 1/3（受众树批次主键 + SSOT + 课程域）留痕

日期：2026-12-04 · 分支 `main` · 起点 `c471e306`

## 1. 口径（业主已确认，不得改）

1. 唯一事实源 = `shared/js/training-cohort.js`（批次是主键，培养阶段由它派生）。
   `shared/data/training-cohorts.js` 提供年级批次种子；生产仓 `grade-display.js` 只是渲染适配层，不反向影响本仓。
2. 受众树二级节点 = **年级批次**（如 `2026级`），不再提供「一年级 / 二年级 / 三年级」手选项；阶段只在需要时以派生标签附带显示。
3. 旧值（`住培一年级` / `gp/一年级` / `住培1` / `住培第一年` …）仍可被解析（解析为「无批次的历史值」），但不再作为下拉选项输出。

## 2. 改了什么

| 分组 | 文件数 | 说明 |
| --- | --- | --- |
| `shared/data/` | 5 | `audience.js`（受众树 gp 二级改批次 + 旧值解析层）、`courses.js`、`course-dev-seed.js`、`course-dev-tasks.js`、`blueprints.js`（演示数据按批次平移） |
| `shared/js/` | 3 | `training-cohort.js`（新增显示层 `labelOf/displayOf/stageOf/stageLabelOf/batchOf`）、`audience-settings.js`（旧配置 v2→v3 迁移：删阶段行、补批次行）、`module-loader.js`（课程域页面依赖 training-cohort） |
| `pages/新建课程` | 9 | `index.html`、`单HTML/index.html`（+6 个 redesign 稿、`preview-editorial-arco.html`）：授课对象下拉改字典驱动、数据换批次 |
| `pages/技能中心课程` | 5 | `views/development.js`、`views/audit.js`、`views/pool.js`、`views/stats.js`、`views/implementation.js`：下拉选项改读 A1 受众树、回显统一 `displayOf()` |
| `pages/课程池` | 2 | `index.html`、`page.js`：`poolAudLabel` 走 `displayOf()`、筛选选项走受众树 |
| `pages/课程审核` | 2 | `index.html`、`page.js`：列表/详情展示走 `displayOf()`、筛选选项走受众树 |
| `pages/课程实施` | 3 | `index.html`、`detail.html`、`page.js` |
| `pages/课程开发` | 2 | `index.html`、`课程开发course-development-list.html` |
| `pages/课程工作台` | 2 | `dashboard.js`（授课对象筛选改字典驱动）、`drilldown-data.js` |
| `pages/课程工作台方案2/3` | 2 | `page.js` |
| `pages/课程蓝图` | 1 | `page.js`（阶段轴标签改读 `STAGE_LABELS`，不自建枚举） |
| `pages/可选课程` | 1 | `index_single.html` |
| `pages/在线课程` | 1 | `page.js`（下发任务的「住培年级」选项取受众树、详情走 `displayOf()`） |

合计 **37 个文件**（`shared` 8 + `pages` 29）。

### 演示数据平移规则（各文件内一致）

按 2026-2027 学年口径：**一年级 = 2026级、二年级 = 2025级、三年级 = 2024级**。
`住培一年级 / 住培第一年 → 2026级`，`住培二年级 / 住培第二年 → 2025级`，`住培三年级 / 住培第三年 → 2024级`，
`二/三年级 → 2025级/2024级`、`一/二年级 → 2026级/2025级`。

### 显示层（A2）

`shared/js/training-cohort.js` 新增：

- `labelOf(v)` → `2025级`（兼容 `gp/2025级`、`住培2025级`、cohort 对象）
- `stageOf(v, at)` → 派生阶段 1..3（批次按起算日算；旧值直接映射；已结业返回 0）
- `stageLabelOf(v, at)` → `三年级`
- `displayOf(v, opts)` → `2025级 · 三年级`（`{stage:false}` 只出批次；旧值 → `三年级（历史值）`）
- `batchOf(v)` / `isBatch` / `isExtendedBatch` / `legacyStageOf` / `cohortStartDate`

页面一律调用该层，页面内不出现阶段枚举。

## 3. 验证

### 3.1 `node --check`

改动范围内 22 个 js 全部通过（`shared/data/*.js`、`shared/js/*.js`、课程域各 `page.js` / `views/*.js`）。

### 3.2 grep 前后对比

| 检查项 | 改造前 | 改造后 |
| --- | --- | --- |
| 课程域范围（12 个 pages 目录 + 4 个 shared/data 文件，47 个 js/html）内 `住培一年级\|住培二年级\|住培三年级\|住培第一年\|住培第二年\|住培第三年\|住培生·X年级` | **342 处 / 24 个文件** | **8 处 / 1 个文件**（全部为 `shared/data/courses.js` 头部映射说明与 `poolLegacyAudToCodes` 的「历史值可解析」注释） |
| `shared/data/audience.js` 内 `一年级\|二年级\|三年级` | 11 行（含 gp 树 3 项阶段节点） | 15 行，其中 **gp 树内阶段选项 = 0**；仅剩 `yjs`（研究生，不在本次口径）、`LEGACY_TO_CODE`、`LEGACY_STAGE_CODES`、`PENDING_LEGACY`、注释 |
| 受众树下拉里的阶段选项 | gp 组 3 项（一年级/二年级/三年级） | 0 项（2026级 / 2025级 / 2024级 / 全体） |

### 3.3 实机截图（Playwright + 系统 Chrome，静态服务 `python -m http.server 8081`）

1. `01-新建课程表单-授课对象批次级联-展开.png` — 编辑基本信息「授课对象」级联展开：住院医师 → 2026级 / 2025级 / 2024级 / 全体，页面左侧回显 `2026级 · 一年级`
2. `02-课程池列表-授课对象列.png` — 课程池列表授课对象列：`2026级 · 一年级`、`2025级 · 二年级`
3. `03-课程审核详情-授课对象.png` — 课程审核详情：`2025级 · 二年级`

同一门课在开发列表 / 课程池 / 审核详情 / 线上课程详情四处均为 `displayOf()` 输出，口径一致。

## 4. 遗留（批次 2 / 3）

- **轮转域（批次 2）**：`shared/data/rotations.js`（1 处阶段规则文案）、`pages/轮转蓝图/page.js`（4 处阶段列轴）、`pages/轮转工作台`/`排课与报名` 相关页面。
- **评估域（批次 3）**：`shared/data/eval-tasks.js`（11 处）、`shared/data/eval-tool-catalog.js`（2 处「□住培第一年」表单项）、`pages/评估蓝图/page.js`（2 处）、`pages/评估计划/page.js`（3 处）、`pages/我的胜任力画像/page.js`（3 处）。
- `pages/系统设置/page.js` 的 `normalizeAudienceSettings` 仍是 version 2 逻辑（本批次只在 `shared/js/audience-settings.js` 做了 v3 迁移），系统设置页保存后需要批次 2 同步。
- `shared/data/audience.js` 的 `yjs`（研究生）二级仍是「一年级/二年级/三年级」，本次口径只要求住院医师改批次。
