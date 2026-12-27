# 年级口径改造 · 批次 2/3（轮转域 + 评估域 + 系统设置受众结构对齐 v3）留痕

日期：2026-12-04 · 分支 `main` · 起点 `99ba70f6`（批次 1/3 已 push）

## 1. 沿用批次 1 的规矩（未另造）

1. 唯一事实源仍是 `shared/js/training-cohort.js`；本批次只在其中**追加**显示/清单层，不新增阶段枚举：
   - `batches(options)` → 在培年级批次清单（`['2026级','2025级','2024级']`，最新在前）。
     清单不另建：`AudienceDict.GROUPS` 的 `gp` 二级节点 → `TrainingCohortData.cohorts` → 按教学年推算三届。
   - `batchOfStage(n)` → 阶段序号 → 批次（`1 → 2026级`）。
   - `stageDisplayOf(n)` → `'2026级 · 一年级'`（阶段名取**固定序号**，不按日期推算，适配「一/二/三年级」固定列）。
2. 受众树 `shared/data/audience.js` 未改：`gp` 二级节点仍是批次（`2026级/2025级/2024级/全体`），阶段选项 = 0。
3. 旧值（`住培一年级`、`gp/一年级`、`住培1`、`住培第一年`）仍在 `LEGACY_TO_CODE` / `LEGACY_STAGE_CODES` 里可解析，但不出现在任何下拉。
4. 演示数据平移（全仓一致）：**一年级 = 2026级、二年级 = 2025级、三年级 = 2024级**，已写进每个改动文件头部注释。

## 2. 改了什么（12 个文件 + 截图 4 张）

| 分组 | 文件 | 内容 |
| --- | --- | --- |
| SSOT | `shared/js/training-cohort.js` | 新增 `batches / batchOfStage / stageDisplayOf / teachingYear` 并导出；显示层注释补充 |
| 轮转域 | `shared/data/rotations.js` | 常驻规则文案「三年级备考…」改为 `stageText(3)`（批次 + 阶段，如 `2024级 · 三年级`）；tc 未加载时退化为「第三学年」，不留阶段字面量 |
| 轮转域 | `pages/轮转蓝图/page.js` | 4 处：① 去掉 `['一年级 (M1)'…]` 兜底常量，改 `yearLabelOf(stage)` ② 去掉 `YN_LABEL = ['一年级','二年级','三年级']`，校验消息/`issue.dept` 走批次展示 ③ 导出 CSV 表头改为批次列 ④ 页头副标题「按年级批次配置轮转月份」；表头为 `2026级 · 一年级 / 里程碑 M1` |
| 评估域 | `shared/data/eval-tasks.js` | 11 处：`GRADES` 改为批次（`batches()`）；`DATA_VERSION 5 → 6`（阶段键旧结构丢弃重建）；S06 SOAP 每月频次改为批次键 `{'2026级':2,'2025级':1,'2024级':0.5}`；`PERSONAS` 去阶段值；`gradeOfBatch()` 删除，改 `batchKeyOf / batchKeyOfStudent / gradeLabel`；`roster()` 输出 `batch`（口径键）+ `grade`（`displayOf` 派生展示）；`needOf / progress / learnerOf / grades()` 全部改批次键 |
| 评估域 | `shared/data/eval-tool-catalog.js` | 3 处：DOPS/SOAP 导引项「住院医师年级」选项取 `batches()`；打印表头勾选框 `□住培第一年 □住培第二年 □住培第三年` → `□2026级 □2025级 □2024级` |
| 评估域 | `pages/评估蓝图/page.js` | 2 处：`selectedYear` 注释改阶段序号语义；`taskForm.years` 默认由 `stageDisplayOf(2)` 派生（`2025级 · 二年级`） |
| 评估域 | `pages/评估计划/page.js` | 3 处：`perMonth` 默认值改批次键（`defaultPerMonth()`）；证据规则页签 `['一年级','二年级','三年级']` → `GRADES` + `gradeLabel()`；频次文案/各批次要求输入框统一 `gradeLabel()` 输出 |
| 评估域 | `pages/我的胜任力画像/page.js` | 3 处：`RULES.passLine` 注释；两处「（一年级 L2 / 二年级 L3 / 三年级 L4）」改为计算属性 `milestoneTargetText`（`2026级 L2 / 2025级 L3 / 2024级 L4`） |
| 收尾（最高优先级） | `pages/系统设置/page.js` | `normalizeAudienceSettings` 对齐 **v3**：删阶段行（`LEGACY_STAGE_CODES`）、从 `GROUPS.gp` 补批次行、`version = 3`；`defaultAudienceSettings` 兜底不再写 `gp/一年级`；`cohortStageOf` 走 `stageLabelOf`；`audienceGroupSuggestion` 对住培建议 `gp/2026级`（不再 `gp/一年级`）；显示名称占位符改批次示例 |
| 加载顺序 | `shared/js/module-loader.js` | `轮转蓝图 / 评估蓝图 / 评估计划` 补 `audience.js + training-cohorts.js + training-cohort.js`；凡加载 `eval-tasks.js`（45 处）、`eval-tool-catalog.js`（53 处）的模块把 `training-cohort.js` 前置，保证批次清单在数据文件求值时可用；`轮转安排` 前置 `training-cohort.js`（常驻规则文案走批次） |
| 加载顺序 | `shared/js/course-eval-composer.js` | `LIB_DEPS` 前置 `training-cohorts.js + training-cohort.js`（课程内嵌评估工具库同口径） |
| 加载顺序 | `pages/SSOT数据管理/index.html` | 在 `eval-tool-catalog.js` 前补 `training-cohorts.js + training-cohort.js` |

## 3. 验证

### 3.1 `node --check`（11 个改动 js，全部通过）

```
pages/我的胜任力画像/page.js            OK
pages/系统设置/page.js                     OK
pages/评估蓝图/page.js                     OK
pages/评估计划/page.js                     OK
pages/轮转蓝图/page.js                     OK
shared/data/eval-tasks.js                      OK
shared/data/eval-tool-catalog.js               OK
shared/data/rotations.js                       OK
shared/js/course-eval-composer.js              OK
shared/js/module-loader.js                     OK
shared/js/training-cohort.js                   OK
```

### 3.2 grep 前后对比

| 检查项 | 改造前 | 改造后 |
| --- | --- | --- |
| 全仓 `住培一年级\|住培第一年\|住培生·三年级`（`shared`+`pages` 的 js/html） | **196 处 / 43 文件** | **194 处 / 42 文件**（本批次只减掉 `eval-tool-catalog.js` 的 `□住培第一年` 2 处；其余 42 个文件属批次 3/4 范围，见 §4） |
| `shared/data/audience.js` 的 `gp` 树阶段选项 | 0（批次 1 已改） | **0**（`gp` 由 `cohortChildren()` 生成：`2026级/2025级/2024级/全体`；`gp/一年级` 只出现在 `LEGACY_STAGE_CODES`/`LEGACY_TO_CODE`/注释） |
| 7 个目标文件的阶段字面量（`一年级\|二年级\|三年级\|第一年\|第二年\|第三年`） | rotations 2 / 轮转蓝图 4 / eval-tasks 11 / eval-tool-catalog 5 / 评估蓝图 2 / 评估计划 3 / 我的胜任力画像 3 | **代码 0 处**；仅剩头部「演示数据平移」注释、`/* 一年级 L2 … */` 这类说明注释，以及 `eval-tool-catalog.js` 的 `usage` 里引用的指南原文频次表述（`第一年每月至少 1 次`，属依据原文，未改） |
| 子系统口径抽查（浏览器内求值） | — | `TrainingCohort.batches()` = `["2026级","2025级","2024级"]`；`stageDisplayOf(1..3)` = `2026级 · 一年级 / 2025级 · 二年级 / 2024级 · 三年级`；DOPS/SOAP 年级选项 = `2026级/2025级/2024级(/其他)`；`eval-tasks` 计划项 `perMonth` = `{"2026级":2,"2025级":1,"2024级":0.5}` |

### 3.3 实机截图（Playwright + 系统 Chrome，静态服务 `python -m http.server 8081`，仓根）

1. `01-轮转蓝图-阶段列批次展示.png` — 表头 `2026级 · 一年级（里程碑 M1）/ 2025级 · 二年级（M2）/ 2024级 · 三年级（M3）`，副标题「按年级批次配置轮转月份」；右侧校验消息的 `dept` 同为批次展示
2. `02-评估计划-受众批次选择.png` — 评估计划 › 里程碑判定设置 › 证据规则，年级页签 = `2026级 · 一年级 / 2025级 · 二年级 / 2024级 · 三年级`（不再是阶段页签）
3. `03-系统设置-年级批次.png` — 系统设置 › 培训周期与日历 › 年级批次：12 行全部是批次行（`2026级 / 2025级 / 2024级` × 基地 × 人员类型），「阶段」列是派生展示（一年级/二年级），**没有阶段行**
4. `04-系统设置-教学对象字典-批次行-v3自检.png` — 教学对象字典自检证据：`住院医师·2026级 / 2025级 / 2024级 / 全体`，无 `住院医师·一年级`
5. `05-评估计划-频次列批次口径.png` — 计划项列表「频次」列：`2026级 · 一年级 每月 2 次、2025级 · 二年级 每月 1 次、2024级 · 三年级 每 2 个月 1 次`

另附页面级回归（`pageerror` 监听，全部 0 报错）：轮转蓝图 / 评估蓝图 / 评估计划 / 系统设置 / 形成性评估 / 评估任务发布 / 科室评估工作台 / 反馈与报告中心 / 评估任务中心 / 评估工具库 / 轮转工作台 / 轮转进度 / 轮转任务与考核 / 轮转安排 / 技能中心课程 / 课程工作台 / 课程蓝图 / 工具开发任务 / 我的画像。

### 3.4 重点自检项 8：系统设置写回 v3（不是阶段结构）

验证方式（脚本化，可复跑）：

1. 打开 `pages/系统设置/index.html` → 「培训对象字典（教学对象字典）」进入配置；
2. 点 **保存设置**（`saveAudience` → `normalizeAudienceSettings`）；
3. 读 `localStorage['fdek.system.audience-settings.v1']`；
4. **整页 reload** 再读一次，确认未被写回阶段行；
5. 抓 `.ss-cohort-table / 字典对象列表` 的住院医师行做人工复核。

实测结果：

```
① 打开页面（无保存配置）    : {version: null}
③ 保存后 localStorage       : version = 3, rows = 41,
                              gp = [gp/2026级 住院医师·2026级, gp/2025级, gp/2024级, gp/全体]
                              阶段行(gp/一年级...) = 0
④ 重新加载后 localStorage   : version = 3, rows = 41（同上，未被改写）
⑤ 列表住院医师行            : 住院医师·2026级 / ·2025级 / ·2024级 / ·全体（无阶段行）
```

结论：系统设置页保存写回 **version 3 + 批次行**，与 `shared/js/audience-settings.js` 的 v3 迁移同构；批次 1 的受众树不会被本页保存动作倒退回阶段主键。

## 4. 遗留：全仓还剩多少阶段硬编码（供判断是否需第 4 批）

口径：`shared` + `pages` 下 js/html，正则 `一年级|二年级|三年级|第一年|第二年|第三年`（含注释与指南原文）。
**98 个文件 / 995 处**，TOP 15：

| 处数 | 文件 | 说明 |
| --- | --- | --- |
| 90 | `pages/排课与报名/page.js` | 演示数据 `target: '住培一年级'` 与筛选下拉（含 `6+3` 变体） |
| 72 | `shared/js/course-dev-renderer.js` | 课程开发演示数据 + `<a-option value="住培一年级">` 下拉 |
| 58 | `pages/终结性评估任务/page.js` | 终结性评估按阶段演示数据 |
| 47 | `shared/data/audience.js` | 允许保留：`yjs`（研究生，不在本次口径）、`LEGACY_TO_CODE / LEGACY_STAGE_CODES`、注释 |
| 37 | `pages/评估工作台/page.js` | 评估工作台按阶段看板 |
| 36 | `shared/js/enroll-renderer-v2.js` | 报名列表 `audience: '住培第一年（6+3）'`、培养计划三列 |
| 36 | `pages/年度学习计划/page.js` | 阶段列 `stageNames / stageTitle / audience` |
| 33 | `shared/data/questions.js` | 题库兜底受众枚举 |
| 31 | `shared/data/eval-summative.js` | 终结性评估按阶段演示数据 |
| 30 | `shared/data/clinical-thinking-training.js` | 思维训练按阶段配置 |
| 29 | `shared/modules/scheduler-workbench/visual-scheduler.js` | 排课工作台「按年级顺序」规则与 gradeYear 映射 |
| 21 | `shared/js/training-cohort.js` | 允许保留：`STAGE_LABELS` 与 `LEGACY_STAGE_TOKENS`（旧值解析层） |
| 21 | `shared/js/paper-ssot.js` | 试卷按阶段配置 |
| 20 | `pages/技能中心课程统计/page.js` | 统计演示数据与环形图分组 |
| 17 | `pages/课程工作台/dashboard.js` | 课程工作台筛选/卡片 |

完整清单可按本 README 的 grep 口径在本地重跑生成（未入库）。

仅按 `住培一年级|住培第一年|住培生·三年级` 这三个「住培前缀旧值」统计，**剩余 194 处 / 42 文件**，集中在：`排课与报名(55)`、`course-dev-renderer(26)`、`enroll-renderer-v2(16)`、`年度学习计划(8)`、`技能中心课程统计(8)`、`clinical-thinking-training(8)`、`questions(5)`、`我的课程(5)`、`发证管理(6+5)`、`教学活动实施(5)`、`audience.js(4)`（旧值表）、`courses.js(4)`、`business-state(3)`、`live-course-drawer(3)`、`online-course-stats(3)`、`prefill-teacher-time(3)`、`training-cohort(3)`（注释）、`course-access(2)`、`enroll-renderer(2)`、`questions-ssot(2)`、`scheduler-workbench(1)`、`visual-scheduler(4)`、`clinical-calendar(1)`、`online-course-audit(1)`、`online-course-demo(1)`、`bmv-course 教案(1)`、`官网/courses-data(2)`、`讨论区管理设计稿(1)`、`评估管理-设计稿(3)`、`评估任务中心(1)`、`成果申报/我的学员画像/教学奖励/科研成果/我的画像(各 2)`、`线上课程(2)`、`线上课程管理(3)`。

**建议**：轮转域与评估域（本批次）已归零；剩余量主要落在 **课程实施/排课与报名/年度学习计划/统计与试卷** 四块，需要第 4 批专门处理（排课与报名单文件 90 处，含 12 个演示排课目标与筛选下拉，需配合 `FilterDictionary`/`AudienceDict` 与 `TrainingCohort` 联动改造）。`audience.js` 与 `training-cohort.js` 的命中属旧值解析层，应永久保留。
