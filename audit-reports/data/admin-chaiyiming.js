// 角色原子级树形走查数据：住培管理员（柴毅明）（2026-12-28 复核更新 @ ab576bd5）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["admin-chaiyiming"] = {
  "roleKey": "admin-chaiyiming",
  "roleName": "住培管理员（柴毅明）",
  "group": "partial",
  "pcEntry": "manager.html?role=admin",
  "mobileEntry": "移动端/admin-tdesign.html",
  "updatedAt": "2026-12-28",
  "placeholders": [
    {
      "id": "admin-pc-ph-01",
      "platform": "PC端",
      "role": "住培管理员（柴毅明）",
      "tab": "菜单 - 工作台（4 个并列工作台入口）",
      "level": "一级页面（4 个菜单）",
      "feature": "「工作台」「柴老师工作台」「柴老师工作台新方案」「柴老师工作台新方案2」4 套方案并存",
      "status": "✅ 已修复｜原：多版并存 / 未收口",
      "detail": "【已修复】nav-data.js 中住培管理员左侧「菜单」分组同时暴露 4 个不同时期的工作台原型版本，交付前需确定唯一正式版并下线其余 3 个方案页。",
      "codeRef": "shared/js/nav-data.js:303-306",
      "screenshot": "admin-chaiyiming/pc/02-chai-wb.png",
      "jumpUrl": "../manager.html?role=admin"
    },
    {
      "id": "admin-pc-ph-02",
      "platform": "PC端",
      "role": "住培管理员（柴毅明）",
      "tab": "空间管理（4 页）& 物资管理（5 页）",
      "level": "一级分组（9 个菜单页）",
      "feature": "住培管理员挂载了全套技能中心空间与物资运维菜单",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：权限边界待确认",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：按全院组织架构图，空间预约审批、班牌、物资维保与盘点属于横向职能「技能中心管理员（谭老师/沈老师）」；住培管理员 PC 端同时保留了全部 9 个页面，建议确认是只读督导还是彻底移除。",
      "codeRef": "shared/js/nav-data.js:325-337",
      "screenshot": "admin-chaiyiming/pc/18-space-wb.png",
      "jumpUrl": "../manager.html?role=admin"
    },
    {
      "id": "admin-m-ph-01",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 / 全部服务（角色口径）",
      "level": "一级页面（全局身份与权限）",
      "feature": "账号名称写死「王院长」，且口径称“只读看板”但实际暴露可写审批/门禁/表单按钮",
      "status": "✅ 已修复｜原：口径与身份错配",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】PC 为「柴毅明（两基地住院医师）」，移动端 mobile-role-registry.js:18 账号名为「王院长（全院）」；且 ROLE-ENTRIES.md 规定住培管理员移动端只读，但实际页面暴露了课程审核通过/驳回、表单二级审核、空间/物资表单与远程门禁面板。",
      "codeRef": "移动端/shared/mobile-role-registry.js:17-22; 移动端/shared/admin-tdesign-app.js",
      "screenshot": "admin-chaiyiming/mobile/01-tab-home.png",
      "jumpUrl": "../移动端/admin-tdesign.html"
    },
    {
      "id": "admin-m-ph-02",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 - 全部服务",
      "level": "弹窗面板（showInfoPanel：课程实施）",
      "feature": "课程实施 - 「实施详情」「空间/物资」按钮",
      "status": "✅ 已修复｜原：仅Toast提示",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】列表卡片的「实施详情」与「空间/物资」两个按钮均仅触发 toastAction 弹窗提示，无真实二级详情页。",
      "codeRef": "移动端/shared/admin-tdesign-app.js:1398-1399",
      "screenshot": "admin-chaiyiming/mobile/13-info-course-impl.png",
      "jumpUrl": "../移动端/admin-tdesign.html"
    },
    {
      "id": "admin-m-ph-03",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 - 全部服务",
      "level": "弹窗面板（showInfoPanel：报名管理）",
      "feature": "报名管理 - 「查看名单」「提醒」按钮",
      "status": "✅ 已修复｜原：仅Toast提示",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】「查看名单」仅 Toast「已打开报名名单」，「提醒」仅 Toast「已发送报名状态提醒」，无真实名单查看与消息发送。",
      "codeRef": "移动端/shared/admin-tdesign-app.js:1417-1418",
      "screenshot": "admin-chaiyiming/mobile/14-info-course-enroll.png",
      "jumpUrl": "../移动端/admin-tdesign.html"
    },
    {
      "id": "admin-m-ph-04",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 - 全部服务",
      "level": "弹窗面板（showInfoPanel：排课管理）",
      "feature": "排课管理 - 「提醒教师」「PC 排课」按钮",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：仅Toast提示 + 引导回PC",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：「提醒教师」仅 Toast，「PC 排课」明确 Toast 提示「完整拖拽排课请在 PC 端处理」。",
      "codeRef": "移动端/shared/admin-tdesign-app.js:1434-1435",
      "screenshot": "admin-chaiyiming/mobile/15-info-course-schedule.png",
      "jumpUrl": "../移动端/admin-tdesign.html"
    },
    {
      "id": "admin-m-ph-05",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 - 全部服务",
      "level": "弹窗面板（showInfoPanel：教学活动）",
      "feature": "教学活动 - 操作按钮与「提醒」按钮",
      "status": "✅ 已修复｜原：仅Toast提示",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】两个操作按钮均直接调用 toastAction，未接入 cta-store 真实教学活动状态。",
      "codeRef": "移动端/shared/admin-tdesign-app.js:1452-1453",
      "screenshot": "admin-chaiyiming/mobile/16-info-teaching-activity.png",
      "jumpUrl": "../移动端/admin-tdesign.html"
    },
    {
      "id": "admin-m-ph-06",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 - 全部服务",
      "level": "弹窗面板（showInfoPanel：课程开发）",
      "feature": "课程开发 - 「提醒返修」「附件摘要」按钮",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：仅Toast提示 + 引导回PC",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：「提醒返修」纯 Toast，「附件摘要」提示「已查看附件摘要，完整编辑请回 PC」；课程结构与评分表配置均仅 PC。",
      "codeRef": "移动端/shared/admin-tdesign-app.js:1470-1471, 2079",
      "screenshot": "admin-chaiyiming/mobile/17-info-course-dev.png",
      "jumpUrl": "../移动端/admin-tdesign.html"
    },
    {
      "id": "admin-m-ph-07",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 - 全部服务",
      "level": "弹窗面板（showInfoPanel：课程池）",
      "feature": "课程池 - 「只读详情」「PC 维护」按钮",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：仅Toast提示 + 引导回PC",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：「只读详情」纯 Toast 无详情弹窗，「PC 维护」提示「课程池批量维护请在 PC 端处理」。",
      "codeRef": "移动端/shared/admin-tdesign-app.js:1487-1488",
      "screenshot": "admin-chaiyiming/mobile/18-info-course-pool.png",
      "jumpUrl": "../移动端/admin-tdesign.html"
    },
    {
      "id": "admin-m-ph-08",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 - 全部服务",
      "level": "弹窗面板（showInfoPanel：证书发放 / 异常上报）",
      "feature": "证书发放确认 & 异常上报提交",
      "status": "已修复",
      "detail": "【已修复｜2026-12-21】已彻底删除编造的「异常上报」（PC 端无此模块）；「发证管理」已直连 PC shared/data/certificates.js（FdekCertificates），支持真实证书台账查看与「撤销证书」。",
      "codeRef": "移动端/shared/admin-tdesign-app.js:1500",
      "screenshot": "admin-chaiyiming/mobile/19-info-cert-issue.png",
      "jumpUrl": "../移动端/admin-tdesign.html"
    },
    {
      "id": "admin-m-ph-09",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "首页 - 全部服务（题库/试卷/自适应）",
      "level": "二级独立页（service-readonly.html）",
      "feature": "题库管理 / 试卷中心 / 自适应学习",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：引导回PC（纯只读摘要）",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：统一跳入 service-readonly.html，仅展示统计摘要与风险数，不展开题干答案，页内明确提示「通过/驳回、组卷定稿、导入与 AI 命题请在 PC 端完成」。",
      "codeRef": "移动端/shared/service-readonly-app.js:339, 423",
      "screenshot": "admin-chaiyiming/mobile/21-readonly-qbank.png",
      "jumpUrl": "../移动端/service-readonly.html?view=qbank&role=admin"
    },
    {
      "id": "admin-pc-ph-03",
      "platform": "PC端",
      "role": "住培管理员（柴毅明）",
      "tab": "师生管理 - 师资管理",
      "level": "一级页面（4 个子 Tab）",
      "feature": "「护理师资」「医技师资」「行政师资」「科研师资」4 个 Tab 标注待开发",
      "status": "✅ 已修复｜原：占位页面 / 待开发",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】实测师资管理顶部 5 个师资大类 Tab 中，仅「医师师资 (20)」有真实数据，其余 4 个 Tab 均直接显示「待开发」占位标签。",
      "codeRef": "pages/师资管理/page.js",
      "screenshot": "admin-chaiyiming/pc/29-faculty-mgmt.png",
      "jumpUrl": "../manager.html?role=admin"
    },
    {
      "id": "admin-m-ph-10",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "全部功能 - 空间管理（大模块拆解）",
      "level": "全部功能宫格 → 4 个原子小按钮",
      "feature": "原「空间管理」大按钮点击进入占位页 → 已拆解为 4 个真实可用小按钮（空间预约审批 / 教室与考站资产 / 空间使用看板 / 班牌管理）",
      "status": "✅ 已修复｜原：占位页面",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】按移动端 IA 拆解原则移除空壳「空间管理」大按钮，在「全部功能 · 空间管理」分组下拆为 4 个具体小按钮并接入共享 shared/js/space-ops-store.js，真实 DOM 点击 4/4 PASS。",
      "codeRef": "shared/js/space-ops-store.js; 移动端/shared/tdesign-app.js",
      "screenshot": "admin-chaiyiming/mobile/04-popup-workbench.png",
      "jumpUrl": "../移动端/admin-tdesign.html?role=admin"
    },
    {
      "id": "admin-m-ph-11",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "全部功能 - 物资管理（大模块拆解）",
      "level": "全部功能宫格 → 5 个原子小按钮",
      "feature": "原「物资管理」大按钮点击进入占位页 → 已拆解为 5 个真实可用小按钮（物资借用 / 物资归还 / 物资维保报修 / 物资档案 / 物资盘点）",
      "status": "✅ 已修复｜原：占位页面",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】移除空壳「物资管理」大按钮，在「全部功能 · 物资管理」分组下拆为 5 个具体小按钮并接入共享 shared/js/material-ops-store.js（借用扣库存/归还回补/报修/档案/盘点），真实 DOM 点击 5/5 PASS。",
      "codeRef": "shared/js/material-ops-store.js; 移动端/shared/tdesign-app.js",
      "screenshot": "admin-chaiyiming/mobile/04-popup-workbench.png",
      "jumpUrl": "../移动端/admin-tdesign.html?role=admin"
    },
    {
      "id": "admin-m-ph-12",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "全部功能 - 师资与成果（大模块拆解）",
      "level": "全部功能宫格 → 4 个原子小按钮",
      "feature": "原「师资与成果」大按钮点击进入占位页 → 已拆解为 4 个真实可用小按钮（师资名册与档案 / 师资准入审批 / 教学成果审批 / 发证管理）",
      "status": "✅ 已修复｜原：占位页面",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】移除空壳「师资与成果」大按钮，在「全部功能 · 师资与成果」分组下拆为 4 个具体小按钮并接入共享 HospitalSummaryStore / MgmtOpsStore / FinalApprovalStore，真实 DOM 点击 4/4 PASS。",
      "codeRef": "shared/js/hospital-summary-store.js; 移动端/shared/tdesign-app.js",
      "screenshot": "admin-chaiyiming/mobile/04-popup-workbench.png",
      "jumpUrl": "../移动端/admin-tdesign.html?role=admin"
    },
    {
      "id": "admin-m-ph-13",
      "platform": "移动端",
      "role": "住培管理员（柴毅明）",
      "tab": "全部功能 - 数据汇总（全院教学总览）& 表单开发任务",
      "level": "全部功能宫格 → 真实数据页",
      "feature": "原「数据汇总」「表单开发任务」点击落入通用占位页 → 已升级为「全院教学总览（6维KPI）」与真实表单二级审核流",
      "status": "✅ 已修复｜原：占位页面",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】接入共享 shared/js/hospital-summary-store.js 展示师资/学员/课程/轮转/空间/物资 6 维实时数据，同时修复「表单开发任务」与顶部 Hero「课程审核」路由，住培管理员全部 26 个按钮真实 DOM 点击 26/26 PASS。",
      "codeRef": "shared/js/hospital-summary-store.js; 移动端/shared/tdesign-app.js",
      "screenshot": "admin-chaiyiming/mobile/04-popup-workbench.png",
      "jumpUrl": "../移动端/admin-tdesign.html?role=admin"
    }
  ],
  "comparisons": [
    {
      "id": "admin-tree-1",
      "code": "1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转管理（大模块总览）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 轮转工作台",
          "src": "admin-chaiyiming/pc/rot-01-wb-overview.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学活动弹窗",
          "src": "admin-chaiyiming/mobile/16-info-teaching-activity.png"
        }
      ],
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "现已有真实教学活动列表/签到/请假登记/提醒未出科/提醒未达标；缺轮转安排(除请假)、考核管理、导师分配、结业办理、基地标准。",
      "alignDetail": {
        "detailChecklist": "展开下方 1.1~1.6 逐 Tab、逐按钮、逐弹窗决策移动端是否需要保留具体小功能（如催办提醒、请假登记、发起院级活动等）",
        "subPageStatus": "PC 6个菜单含9个子Tab",
        "subModalStatus": "PC 45+ 弹窗与抽屉",
        "funcDiff": "PC 含 6 个菜单/50+ 原子子功能；移动端几乎空白（仅教学活动为假 Toast 弹窗）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10 过程考核 / 13 轮转管理 / 17 责任导师"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "重排班/配置留PC，移动端可按需挑出「催办提醒、出科/结业审批、请假、发起活动」等原子项"
      }
    },
    {
      "id": "admin-tree-1-1",
      "code": "1.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转管理 - 轮转工作台（及轮转进度/要求配置）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 轮转工作台",
          "src": "admin-chaiyiming/pc/rot-01-wb-overview.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "Toast拦截：openFeature(\"轮转看板与预警\")(L43988)早退提示回PC，遮蔽L44254。",
      "alignDetail": {
        "detailChecklist": "PC 含轮转概览(3主题)+数据导出+轮转进度+轮转要求配置；移动端无",
        "subPageStatus": "轮转概览/数据导出/轮转进度/轮转要求配置",
        "subModalStatus": "10个下钻抽屉与批量提醒弹窗",
        "funcDiff": "PC 含轮转概览(3主题)+数据导出+轮转进度+轮转要求配置；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.9 轮转手册统计与设置"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "看板与配置留PC，批量催办提醒可评估移动端"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "funcDiff": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "fieldDiff": "无跨模块顶栏 Tab，按钮对齐 PC（查看详情 / 批量提醒未出科 / 批量提醒教秘）",
        "mockDiff": "直连 shared/data/rotations.js 实时计算"
      }
    },
    {
      "id": "admin-tree-1-1-1",
      "code": "1.1.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 轮转与出科看板（基地KPI/分布图/各科进度/考核质量）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 轮转与出科看板",
          "src": "admin-chaiyiming/pc/rot-01-wb-overview.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "admin端无独立入口（仅1-1-2提醒未出科与1-1-4提醒未达标已实装）。",
      "alignDetail": {
        "detailChecklist": "展示在培/在科/实出/待出科/待补考/合格率及多图表下钻（reasonDrawer/qualityDeptDrawer/passRateDrawer/studentDrawer）",
        "subPageStatus": "支持点击科室下钻 L3 单科视图",
        "subModalStatus": "待出科原因抽屉/合格率明细抽屉/学员成绩与轮转手册抽屉",
        "funcDiff": "展示在培/在科/实出/待出科/待补考/合格率及多图表下钻（reasonDrawer/qualityDeptDrawer/passRateDrawer/studentDrawer）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.9.3 数据统计 / 10.9.4 数据分析"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "核心KPI可做成移动端首页只读数字卡，大屏图表留PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "funcDiff": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "fieldDiff": "无跨模块顶栏 Tab，按钮对齐 PC（查看详情 / 批量提醒未出科 / 批量提醒教秘）",
        "mockDiff": "直连 shared/data/rotations.js 实时计算"
      }
    },
    {
      "id": "admin-tree-1-1-2",
      "code": "1.1.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转与出科 - 「批量提醒未出科」弹窗",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 批量提醒未出科弹窗",
          "src": "admin-chaiyiming/pc/rot-02-wb-batch-remind-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "一键向未按期出科学员及科室教秘发送催办提醒",
        "subPageStatus": "—",
        "subModalStatus": "batchRemindModal（确认发送提醒）",
        "funcDiff": "一键向未按期出科学员及科室教秘发送催办提醒",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "月底催办未出科属高频轻操作，适合在移动端保留一键提醒按钮"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "funcDiff": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "fieldDiff": "无跨模块顶栏 Tab，按钮对齐 PC（查看详情 / 批量提醒未出科 / 批量提醒教秘）",
        "mockDiff": "直连 shared/data/rotations.js 实时计算"
      }
    },
    {
      "id": "admin-tree-1-1-3",
      "code": "1.1.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 科室教学月报（含活动明细/360明细抽屉）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 科室教学月报",
          "src": "admin-chaiyiming/pc/rot-03-wb-teaching-monthly.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "admin端无独立入口（仅1-1-2提醒未出科与1-1-4提醒未达标已实装）。",
      "alignDetail": {
        "detailChecklist": "按月督导各科小讲课/查房/病例讨论/360达标情况，点击单元格下钻明细抽屉",
        "subPageStatus": "—",
        "subModalStatus": "deptActDrawer / dept360Drawer",
        "funcDiff": "按月督导各科小讲课/查房/病例讨论/360达标情况，点击单元格下钻明细抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "12.1 教学活动统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "多列月度督导宽表适合PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "funcDiff": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "fieldDiff": "无跨模块顶栏 Tab，按钮对齐 PC（查看详情 / 批量提醒未出科 / 批量提醒教秘）",
        "mockDiff": "直连 shared/data/rotations.js 实时计算"
      }
    },
    {
      "id": "admin-tree-1-1-4",
      "code": "1.1.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转工作台 - 科室教学月报 - 「批量提醒未达标」弹窗",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 批量提醒未达标弹窗",
          "src": "admin-chaiyiming/pc/rot-04-wb-teaching-remind-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "一键催办本月教学活动未达标科室",
        "subPageStatus": "—",
        "subModalStatus": "teachingRemindModal",
        "funcDiff": "一键催办本月教学活动未达标科室",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "轻量化督导催办，适合在移动端保留"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "funcDiff": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "fieldDiff": "无跨模块顶栏 Tab，按钮对齐 PC（查看详情 / 批量提醒未出科 / 批量提醒教秘）",
        "mockDiff": "直连 shared/data/rotations.js 实时计算"
      }
    },
    {
      "id": "admin-tree-1-1-5",
      "code": "1.1.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 教师工作量（含教师4维明细抽屉）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 教师工作量",
          "src": "admin-chaiyiming/pc/rot-05-wb-teacher-workload.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "admin端无独立入口（仅1-1-2提醒未出科与1-1-4提醒未达标已实装）。",
      "alignDetail": {
        "detailChecklist": "统计带教人数/责任导师人数/出科考官次数/教学活动次数，点击柱条看4Tab抽屉",
        "subPageStatus": "—",
        "subModalStatus": "teacherDrawer（4个子Tab）",
        "funcDiff": "统计带教人数/责任导师人数/出科考官次数/教学活动次数，点击柱条看4Tab抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "15.2 带教绩效基础统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "多维排序宽表适合PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "funcDiff": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "fieldDiff": "无跨模块顶栏 Tab，按钮对齐 PC（查看详情 / 批量提醒未出科 / 批量提醒教秘）",
        "mockDiff": "直连 shared/data/rotations.js 实时计算"
      }
    },
    {
      "id": "admin-tree-1-1-6",
      "code": "1.1.6",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转工作台 - 数据导出 Tab（主题/板块/字段细选 + 批量成绩单PDF/Word/Excel）",
      "moduleType": "页面Tab",
      "pcScreenshots": [
        {
          "label": "PC 数据导出Tab",
          "src": "admin-chaiyiming/pc/rot-06-wb-export-tab.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "admin端无独立入口（仅1-1-2提醒未出科与1-1-4提醒未达标已实装）。",
      "alignDetail": {
        "detailChecklist": "自定义勾选导出字段、批量导出个人成绩单PDF/Word与Excel",
        "subPageStatus": "—",
        "subModalStatus": "字段细选展开面板 + 宽表预览",
        "funcDiff": "自定义勾选导出字段、批量导出个人成绩单PDF/Word与Excel",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "2.2.9 轮转生涯导出"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "批量报表与Word/Excel导出仅PC即可"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "funcDiff": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "fieldDiff": "无跨模块顶栏 Tab，按钮对齐 PC（查看详情 / 批量提醒未出科 / 批量提醒教秘）",
        "mockDiff": "直连 shared/data/rotations.js 实时计算"
      }
    },
    {
      "id": "admin-tree-1-1-7",
      "code": "1.1.7",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转进度（两基地筛选 + 查看学员轮转手册抽屉）",
      "moduleType": "二级子页 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转进度列表",
          "src": "admin-chaiyiming/pc/rot-07-progress-list.png"
        },
        {
          "label": "PC 轮转手册只读抽屉",
          "src": "admin-chaiyiming/pc/rot-08-progress-handbook-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "admin端无独立入口（仅1-1-2提醒未出科与1-1-4提醒未达标已实装）。",
      "alignDetail": {
        "detailChecklist": "按基地/招收年度/科室/状态检索学员轮转进度，点「详情」打开轮转手册抽屉",
        "subPageStatus": "—",
        "subModalStatus": "handbook-view-drawer（只读查看手册）",
        "funcDiff": "按基地/招收年度/科室/状态检索学员轮转进度，点「详情」打开轮转手册抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.9.3 轮转手册数据统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "全院学员大表检索留PC即可"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "funcDiff": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
        "fieldDiff": "无跨模块顶栏 Tab，按钮对齐 PC（查看详情 / 批量提醒未出科 / 批量提醒教秘）",
        "mockDiff": "直连 shared/data/rotations.js 实时计算"
      }
    },
    {
      "id": "admin-tree-1-1-8",
      "code": "1.1.8",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 教学活动类型字典（增删改）",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 教学活动类型字典",
          "src": "admin-chaiyiming/pc/rot-09-config-acttypes.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "admin端无独立入口（仅1-1-2提醒未出科与1-1-4提醒未达标已实装）。",
      "alignDetail": {
        "detailChecklist": "维护全院教学活动类型字典，支持新增/删除与保存校验",
        "subPageStatus": "—",
        "subModalStatus": "leaveGuard未保存离开弹窗",
        "funcDiff": "维护全院教学活动类型字典，支持新增/删除与保存校验",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "3.4 基本信息设置"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "后台字典配置仅PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "admin-tree-1-1-9",
      "code": "1.1.9",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 教学活动审核策略",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 教学活动审核策略",
          "src": "admin-chaiyiming/pc/rot-10-config-ctapolicy.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "admin端无独立入口（仅1-1-2提醒未出科与1-1-4提醒未达标已实装）。",
      "alignDetail": {
        "detailChecklist": "配置系统自动初筛预设与教学活动审核流规则",
        "subPageStatus": "—",
        "subModalStatus": "策略快捷预设",
        "funcDiff": "配置系统自动初筛预设与教学活动审核流规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "3.3 流程配置"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "后台策略配置仅PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "admin-tree-1-1-10",
      "code": "1.1.10",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 基地培养标准（轮转通用要求 / 出科考核要求 / 科室专项培养指标）",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 基地轮转通用要求",
          "src": "admin-chaiyiming/pc/rot-11-config-common.png"
        },
        {
          "label": "PC 出科考核要求",
          "src": "admin-chaiyiming/pc/rot-12-config-exit.png"
        },
        {
          "label": "PC 科室专项培养指标",
          "src": "admin-chaiyiming/pc/rot-13-config-dept.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "配置儿科/儿外科大病历、小结、教学活动、出科前置条件、补考规则及各科病种/技能/手术/抢救指标（含Excel导入抽屉）",
      "alignDetail": {
        "detailChecklist": "配置儿科/儿外科大病历、小结、教学活动、出科前置条件、补考规则及各科病种/技能/手术/抢救指标（含Excel导入抽屉）",
        "subPageStatus": "—",
        "subModalStatus": "importVisible导入预览抽屉",
        "funcDiff": "配置儿科/儿外科大病历、小结、教学活动、出科前置条件、补考规则及各科病种/技能/手术/抢救指标（含Excel导入抽屉）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.9.1 轮转手册基础设置 / 10.14.1 出科考核基础设置"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "复杂国标培养方案配置仅PC"
      }
    },
    {
      "id": "admin-tree-1-2",
      "code": "1.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转管理 - 轮转安排（甘特图排班与科室负荷）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 学员排班甘特图",
          "src": "admin-chaiyiming/pc/rot-14-sched-gantt.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
        "subPageStatus": "学员排班 / 科室排班",
        "subModalStatus": "22个抽屉与弹窗",
        "funcDiff": "PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "13 轮转管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "甘特图排班留PC，「异常提醒」「请假登记」可按需放移动端"
      }
    },
    {
      "id": "admin-tree-1-2-1",
      "code": "1.2.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转安排 - 学员排班甘特图 & 批量调整弹窗",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学员排班甘特图",
          "src": "admin-chaiyiming/pc/rot-14-sched-gantt.png"
        },
        {
          "label": "PC 批量调整弹窗",
          "src": "admin-chaiyiming/pc/rot-16-sched-batch-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
      "alignDetail": {
        "detailChecklist": "36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
        "subPageStatus": "—",
        "subModalStatus": "chooseVisible（批量调整/手动排班）+ manualVisible（手动安排轮转）",
        "funcDiff": "36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "13.2 轮转计划"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "甘特图拖拽属典型桌面重交互，仅PC"
      }
    },
    {
      "id": "admin-tree-1-2-2",
      "code": "1.2.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转安排 - 「异常提醒」抽屉（科室人员不足 / 学员时长不足）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 异常提醒抽屉",
          "src": "admin-chaiyiming/pc/rot-15-sched-issue-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
      "alignDetail": {
        "detailChecklist": "按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
        "subPageStatus": "—",
        "subModalStatus": "issueDrawer（2个Tab）",
        "funcDiff": "按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "排班异常预警推送到移动端查看很有价值"
      }
    },
    {
      "id": "admin-tree-1-2-3",
      "code": "1.2.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转安排 - 「开始排班 → AI 排班」抽屉（配置与方案Diff预览）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC AI排班抽屉",
          "src": "admin-chaiyiming/pc/rot-17-sched-ai-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
      "alignDetail": {
        "detailChecklist": "两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
        "subPageStatus": "—",
        "subModalStatus": "aiDrawer + previewIssueVisible + previewDiffVisible",
        "funcDiff": "两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "13.2 轮转计划"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "AI 排班与方案比对仅PC"
      }
    },
    {
      "id": "admin-tree-1-2-4",
      "code": "1.2.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转安排 - 「开始排班 → 导入 Excel」抽屉（下载模板与导入）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC Excel排班导入抽屉",
          "src": "admin-chaiyiming/pc/rot-18-sched-import-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
      "alignDetail": {
        "detailChecklist": "下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
        "subPageStatus": "—",
        "subModalStatus": "importDrawer + rosterDrawer",
        "funcDiff": "下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "13.2 轮转计划导入"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "Excel 文件导入仅PC"
      }
    },
    {
      "id": "admin-tree-1-2-5",
      "code": "1.2.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转安排 - 「更多功能 → 规则设置」抽屉（科室容量/阶段/常驻顺延规则）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转规则设置抽屉",
          "src": "admin-chaiyiming/pc/rot-19-sched-rule-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "配置轮转科室月容量、阶段、例外与顺延规则",
      "alignDetail": {
        "detailChecklist": "配置轮转科室月容量、阶段、例外与顺延规则",
        "subPageStatus": "—",
        "subModalStatus": "ruleDrawer + batchCapVisible + picker弹窗",
        "funcDiff": "配置轮转科室月容量、阶段、例外与顺延规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "13.1 轮转模板"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "复杂规则配置仅PC"
      }
    },
    {
      "id": "admin-tree-1-2-6",
      "code": "1.2.6",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转安排 - 「更多功能 → 请假登记」抽屉（写入轮转顺延计划）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 请假登记抽屉",
          "src": "admin-chaiyiming/pc/rot-20-sched-leave-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】独立全屏「请假登记」页，按钮对齐 PC pages/轮转安排（+ 新增登记 / 取消 / 登记并写入计划）",
      "alignDetail": {
        "detailChecklist": "登记学员长假/产假/病假及 OA 编号，自动写入轮转顺延计划",
        "subPageStatus": "—",
        "subModalStatus": "leaveDrawer",
        "funcDiff": "登记学员长假/产假/病假及 OA 编号，自动写入轮转顺延计划",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "14.4 请假管理 / 14.6 请假列表"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "手机端随时登记或审批请假并联动轮转顺延非常实用"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「请假登记」页，按钮对齐 PC pages/轮转安排（+ 新增登记 / 取消 / 登记并写入计划）",
        "funcDiff": "【已双端对齐】独立全屏「请假登记」页，按钮对齐 PC pages/轮转安排（+ 新增登记 / 取消 / 登记并写入计划）",
        "fieldDiff": "字段与按钮 100% 对齐 PC 请假登记抽屉",
        "mockDiff": "双端共用 shared/js/rotation-leave-store.js"
      }
    },
    {
      "id": "admin-tree-1-2-7",
      "code": "1.2.7",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转安排 - 「发布轮转计划 / 发布记录 / 历年记录」抽屉",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 发布记录抽屉",
          "src": "admin-chaiyiming/pc/rot-21-sched-record-drawer.png"
        },
        {
          "label": "PC 历年轮转记录抽屉",
          "src": "admin-chaiyiming/pc/rot-22-sched-history-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
      "alignDetail": {
        "detailChecklist": "核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
        "subPageStatus": "—",
        "subModalStatus": "publishVisible + publishDiffVisible + recordVisible + historyVisible",
        "funcDiff": "核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "13.2 轮转计划"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "正式发布与历年归档仅PC"
      }
    },
    {
      "id": "admin-tree-1-2-8",
      "code": "1.2.8",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转安排 - 科室排班视图（月度负荷 / 人员对调 / 机动学员名单）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 科室排班视图",
          "src": "admin-chaiyiming/pc/rot-23-sched-dept-view.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
      "alignDetail": {
        "detailChecklist": "按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
        "subPageStatus": "—",
        "subModalStatus": "deptMonthVisible + swapDrawerVisible + floatListDrawerVisible",
        "funcDiff": "按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "13.3 轮转计划（科室端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "宽矩阵负荷与对调仅PC"
      }
    },
    {
      "id": "admin-tree-1-3",
      "code": "1.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转管理 - 教学活动（全院活动督导与院级活动发起）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 教学活动列表",
          "src": "admin-chaiyiming/pc/rot-25-act-list.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学活动（仅Toast）",
          "src": "admin-chaiyiming/mobile/16-info-teaching-activity.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 含列表/热力图/签到管理/发起院级活动/台账导出；移动端仅为假 Toast 列表弹窗",
      "alignDetail": {
        "detailChecklist": "PC 含列表/热力图/签到管理/发起院级活动/台账导出；移动端仅为假 Toast 列表弹窗",
        "subPageStatus": "列表 / 热力图 / 签到管理 / 发起页 / 详情页",
        "subModalStatus": "12个抽屉与弹窗",
        "funcDiff": "PC 含列表/热力图/签到管理/发起院级活动/台账导出；移动端仅为假 Toast 列表弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "12.1 教学活动 / 12.6 院级活动"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端需替换假Toast，保留「看今日活动/查签到/发起院级活动」"
      }
    },
    {
      "id": "admin-tree-1-3-1",
      "code": "1.3.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "教学活动 - 列表视图与活动详情页（含资料预览/随堂测验答卷）",
      "moduleType": "页面Tab / 三级子页",
      "pcScreenshots": [
        {
          "label": "PC 教学活动列表",
          "src": "admin-chaiyiming/pc/rot-25-act-list.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学活动（仅Toast）",
          "src": "admin-chaiyiming/mobile/16-info-teaching-activity.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 支持跨基地筛选与进入活动详情页查看资料/考勤/测验答卷；移动端无详情页且按钮全假 Toast",
      "alignDetail": {
        "detailChecklist": "PC 支持跨基地筛选与进入活动详情页查看资料/考勤/测验答卷；移动端无详情页且按钮全假 Toast",
        "subPageStatus": "detail详情页",
        "subModalStatus": "filePreviewVisible / quizResultsDrawerVisible / certModalVisible",
        "funcDiff": "PC 支持跨基地筛选与进入活动详情页查看资料/考勤/测验答卷；移动端无详情页且按钮全假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "12.1 教学活动"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "领导/管理员随时手机查活动详情与考勤属高频刚需"
      },
      "pcScreenshotsToday": [
        {
          "label": "教学活动列表",
          "src": "admin-chaiyiming/pc/09-teaching-activity.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "教学活动列表",
          "src": "admin-chaiyiming/mobile/07-teaching-activity.jpg"
        }
      ]
    },
    {
      "id": "admin-tree-1-3-2",
      "code": "1.3.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "教学活动 - 「发起院级活动」表单页（含引用资源库/批量粘贴名单）",
      "moduleType": "主要功能按钮 / 三级子页",
      "pcScreenshots": [
        {
          "label": "PC 发起院级活动表单页",
          "src": "admin-chaiyiming/pc/rot-31-act-create-page.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "住培管理员可发起跨基地院级教学活动，配置主讲人、资料链接、参训名单与随堂测验",
        "subPageStatus": "—",
        "subModalStatus": "linkModalVisible / resourcePickerVisible / batchPasteStudentsVisible",
        "funcDiff": "住培管理员可发起跨基地院级教学活动，配置主讲人、资料链接、参训名单与随堂测验",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "12.6 院级活动"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端可保留轻量发起院级活动入口"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "admin-tree-1-3-3",
      "code": "1.3.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "教学活动 - 「导出迎检台账」弹窗（含 A4 横向打印预览）",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 导出迎检台账弹窗",
          "src": "admin-chaiyiming/pc/rot-26-act-ledger-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "showAdminActivityPopup无导出迎检台账功能。",
      "alignDetail": {
        "detailChecklist": "按住培迎检标准导出教学活动台账并支持 A4 横向打印预览",
        "subPageStatus": "—",
        "subModalStatus": "ledgerExportModalVisible + ledgerPrintPreviewVisible",
        "funcDiff": "按住培迎检标准导出教学活动台账并支持 A4 横向打印预览",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "12.1 教学活动导出"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "迎检台账打印与导出仅PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "admin-tree-1-3-4",
      "code": "1.3.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "教学活动 - 「热力图」视图（含次数达标要求与单元格下钻抽屉）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 教学活动热力图",
          "src": "admin-chaiyiming/pc/rot-27-act-heatmap.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "showAdminActivityPopup无热力图视图。",
      "alignDetail": {
        "detailChecklist": "按科室×活动类型热力图监控开展频次，支持点击下钻明细与查看达标规则",
        "subPageStatus": "—",
        "subModalStatus": "heatDrilldownVisible + mergedRuleVisible",
        "funcDiff": "按科室×活动类型热力图监控开展频次，支持点击下钻明细与查看达标规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "大屏矩阵热力图仅PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "admin-tree-1-3-5",
      "code": "1.3.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "教学活动 - 「签到管理」视图与「配置签到时间」弹窗（支持批量配置）",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 签到管理视图",
          "src": "admin-chaiyiming/pc/rot-29-act-signin-mgmt.png"
        },
        {
          "label": "PC 配置签到时间弹窗",
          "src": "admin-chaiyiming/pc/rot-30-act-signin-config-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "统一监控全院活动签到窗状态，单场或批量配置开放/截止签到时间及临时关闭",
        "subPageStatus": "—",
        "subModalStatus": "signConfigModalVisible",
        "funcDiff": "统一监控全院活动签到窗状态，单场或批量配置开放/截止签到时间及临时关闭",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "14.1 考勤签到 / 14.2 出示二维码"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "现场临时调整签到时间窗或提前关闭签到非常契合移动端"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "admin-tree-1-4",
      "code": "1.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转管理 - 考核管理（入基地/日常/出科/年度 4 类考核）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 入基地技能考",
          "src": "admin-chaiyiming/pc/rot-32-exam-entry.png"
        },
        {
          "label": "PC 出科考核",
          "src": "admin-chaiyiming/pc/rot-37-exam-exit.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 含 4 个一级考核页签及全套建考/成绩/补考抽屉；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含 4 个一级考核页签及全套建考/成绩/补考抽屉；移动端无",
        "subPageStatus": "入基地技能考 / 日常考核 / 出科考核 / 年度考核",
        "subModalStatus": "10+ 抽屉与弹窗",
        "funcDiff": "PC 含 4 个一级考核页签及全套建考/成绩/补考抽屉；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.13 日常考核 / 10.14 出科考核 / 7.1 考试管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "考核统筹与成绩汇总留PC，移动端可按需留只读预警"
      }
    },
    {
      "id": "admin-tree-1-4-1",
      "code": "1.4.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "考核管理 - 入基地技能考（列表 + 新建考试抽屉 + 成绩汇总抽屉）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 入基地技能考列表",
          "src": "admin-chaiyiming/pc/rot-32-exam-entry.png"
        },
        {
          "label": "PC 新建考试抽屉",
          "src": "admin-chaiyiming/pc/rot-33-exam-entry-create-drawer.png"
        },
        {
          "label": "PC 成绩汇总抽屉",
          "src": "admin-chaiyiming/pc/rot-34-exam-entry-score-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
      "alignDetail": {
        "detailChecklist": "发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
        "subPageStatus": "—",
        "subModalStatus": "createVisible（分步建考抽屉）+ scoreVisible（成绩汇总抽屉）",
        "funcDiff": "发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "一年一次集中建考与考官编排，仅PC"
      }
    },
    {
      "id": "admin-tree-1-4-2",
      "code": "1.4.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "考核管理 - 日常考核（预警监控 + 考核明细抽屉 + 大病历评分/照片弹窗）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 日常考核列表",
          "src": "admin-chaiyiming/pc/rot-35-exam-daily.png"
        },
        {
          "label": "PC 日常考核明细抽屉",
          "src": "admin-chaiyiming/pc/rot-36-exam-daily-detail-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
      "alignDetail": {
        "detailChecklist": "监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
        "subPageStatus": "—",
        "subModalStatus": "detailVisible + hbEvalVisible + hbPhotoVisible",
        "funcDiff": "监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.13 日常考核 / 10.11 大病历上传"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "过程抽检大表与文档阅览仅PC"
      }
    },
    {
      "id": "admin-tree-1-4-3",
      "code": "1.4.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "考核管理 - 出科考核（6 状态子Tab + 详情抽屉 + 批量成绩单PDF/Word导出）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 出科考核列表",
          "src": "admin-chaiyiming/pc/rot-37-exam-exit.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "住培管理员以全院只读督导视角查看未发布/已发布/待提交/已提交/待补考/基地复核 6 状态并批量导出个人成绩单",
      "alignDetail": {
        "detailChecklist": "住培管理员以全院只读督导视角查看未发布/已发布/待提交/已提交/待补考/基地复核 6 状态并批量导出个人成绩单",
        "subPageStatus": "—",
        "subModalStatus": "ExitDetailDrawer + 临床操作评分表原图/表单弹窗",
        "funcDiff": "住培管理员以全院只读督导视角查看未发布/已发布/待提交/已提交/待补考/基地复核 6 状态并批量导出个人成绩单",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.14 出科考核"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "全院出科督导与批量导出成绩单仅PC"
      }
    },
    {
      "id": "admin-tree-1-4-4",
      "code": "1.4.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "考核管理 - 年度考核（理论上传导入 / OSCE成绩 / 课程终结性 / 规则设置）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 年度考核",
          "src": "admin-chaiyiming/pc/rot-39-exam-annual.png"
        },
        {
          "label": "PC 上传理论成绩抽屉",
          "src": "admin-chaiyiming/pc/rot-40-exam-annual-upload-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
      "alignDetail": {
        "detailChecklist": "分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
        "subPageStatus": "—",
        "subModalStatus": "theory_import抽屉 + import_detail + osceScoreDrawer + courseScoreDrawer",
        "funcDiff": "分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "7.1 考试管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "年度理论导入与成绩核验仅PC"
      }
    },
    {
      "id": "admin-tree-1-4-5",
      "code": "1.4.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "考核管理 - 年度考核 - 「年度补考」子视图（登记理论补考 / 批量发起OSCE补考）",
      "moduleType": "页面子Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 年度补考子视图",
          "src": "admin-chaiyiming/pc/rot-41-exam-annual-makeup.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
      "alignDetail": {
        "detailChecklist": "集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
        "subPageStatus": "—",
        "subModalStatus": "annualMakeupEdit登记理论补考弹窗",
        "funcDiff": "集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "5.4 补考"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "补考批量组织仅PC"
      }
    },
    {
      "id": "admin-tree-1-5",
      "code": "1.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转管理 - 责任导师分配（双选统筹与台账）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 责任导师-学员视角",
          "src": "admin-chaiyiming/pc/rot-42-mentor-student-view.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
        "subPageStatus": "学员视角 / 教师视角",
        "subModalStatus": "10个抽屉与弹窗",
        "funcDiff": "PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "17 责任导师"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "年度集中双选与大表调配留PC，催办通知可按需移动端"
      }
    },
    {
      "id": "admin-tree-1-5-1",
      "code": "1.5.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "责任导师分配 - 学员视角（未绑定/已绑定筛选 + 分配/更换/解绑/电子协议弹窗）",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学员视角列表",
          "src": "admin-chaiyiming/pc/rot-42-mentor-student-view.png"
        },
        {
          "label": "PC 分配/更换导师弹窗",
          "src": "admin-chaiyiming/pc/rot-45-mentor-bind-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
      "alignDetail": {
        "detailChecklist": "开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
        "subPageStatus": "—",
        "subModalStatus": "bindVisible / transferModalVisible / unbindModalVisible / agrModal / mutualStartVisible",
        "funcDiff": "开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "17.1 师生互选 / 17.6 责任导师列表"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "批量调配与协议管理仅PC"
      }
    },
    {
      "id": "admin-tree-1-5-2",
      "code": "1.5.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "责任导师分配 - 「协议与变更台账」抽屉 & 「带教人数设置」抽屉",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 协议与变更台账抽屉",
          "src": "admin-chaiyiming/pc/rot-43-mentor-ledger-drawer.png"
        },
        {
          "label": "PC 带教人数设置抽屉",
          "src": "admin-chaiyiming/pc/rot-44-mentor-quota-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
      "alignDetail": {
        "detailChecklist": "追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
        "subPageStatus": "—",
        "subModalStatus": "ledgerVisible（2Tab）+ respSettingsVisible",
        "funcDiff": "追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "17.6 责任导师列表"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "名额策略与台账导出仅PC"
      }
    },
    {
      "id": "admin-tree-1-5-3",
      "code": "1.5.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "责任导师分配 - 教师视角（带教负荷统计 + 导师档案抽屉 + 导出CSV）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 教师视角列表",
          "src": "admin-chaiyiming/pc/rot-46-mentor-teacher-view.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
      "alignDetail": {
        "detailChecklist": "按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
        "subPageStatus": "—",
        "subModalStatus": "mentor-profile-drawer",
        "funcDiff": "按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "17.6 责任导师列表"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "统计表导出仅PC"
      }
    },
    {
      "id": "admin-tree-1-6",
      "code": "1.6",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "轮转管理 - 结业办理（结业核验与终审签批）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 结业信息列表",
          "src": "admin-chaiyiming/pc/rot-47-grad-list.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
        "subPageStatus": "结业信息列表",
        "subModalStatus": "结业申请审核抽屉 / 轮转生涯全息档案抽屉",
        "funcDiff": "PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.16 结业申请（管理端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "大表导出留PC，单人结业申请终审可评估移动端待办"
      }
    },
    {
      "id": "admin-tree-1-6-1",
      "code": "1.6.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "结业办理 - 结业列表、卡点内联标注、批量确认结业与导出名单",
      "moduleType": "页面主视图 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 结业信息列表",
          "src": "admin-chaiyiming/pc/rot-47-grad-list.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
      "alignDetail": {
        "detailChecklist": "按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
        "subPageStatus": "—",
        "subModalStatus": "Modal.confirm批量确认对话框",
        "funcDiff": "按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.16 结业申请"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "年度集中结业导出上报仅PC"
      }
    },
    {
      "id": "admin-tree-1-6-2",
      "code": "1.6.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "结业办理 - 「轮转生涯」全息档案抽屉 & 「审核」结业申请终审抽屉",
      "moduleType": "行操作按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转生涯全息档案抽屉",
          "src": "admin-chaiyiming/pc/rot-48-grad-career-drawer.png"
        },
        {
          "label": "PC 结业申请审核抽屉",
          "src": "admin-chaiyiming/pc/rot-49-grad-audit-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
      "alignDetail": {
        "detailChecklist": "调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
        "subPageStatus": "—",
        "subModalStatus": "轮转生涯抽屉 + 结业申请审核抽屉",
        "funcDiff": "调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.16 结业申请 / 2.2.9 轮转生涯导出"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "结业终审可纳入移动端领导待办审批，便于出差签批"
      }
    },
    {
      "id": "admin-tree-2",
      "code": "2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "课程管理（大模块总览）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 课程工作台",
          "src": "admin-chaiyiming/pc/course-01-wb-overview.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端待办课程审批",
          "src": "admin-chaiyiming/mobile/06-popup-transaction-detail.png"
        }
      ],
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "现课程审核、收集教师可授课时间、报名名单提醒（开课提醒设置）可用；其余均仅PC有或Toast拦截。",
      "alignDetail": {
        "detailChecklist": "展开下方 2.1~2.5 逐 Tab、逐按钮决策（重点看 2.5.1.2/2.5.1.3 教师可授课时间收集表单发放！）",
        "subPageStatus": "PC 5个菜单含10+子Tab与二级编辑页",
        "subModalStatus": "PC 60+ 抽屉与弹窗",
        "funcDiff": "PC 含 5 个菜单/50+ 原子子功能；移动端仅课程审核审批可用，课程开发/池/实施/排课/报名全为假 Toast 面板",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "8 资源管理 / 12 培训管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "生产/排课大后台留PC，移动端重点保留「课程审核」「教师可授课时间表单发放/提醒」「报名名单查看」等原子项"
      }
    },
    {
      "id": "admin-tree-2-1",
      "code": "2.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "课程管理 - 课程工作台（数据概览 + 年度课程计划）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 课程工作台数据概览",
          "src": "admin-chaiyiming/pc/course-01-wb-overview.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 含「课程数据概览」与「年度课程计划」2 大 Tab（Shadow DOM），移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含「课程数据概览」与「年度课程计划」2 大 Tab（Shadow DOM），移动端无",
        "subPageStatus": "课程数据概览 / 年度课程计划 / 群体大纲配置L2页",
        "subModalStatus": "配置展示内容 / 新建群体 / 批量装配大纲 / 正式下发弹窗",
        "funcDiff": "PC 含「课程数据概览」与「年度课程计划」2 大 Tab（Shadow DOM），移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "5 任务管理 / 6 学习统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "大盘图表与年度大纲装配仅PC"
      }
    },
    {
      "id": "admin-tree-2-1-1",
      "code": "2.1.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "课程工作台 - 课程数据概览（KPI卡片/趋势/科室贡献/教师授课/热力图 + 配置展示内容）",
      "moduleType": "页面Tab / Popover",
      "pcScreenshots": [
        {
          "label": "PC 课程数据概览",
          "src": "admin-chaiyiming/pc/course-01-wb-overview.png"
        },
        {
          "label": "PC 配置展示内容弹窗",
          "src": "admin-chaiyiming/pc/course-02-wb-config-popover.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "支持年份切换、自定义增删 KPI 卡片与分区显隐、导出统计明细、点击热力图弹出活动列表 Dialog",
      "alignDetail": {
        "detailChecklist": "支持年份切换、自定义增删 KPI 卡片与分区显隐、导出统计明细、点击热力图弹出活动列表 Dialog",
        "subPageStatus": "—",
        "subModalStatus": "config-panel配置面板 + activity-detail-dialog弹窗",
        "funcDiff": "支持年份切换、自定义增删 KPI 卡片与分区显隐、导出统计明细、点击热力图弹出活动列表 Dialog",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "6 学习统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "多图大盘留PC"
      }
    },
    {
      "id": "admin-tree-2-1-2",
      "code": "2.1.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "课程工作台 - 年度课程计划（群体列表 / 新建群体 / L2大纲装配与正式下发）",
      "moduleType": "页面Tab / 二级子页 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 年度课程计划列表",
          "src": "admin-chaiyiming/pc/course-03-wb-annual-list.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "维护各培养对象群体，进入 L2 详情批量从学员/师资课程池装配必修/选修大纲并正式下发学员",
      "alignDetail": {
        "detailChecklist": "维护各培养对象群体，进入 L2 详情批量从学员/师资课程池装配必修/选修大纲并正式下发学员",
        "subPageStatus": "L2 年度课程计划配置详情页",
        "subModalStatus": "新建/编辑群体Modal + 批量装配大纲Drawer + 确认正式下发Modal",
        "funcDiff": "维护各培养对象群体，进入 L2 详情批量从学员/师资课程池装配必修/选修大纲并正式下发学员",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "5.2 新建任务"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "年度培养大纲装配属低频重配置，仅PC"
      }
    },
    {
      "id": "admin-tree-2-2",
      "code": "2.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "课程管理 - 技能中心课程（开发 / 审核 / 课程池 / 实施）",
      "moduleType": "二级菜单（4 子Tab）",
      "pcScreenshots": [
        {
          "label": "PC 课程开发列表",
          "src": "admin-chaiyiming/pc/course-07-dev-list.png"
        },
        {
          "label": "PC 课程审核列表",
          "src": "admin-chaiyiming/pc/course-11-audit-list.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端待办课程审核",
          "src": "admin-chaiyiming/mobile/06-popup-transaction-detail.png"
        },
        {
          "label": "移动端课程开发假面板",
          "src": "admin-chaiyiming/mobile/17-info-course-dev.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 4 大全生命周期 Tab；移动端仅「课程审核」待办可用，开发/池/实施 3 个面板按钮全为假 Toast",
      "alignDetail": {
        "detailChecklist": "PC 4 大全生命周期 Tab；移动端仅「课程审核」待办可用，开发/池/实施 3 个面板按钮全为假 Toast",
        "subPageStatus": "课程开发 / 课程审核 / 课程池 / 课程实施",
        "subModalStatus": "35+ 抽屉与弹窗",
        "funcDiff": "PC 4 大全生命周期 Tab；移动端仅「课程审核」待办可用，开发/池/实施 3 个面板按钮全为假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "12 培训管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "仅保留移动端「课程审核」与「实施进度查看/发通知」，裁撤假Toast面板"
      }
    },
    {
      "id": "admin-tree-2-2-1",
      "code": "2.2.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "技能中心课程 - 课程开发（列表/单次与专项切换 + 创建专项 + AI教案/常规建课编辑器 + 转为常规课）",
      "moduleType": "页面Tab / 二级编辑器",
      "pcScreenshots": [
        {
          "label": "PC 课程开发列表",
          "src": "admin-chaiyiming/pc/course-07-dev-list.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端课程开发（仅Toast/回PC）",
          "src": "admin-chaiyiming/mobile/17-info-course-dev.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "Toast拦截：openFeature(\"课程开发\")(L43947)早退提示前往PC端操作。",
      "alignDetail": {
        "detailChecklist": "PC 含完整单次/专项课程列表、AI 教案生成、全功能教案编辑器（6大分区+资料/作业/考评抽屉）、一键转为常规课；移动端仅假 Toast「提醒返修」「附件摘要」",
        "subPageStatus": "start建课引导页 / editor教案编辑器 / review提交审核页",
        "subModalStatus": "15个编辑抽屉 + 15个弹窗",
        "funcDiff": "PC 含完整单次/专项课程列表、AI 教案生成、全功能教案编辑器（6大分区+资料/作业/考评抽屉）、一键转为常规课；移动端仅假 Toast「提醒返修」「附件摘要」",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "富文本教案与专项课程编排纯属 PC 生产工具，移动端直接移除假面板"
      }
    },
    {
      "id": "admin-tree-2-2-2",
      "code": "2.2.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "技能中心课程 - 课程审核（待审列表 + 初审/复审工作台 + 评为示范教案/下架/提醒）",
      "moduleType": "页面Tab / 二级审核页",
      "pcScreenshots": [
        {
          "label": "PC 课程审核列表",
          "src": "admin-chaiyiming/pc/course-11-audit-list.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端待办审批详情弹窗",
          "src": "admin-chaiyiming/mobile/06-popup-transaction-detail.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】独立全屏「课程审核」页，PC 状态胶囊（全部/待审核/审核通过/已退回/已下架）+ 列表行按钮（初审/复审/查看/提醒/下架/撤销下架）→ 全屏「课程审核详情」（初审通过/初审不通过/复审通过/复审不通过）",
      "alignDetail": {
        "detailChecklist": "PC 含完整教案预览、AI 核验、初审质量核验弹窗、复审评为示范教案与下架；移动端待办支持轻量通过/驳回",
        "subPageStatus": "L2-02 课程审核工作台",
        "subModalStatus": "课程审核预览Drawer / 科室初审核验Modal / 下架Modal / 提醒Modal",
        "funcDiff": "PC 含完整教案预览、AI 核验、初审质量核验弹窗、复审评为示范教案与下架；移动端待办支持轻量通过/驳回",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.1 待办事宜 / 4.4 审核管理-APP端/微信端"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端保留轻量审核（看摘要+通过/驳回+意见），完整核验留PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「课程审核」页，PC 状态胶囊（全部/待审核/审核通过/已退回/已下架）+ 列表行按钮（初审/复审/查看/提醒/下架/撤销下架）→ 全屏「课程审核详情」（初审通过/初审不通过/复审通过/复审不通过）",
        "funcDiff": "【已双端对齐】独立全屏「课程审核」页，PC 状态胶囊（全部/待审核/审核通过/已退回/已下架）+ 列表行按钮（初审/复审/查看/提醒/下架/撤销下架）→ 全屏「课程审核详情」（初审通过/初审不通过/复审通过/复审不通过）",
        "fieldDiff": "100% 对齐 PC pages/课程审核/page.js 原文按钮与二级详情页",
        "mockDiff": "直连 shared/data/courses.js（schedulingCourses & onlineCourseRuns）"
      },
      "pcScreenshotsToday": [
        {
          "label": "课程审核",
          "src": "admin-chaiyiming/pc/03-course-review.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "课程审核",
          "src": "admin-chaiyiming/mobile/04-course-review.jpg"
        }
      ]
    },
    {
      "id": "admin-tree-2-2-3",
      "code": "2.2.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "技能中心课程 - 课程池（学员/师资双池 + 导入/导出Excel + 标签运营与师资组抽屉）",
      "moduleType": "页面Tab / 抽屉弹窗",
      "pcScreenshots": [
        {
          "label": "PC 课程池列表",
          "src": "admin-chaiyiming/pc/course-13-pool-list.png"
        },
        {
          "label": "PC 导入课程弹窗",
          "src": "admin-chaiyiming/pc/course-14-pool-import-modal.png"
        },
        {
          "label": "PC 导出课程弹窗",
          "src": "admin-chaiyiming/pc/course-15-pool-export-modal.png"
        },
        {
          "label": "PC 详情与标签运营抽屉",
          "src": "admin-chaiyiming/pc/course-16-pool-detail-drawer.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端课程池（仅Toast/回PC）",
          "src": "admin-chaiyiming/mobile/18-info-course-pool.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "不在admin.apps且无院级课程池入口。",
      "alignDetail": {
        "detailChecklist": "PC 支持双池筛选、Excel 批量导入导出、精品课标签运营、师资组维护与版本对比；移动端仅假 Toast「只读详情」「PC维护」",
        "subPageStatus": "—",
        "subModalStatus": "标签运营Drawer / 入池版本记录Modal / 导入Modal / 导出Modal / 下架Modal",
        "funcDiff": "PC 支持双池筛选、Excel 批量导入导出、精品课标签运营、师资组维护与版本对比；移动端仅假 Toast「只读详情」「PC维护」",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "课程池批量维护与标签治理仅PC，移动端裁撤假面板"
      }
    },
    {
      "id": "admin-tree-2-2-4",
      "code": "2.2.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "技能中心课程 - 课程实施（列表/课表视图 + 批量发放证书 + L2实施详情5Tab）",
      "moduleType": "页面Tab / 二级详情页",
      "pcScreenshots": [
        {
          "label": "PC 课程实施列表",
          "src": "admin-chaiyiming/pc/course-17-impl-list.png"
        },
        {
          "label": "PC 批量证书管理",
          "src": "admin-chaiyiming/pc/course-18-impl-bulk-cert.png"
        },
        {
          "label": "PC 课程实施详情页",
          "src": "admin-chaiyiming/pc/course-19-impl-detail.png"
        },
        {
          "label": "PC 详情-学习进度Tab",
          "src": "admin-chaiyiming/pc/course-21-impl-detail-progress.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端课程实施（仅Toast）",
          "src": "admin-chaiyiming/mobile/13-info-course-impl.png"
        },
        {
          "label": "移动端证书发放（仅Toast）",
          "src": "admin-chaiyiming/mobile/19-info-cert-issue.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "不在admin.apps且无院级课程实施入口。",
      "alignDetail": {
        "detailChecklist": "PC 含实施列表/课表视图、批量发证、归档，点入 L2 详情含课程信息/课程任务/学习进度/讨论区/评价反馈 5 Tab 及 15+ 抽屉弹窗；移动端两面板均纯 Toast",
        "subPageStatus": "L2 课程实施详情（5子Tab）",
        "subModalStatus": "批量证书/发通知/开课日志/补录学员/提交成绩/失分分析等15+弹窗",
        "funcDiff": "PC 含实施列表/课表视图、批量发证、归档，点入 L2 详情含课程信息/课程任务/学习进度/讨论区/评价反馈 5 Tab 及 15+ 抽屉弹窗；移动端两面板均纯 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "12 培训管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "重度学情分析与发证留PC；若移动端保留仅做「开课通知」与「进度只读查看」"
      }
    },
    {
      "id": "admin-tree-2-3",
      "code": "2.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "课程管理 - 线上课程（管理 / 审核 / 统计 / 新建录播直播专项）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 线上课程管理",
          "src": "admin-chaiyiming/pc/course-23-online-mgmt.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 含管理、审核、统计分析二级页及新建录播/直播/专项课程；移动端管理端无",
      "alignDetail": {
        "detailChecklist": "PC 含管理、审核、统计分析二级页及新建录播/直播/专项课程；移动端管理端无",
        "subPageStatus": "管理 / 审核 / 统计分析 / 新建编辑 / 详情 / 海报",
        "subModalStatus": "新建专项/标签运营/视频审核/名单下钻/视频弹题等",
        "funcDiff": "PC 含管理、审核、统计分析二级页及新建录播/直播/专项课程；移动端管理端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "8.2 视频资源 / 9 题目管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "录播建课与统计留PC，线上课程审核可合入移动端统一待办"
      }
    },
    {
      "id": "admin-tree-2-3-1",
      "code": "2.3.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "线上课程 - 线上课程管理（科室筛选 / 标签运营 / 详情与海报 / 新建录播直播专项）",
      "moduleType": "页面Tab / 二级子页",
      "pcScreenshots": [
        {
          "label": "PC 线上课程管理",
          "src": "admin-chaiyiming/pc/course-23-online-mgmt.png"
        },
        {
          "label": "PC 新建专项课程弹窗",
          "src": "admin-chaiyiming/pc/course-26-online-package-modal.png"
        },
        {
          "label": "PC 新建录播课程页",
          "src": "admin-chaiyiming/pc/course-27-online-creator.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "管理全院录播/直播/专项线上课，支持标签运营、设为官网精选、生成海报及完整建课编辑器（含视频弹题/测验/作业）",
      "alignDetail": {
        "detailChecklist": "管理全院录播/直播/专项线上课，支持标签运营、设为官网精选、生成海报及完整建课编辑器（含视频弹题/测验/作业）",
        "subPageStatus": "create建课页 / detail详情页 / poster海报页",
        "subModalStatus": "createPackageModalVisible / tagEditorVisible / 视频弹题Drawer",
        "funcDiff": "管理全院录播/直播/专项线上课，支持标签运营、设为官网精选、生成海报及完整建课编辑器（含视频弹题/测验/作业）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "8.2 视频资源 / 9.1-9.4 视频文档音频"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "视频上传与弹题编排纯属 PC 操作"
      }
    },
    {
      "id": "admin-tree-2-3-2",
      "code": "2.3.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "线上课程 - 线上课程审核（初审 / 复审 / 视频审核弹窗 / 下架）",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 线上课程审核Tab",
          "src": "admin-chaiyiming/pc/course-24-online-audit.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】独立全屏「课程审核」页，PC 状态胶囊（全部/待审核/审核通过/已退回/已下架）+ 列表行按钮（初审/复审/查看/提醒/下架/撤销下架）→ 全屏「课程审核详情」（初审通过/初审不通过/复审通过/复审不通过）",
      "alignDetail": {
        "detailChecklist": "审核教师提交的录播/直播课程，支持视频预览弹窗、科室初审核验与下架",
        "subPageStatus": "—",
        "subModalStatus": "videoModalVisible / archiveModalVisible / remindModalVisible / deptAuditModalVisible",
        "funcDiff": "审核教师提交的录播/直播课程，支持视频预览弹窗、科室初审核验与下架",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.4 审核管理-APP端/微信端"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "建议将线上课程审核待办同步接入移动端待办流"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「课程审核」页，PC 状态胶囊（全部/待审核/审核通过/已退回/已下架）+ 列表行按钮（初审/复审/查看/提醒/下架/撤销下架）→ 全屏「课程审核详情」（初审通过/初审不通过/复审通过/复审不通过）",
        "funcDiff": "【已双端对齐】独立全屏「课程审核」页，PC 状态胶囊（全部/待审核/审核通过/已退回/已下架）+ 列表行按钮（初审/复审/查看/提醒/下架/撤销下架）→ 全屏「课程审核详情」（初审通过/初审不通过/复审通过/复审不通过）",
        "fieldDiff": "100% 对齐 PC pages/课程审核/page.js 原文按钮与二级详情页",
        "mockDiff": "直连 shared/data/courses.js（schedulingCourses & onlineCourseRuns）"
      }
    },
    {
      "id": "admin-tree-2-3-3",
      "code": "2.3.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "线上课程 - 「统计分析」二级页（课程统计明细 / 学员明细 / 名单下钻弹窗）",
      "moduleType": "主要功能按钮 / 二级子页",
      "pcScreenshots": [
        {
          "label": "PC 线上课程统计二级页",
          "src": "admin-chaiyiming/pc/course-25-online-stats.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "统计各线上课播放与完课率，点击「名单下钻」弹窗查看学习人员达标清单",
      "alignDetail": {
        "detailChecklist": "统计各线上课播放与完课率，点击「名单下钻」弹窗查看学习人员达标清单",
        "subPageStatus": "—",
        "subModalStatus": "studentModalVisible（学习人员达标清单）",
        "funcDiff": "统计各线上课播放与完课率，点击「名单下钻」弹窗查看学习人员达标清单",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "6 学习统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "明细统计与导出仅PC"
      }
    },
    {
      "id": "admin-tree-2-4",
      "code": "2.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "课程管理 - 临床思维课程（KPI概览 / 学员名单抽屉 / 成绩复盘弹窗）",
      "moduleType": "二级菜单 / 抽屉弹窗",
      "pcScreenshots": [
        {
          "label": "PC 临床思维课程列表",
          "src": "admin-chaiyiming/pc/course-28-clinical-list.png"
        },
        {
          "label": "PC 学员名单抽屉",
          "src": "admin-chaiyiming/pc/course-29-clinical-roster-drawer.png"
        },
        {
          "label": "PC 成绩复盘详情弹窗",
          "src": "admin-chaiyiming/pc/course-30-clinical-report-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "展示思维课程 KPI、按培养身份/科室筛选，支持「模拟外部回传」「进入外部平台管理端」，点行开学员名单抽屉与成绩复盘弹窗",
      "alignDetail": {
        "detailChecklist": "展示思维课程 KPI、按培养身份/科室筛选，支持「模拟外部回传」「进入外部平台管理端」，点行开学员名单抽屉与成绩复盘弹窗",
        "subPageStatus": "—",
        "subModalStatus": "courseDrawerVisible（学员名单）+ reportModalVisible（成绩复盘详情）",
        "funcDiff": "展示思维课程 KPI、按培养身份/科室筛选，支持「模拟外部回传」「进入外部平台管理端」，点行开学员名单抽屉与成绩复盘弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "外链第三方管理后台与复盘报表仅PC即可"
      }
    },
    {
      "id": "admin-tree-2-5",
      "code": "2.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "课程管理 - 排课与报名（技能中心课程）",
      "moduleType": "二级菜单（2 子Tab）",
      "pcScreenshots": [
        {
          "label": "PC 排课管理首页",
          "src": "admin-chaiyiming/pc/course-31-sched-home.png"
        },
        {
          "label": "PC 报名管理列表",
          "src": "admin-chaiyiming/pc/course-40-enroll-mgmt.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端排课假面板",
          "src": "admin-chaiyiming/mobile/15-info-course-schedule.png"
        },
        {
          "label": "移动端报名假面板",
          "src": "admin-chaiyiming/mobile/14-info-course-enroll.png"
        }
      ],
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "旧假Toast面板(admin-tdesign-app.js)已下线；现仅实装「收集教师可授课时间」与「报名名单提醒（开课提醒设置）」。",
      "alignDetail": {
        "detailChecklist": "大模块整体偏 PC 重交互，但展开下方原子项可精准勾选「教师可授课时间表单发放」「催办教师确认」「查看报名名单」等需要在移动端落地的小功能！",
        "subPageStatus": "排课管理（3步L2工作流） / 报名管理",
        "subModalStatus": "30+ 抽屉与弹窗",
        "funcDiff": "PC 含排课管理（3步工作流+20+抽屉弹窗）与报名管理（8个抽屉弹窗）；移动端两面板按钮全为假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "12.9 约课管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "大模块留PC，重点把「教师可授课时间表单发放/催办」「课次催办」「报名名单查阅」抽出来做移动端真功能"
      }
    },
    {
      "id": "admin-tree-2-5-1",
      "code": "2.5.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课与报名 - 排课管理（计划首页与 3 步排课工作流）",
      "moduleType": "页面Tab",
      "pcScreenshots": [
        {
          "label": "PC 排课计划首页",
          "src": "admin-chaiyiming/pc/course-31-sched-home.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端排课假面板",
          "src": "admin-chaiyiming/mobile/15-info-course-schedule.png"
        }
      ],
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "仅「收集教师可授课时间」已双端打通；排课计划/准备/可视化排课/审核确认/报名设置仅PC有。",
      "alignDetail": {
        "detailChecklist": "包含新建/编辑/归档计划、两套教师可授课时间收集、3 步排课（准备→可视化排课→审核确认）",
        "subPageStatus": "L1计划首页 → L2三步工作流",
        "subModalStatus": "24个抽屉与弹窗",
        "funcDiff": "包含新建/编辑/归档计划、两套教师可授课时间收集、3 步排课（准备→可视化排课→审核确认）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "12.9 约课管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "可视化拖拽留PC，其中「教师可授课时间表单发放」「催办教师确认」强烈建议移动端有"
      }
    },
    {
      "id": "admin-tree-2-5-1-1",
      "code": "2.5.1.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课管理 - 排课计划列表与「+ 新建排课计划 / 添加导入课程」抽屉",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 排课计划首页",
          "src": "admin-chaiyiming/pc/course-31-sched-home.png"
        },
        {
          "label": "PC 添加/导入课程抽屉",
          "src": "admin-chaiyiming/pc/course-34-sched-new-plan-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "支持从课程池导入、历史排课复用、上传本地课表，管理计划编辑/归档/恢复/删除及资源需求确认",
      "alignDetail": {
        "detailChecklist": "支持从课程池导入、历史排课复用、上传本地课表，管理计划编辑/归档/恢复/删除及资源需求确认",
        "subPageStatus": "—",
        "subModalStatus": "scheduleCreateVisible（3Tab导入）+ planInfoVisible（全屏编辑）+ planManagerVisible",
        "funcDiff": "支持从课程池导入、历史排课复用、上传本地课表，管理计划编辑/归档/恢复/删除及资源需求确认",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "建计划与导入课程池仅PC"
      }
    },
    {
      "id": "admin-tree-2-5-1-2",
      "code": "2.5.1.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课管理 - 「收集全部教师可授课时间」抽屉（课程池维度二维表）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 收集全部教师可授课时间抽屉",
          "src": "admin-chaiyiming/pc/course-32-sched-global-teacher-time.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "排课首页顶栏入口：按课程×教师二维表查看全院教师可授课/不可授课时间，支持一键提醒、模板下载/上传与标签录入",
        "subPageStatus": "—",
        "subModalStatus": "globalTeacherTimeVisible（含一键提醒/通知教师填写/确认更新）",
        "funcDiff": "排课首页顶栏入口：按课程×教师二维表查看全院教师可授课/不可授课时间，支持一键提醒、模板下载/上传与标签录入",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "二维表汇总在PC看，但「一键提醒/发起收集」非常建议移动端有"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
        "fieldDiff": "0 跨模块 Tab，按钮 100% 对齐 PC pages/排课与报名/page.js",
        "mockDiff": "直连 CoursesData.schedulingCourses(24) & schedulingTeachers(12)"
      }
    },
    {
      "id": "admin-tree-2-5-1-3",
      "code": "2.5.1.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课管理 - 「通知教师填写可授课时间」表单发放弹窗（含教师端填写预览与再次提醒）",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 通知教师填写可授课时间弹窗",
          "src": "admin-chaiyiming/pc/course-33-sched-notify-teacher-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "向本学年授课教师一键发放「教师可授课时间收集表单」、追踪填写进度并针对未填教师再次催办（含教师端填写抽屉预览）",
        "subPageStatus": "—",
        "subModalStatus": "availabilityNoticeVisible（发放表单弹窗）+ availabilityPreviewVisible（教师端填写预览抽屉）",
        "funcDiff": "向本学年授课教师一键发放「教师可授课时间收集表单」、追踪填写进度并针对未填教师再次催办（含教师端填写抽屉预览）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "★ 核心高频场景：管理员在手机端一键发放/催办教师授课时间表单、教师直接在手机填报，强烈建议双端打通！"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
        "fieldDiff": "0 跨模块 Tab，按钮 100% 对齐 PC pages/排课与报名/page.js",
        "mockDiff": "直连 CoursesData.schedulingCourses(24) & schedulingTeachers(12)"
      }
    },
    {
      "id": "admin-tree-2-5-1-4",
      "code": "2.5.1.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课管理 - 步骤1「排课准备」（筛选/批量改开班频次/应修名单/课程排课配置抽屉）",
      "moduleType": "二级步骤页 / 抽屉弹窗",
      "pcScreenshots": [
        {
          "label": "PC 步骤1：排课准备",
          "src": "admin-chaiyiming/pc/course-35-sched-step1-prep.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "核定每门课单班容量、开班频次、应修学员名单与排课前置条件",
      "alignDetail": {
        "detailChecklist": "核定每门课单班容量、开班频次、应修学员名单与排课前置条件",
        "subPageStatus": "—",
        "subModalStatus": "planDetailVisible（课程排课配置抽屉）+ planRosterVisible（应修名单弹窗）",
        "funcDiff": "核定每门课单班容量、开班频次、应修学员名单与排课前置条件",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "批量容量核算与参数准备仅PC"
      }
    },
    {
      "id": "admin-tree-2-5-1-5",
      "code": "2.5.1.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课管理 - 步骤1「教师可授课时间」抽屉（当前排课计划维度）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 排课准备（含教师可授课时间按钮）",
          "src": "admin-chaiyiming/pc/course-35-sched-step1-prep.png"
        },
        {
          "label": "PC 通知教师填写弹窗",
          "src": "admin-chaiyiming/pc/course-33-sched-notify-teacher-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "针对当前排课计划涉及的课程与教师查看填报进度、行内添加课程/教师及通知填写",
        "subPageStatus": "—",
        "subModalStatus": "teacherTimeVisible（嵌入 prefill-teacher-time.js）",
        "funcDiff": "针对当前排课计划涉及的课程与教师查看填报进度、行内添加课程/教师及通知填写",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "查看未填教师进度并一键催办适合移动端"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「收集教师可授课时间」（确认发送通知 / 再次向全部教师发送）与「报名名单提醒」（开课提醒设置）两个独立全屏入口",
        "fieldDiff": "0 跨模块 Tab，按钮 100% 对齐 PC pages/排课与报名/page.js",
        "mockDiff": "直连 CoursesData.schedulingCourses(24) & schedulingTeachers(12)"
      }
    },
    {
      "id": "admin-tree-2-5-1-6",
      "code": "2.5.1.6",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课管理 - 步骤2「可视化排课」（拖拽日历 + AI 自动排课 + 冲突核验 + 排课规则）",
      "moduleType": "二级步骤页 / 抽屉弹窗",
      "pcScreenshots": [
        {
          "label": "PC 步骤2：可视化排课",
          "src": "admin-chaiyiming/pc/course-37-sched-step2-visual.png"
        },
        {
          "label": "PC AI自动排课抽屉",
          "src": "admin-chaiyiming/pc/course-38-sched-ai-auto-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "左侧待排/已排池拖拽至月历/年历，支持 AI 自动排课、场地/教师冲突核验抽屉、排课规则设置弹窗",
      "alignDetail": {
        "detailChecklist": "左侧待排/已排池拖拽至月历/年历，支持 AI 自动排课、场地/教师冲突核验抽屉、排课规则设置弹窗",
        "subPageStatus": "—",
        "subModalStatus": "aiDrawerVisible / conflictCheckDrawerVisible / scheduleModal / rulesModal",
        "funcDiff": "左侧待排/已排池拖拽至月历/年历，支持 AI 自动排课、场地/教师冲突核验抽屉、排课规则设置弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "12.9 约课管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "月历/年历拖拽排课与冲突求解纯属 PC 重交互"
      }
    },
    {
      "id": "admin-tree-2-5-1-7",
      "code": "2.5.1.7",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课管理 - 步骤3「审核与确认」（状态流转 / 催办教师 / 代确认 / 改期 / 取消 / 导出课表）",
      "moduleType": "二级步骤页 / 抽屉弹窗",
      "pcScreenshots": [
        {
          "label": "PC 步骤3：审核与确认",
          "src": "admin-chaiyiming/pc/course-39-sched-step3-review.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端排课假面板（提醒教师仅Toast）",
          "src": "admin-chaiyiming/mobile/15-info-course-schedule.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "tdesign-app.js已无「提醒教师」假Toast或步骤3审核确认UI。",
      "alignDetail": {
        "detailChecklist": "PC 支持课次流转详情、批量推进、催办教师确认、代确认、修改/取消场次及导出课表分享；移动端「提醒教师」仅假 Toast",
        "subPageStatus": "—",
        "subModalStatus": "sessionFlowVisible / bulkGroupVisible / proxyConfirmVisible / draftDetailVisible / exportVisible",
        "funcDiff": "PC 支持课次流转详情、批量推进、催办教师确认、代确认、修改/取消场次及导出课表分享；移动端「提醒教师」仅假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "「催办教师确认」「查看待确认课次」「分享课表」建议移动端真功能化"
      }
    },
    {
      "id": "admin-tree-2-5-1-8",
      "code": "2.5.1.8",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课管理 - 步骤3「报名设置」与「开启报名确认」抽屉（发布至选课中心）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 步骤3：审核与确认",
          "src": "admin-chaiyiming/pc/course-39-sched-step3-review.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "配置报名人数上下限、报名截止时间、最晚取消时间、候补开关，准入核验后一键发布至选课中心",
      "alignDetail": {
        "detailChecklist": "配置报名人数上下限、报名截止时间、最晚取消时间、候补开关，准入核验后一键发布至选课中心",
        "subPageStatus": "—",
        "subModalStatus": "draftConfirmDrawerVisible（报名设置）+ enableEnrollmentDrawerVisible（开启报名确认）",
        "funcDiff": "配置报名人数上下限、报名截止时间、最晚取消时间、候补开关，准入核验后一键发布至选课中心",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "12.9 约课管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "多字段报名规则配置与批量发布留PC"
      }
    },
    {
      "id": "admin-tree-2-5-2",
      "code": "2.5.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "排课与报名 - 报名管理（报名列表与审核统筹）",
      "moduleType": "页面Tab",
      "pcScreenshots": [
        {
          "label": "PC 报名管理列表",
          "src": "admin-chaiyiming/pc/course-40-enroll-mgmt.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端报名假面板",
          "src": "admin-chaiyiming/mobile/14-info-course-enroll.png"
        }
      ],
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "仅实装「报名名单提醒（开课提醒设置）」；无查看名单/导入/移除/取消统计/变动记录。",
      "alignDetail": {
        "detailChecklist": "PC 含报名列表、名单详情与导入、调教师/场地、取消统计、变动记录、开课提醒设置；移动端「查看名单」「提醒」全假 Toast",
        "subPageStatus": "报名管理主列表",
        "subModalStatus": "8个抽屉与弹窗",
        "funcDiff": "PC 含报名列表、名单详情与导入、调教师/场地、取消统计、变动记录、开课提醒设置；移动端「查看名单」「提醒」全假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "12.9 约课管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端保留「查看报名名单」「发送提醒」真功能，导入/统计留PC"
      },
      "pcScreenshotsToday": [
        {
          "label": "报名管理(PC)",
          "src": "admin-chaiyiming/pc/08-enroll-mgmt.jpg"
        }
      ]
    },
    {
      "id": "admin-tree-2-5-2-1",
      "code": "2.5.2.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "报名管理 - 「查看名单」报名详情抽屉（查看/导入/移除学员 + 调整教师场地与通知）",
      "moduleType": "行操作按钮 / 抽屉弹窗",
      "pcScreenshots": [
        {
          "label": "PC 报名管理列表",
          "src": "admin-chaiyiming/pc/course-40-enroll-mgmt.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端报名假面板（查看名单仅Toast）",
          "src": "admin-chaiyiming/mobile/14-info-course-enroll.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "tdesign-app.js已无「查看名单」按钮或详情抽屉。",
      "alignDetail": {
        "detailChecklist": "PC 点「查看名单」打开报名详情抽屉（可编辑授课教师/场地、Excel或文本导入名单、带理由移除学员并发送变更通知）；移动端点击「查看名单」仅弹假 Toast",
        "subPageStatus": "—",
        "subModalStatus": "registrationDetailVisible / adjustScheduleVisible / registrationNotifyModalVisible / removeStudentModalVisible",
        "funcDiff": "PC 点「查看名单」打开报名详情抽屉（可编辑授课教师/场地、Excel或文本导入名单、带理由移除学员并发送变更通知）；移动端点击「查看名单」仅弹假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "12.9 约课管理"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "开课前手机端随时查看报名名单和缺额提醒是高频需求，需把假Toast改为真名单页"
      }
    },
    {
      "id": "admin-tree-2-5-2-2",
      "code": "2.5.2.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "报名管理 - 「取消统计 / 报名变动记录 / 开课提醒设置」3 个工具栏抽屉",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 报名管理列表",
          "src": "admin-chaiyiming/pc/course-40-enroll-mgmt.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "报名名单提醒已提供真实开课提醒设置(L23063-23078)；仍缺取消统计与报名变动记录。",
      "alignDetail": {
        "detailChecklist": "统计开课取消与学员主动取消原因汇总、追溯报名变动日志、配置定时开课提醒规则",
        "subPageStatus": "—",
        "subModalStatus": "cancellationStatsVisible / enrollExceptionVisible / reminderDrawerVisible",
        "funcDiff": "统计开课取消与学员主动取消原因汇总、追溯报名变动日志、配置定时开课提醒规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "统计汇总与定时规则配置仅PC"
      }
    },
    {
      "id": "admin-tree-3",
      "code": "3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "菜单（院级工作台 / 数据汇总 / 教学日历）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 通用工作台",
          "src": "admin-chaiyiming/pc/01-workbench.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端首页",
          "src": "admin-chaiyiming/mobile/01-tab-home.png"
        },
        {
          "label": "移动端待办",
          "src": "admin-chaiyiming/mobile/02-tab-transactions.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】独立全屏「数据汇总」页，实时聚合 Rotations / CoursesData / SpaceData / MaterialDomainState / FdekCertificates 6 维指标",
      "alignDetail": {
        "detailChecklist": "PC 含 4 套并列工作台方案 + 数据汇总 + 教学日历；移动端为 3-Tab（首页/待办/我的）+ 全部服务工作台弹窗",
        "subPageStatus": "PC 6个菜单页 / 移动端 3 Tab",
        "subModalStatus": "移动端消息/待办详情/身份切换/异常上报弹窗",
        "funcDiff": "PC 含 4 套并列工作台方案 + 数据汇总 + 教学日历；移动端为 3-Tab（首页/待办/我的）+ 全部服务工作台弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4 审核管理 / 6 学习统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "收敛 PC 4套工作台为1套；移动端保留首页核心KPI+待办审批+消息"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「数据汇总」页，实时聚合 Rotations / CoursesData / SpaceData / MaterialDomainState / FdekCertificates 6 维指标",
        "funcDiff": "【已双端对齐】独立全屏「数据汇总」页，实时聚合 Rotations / CoursesData / SpaceData / MaterialDomainState / FdekCertificates 6 维指标",
        "fieldDiff": "无冗余顶栏 Tab，全屏 100dvh",
        "mockDiff": "100% 实时聚合 PC 共享数据源"
      }
    },
    {
      "id": "admin-tree-3-1",
      "code": "3.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "菜单 - 工作台（通用角色工作台：全局搜索⌘K / 待办与审批 / 本周日程 / 添加常用）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 通用工作台",
          "src": "admin-chaiyiming/pc/01-workbench.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端首页",
          "src": "admin-chaiyiming/mobile/01-tab-home.png"
        },
        {
          "label": "移动端待办事务",
          "src": "admin-chaiyiming/mobile/02-tab-transactions.png"
        },
        {
          "label": "移动端全部服务弹窗",
          "src": "admin-chaiyiming/mobile/04-popup-workbench.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 含全局搜索、待办与审批、本周教学日程、常用功能自定义与分组胶囊；移动端收口为 3-Tab 与全部服务弹窗（身份写死王院长）",
      "alignDetail": {
        "detailChecklist": "PC 含全局搜索、待办与审批、本周教学日程、常用功能自定义与分组胶囊；移动端收口为 3-Tab 与全部服务弹窗（身份写死王院长）",
        "subPageStatus": "—",
        "subModalStatus": "PC 添加常用弹窗 / 移动端全部服务与审批详情弹窗",
        "funcDiff": "PC 含全局搜索、待办与审批、本周教学日程、常用功能自定义与分组胶囊；移动端收口为 3-Tab 与全部服务弹窗（身份写死王院长）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.1-4.4 审核管理（含APP/微信端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "统一待办与快捷入口双端核心刚需"
      },
      "pcScreenshotsToday": [
        {
          "label": "住培管理员首页7+1",
          "src": "admin-chaiyiming/pc/01-home.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "住培管理员首页7+1",
          "src": "admin-chaiyiming/mobile/01-home.jpg"
        }
      ]
    },
    {
      "id": "admin-tree-3-2",
      "code": "3.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "菜单 - 柴老师工作台 / 新方案 / 新方案2（3 套实验工作台方案）",
      "moduleType": "二级菜单（3 页）",
      "pcScreenshots": [
        {
          "label": "PC 柴老师工作台",
          "src": "admin-chaiyiming/pc/02-chai-wb.png"
        },
        {
          "label": "PC 待办展开态",
          "src": "admin-chaiyiming/pc/rest-03-02-chaiwb-1.png"
        },
        {
          "label": "PC 新方案",
          "src": "admin-chaiyiming/pc/03-chai-wb-new.png"
        },
        {
          "label": "PC 新方案2",
          "src": "admin-chaiyiming/pc/04-chai-wb-new2.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "含同色小卡片/分组大卡片切换、自定义置顶、12 项实时预警指标卡（与「工作台」重复，建议收敛定稿唯一版本）",
      "alignDetail": {
        "detailChecklist": "含同色小卡片/分组大卡片切换、自定义置顶、12 项实时预警指标卡（与「工作台」重复，建议收敛定稿唯一版本）",
        "subPageStatus": "—",
        "subModalStatus": "自定义置顶弹窗",
        "funcDiff": "含同色小卡片/分组大卡片切换、自定义置顶、12 项实时预警指标卡（与「工作台」重复，建议收敛定稿唯一版本）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "可选",
        "dualEnd": "仅PC即可",
        "reason": "属于多版设计对比方案，交付前收敛为唯一工作台"
      }
    },
    {
      "id": "admin-tree-3-3",
      "code": "3.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "菜单 - 数据汇总（师资/学员/课程/评估/物资/空间 6 维大盘）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 数据汇总大盘",
          "src": "admin-chaiyiming/pc/05-data-summary.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】独立全屏「数据汇总」页，实时聚合 Rotations / CoursesData / SpaceData / MaterialDomainState / FdekCertificates 6 维指标",
      "alignDetail": {
        "detailChecklist": "全院 6 维核心数据统计汇总看板；移动端目前无独立数据汇总页",
        "subPageStatus": "6维汇总视角",
        "subModalStatus": "—",
        "funcDiff": "全院 6 维核心数据统计汇总看板；移动端目前无独立数据汇总页",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "6 学习统计 / 10.9.3 数据统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "复杂图表留PC，移动端首页保留6个核心数字卡供随时查阅"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「数据汇总」页，实时聚合 Rotations / CoursesData / SpaceData / MaterialDomainState / FdekCertificates 6 维指标",
        "funcDiff": "【已双端对齐】独立全屏「数据汇总」页，实时聚合 Rotations / CoursesData / SpaceData / MaterialDomainState / FdekCertificates 6 维指标",
        "fieldDiff": "无冗余顶栏 Tab，全屏 100dvh",
        "mockDiff": "100% 实时聚合 PC 共享数据源"
      }
    },
    {
      "id": "admin-tree-3-4",
      "code": "3.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "菜单 - 教学日历（日历月/周/议程三视图 + 科室矩阵视角 + 发布通知）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 教学日历",
          "src": "admin-chaiyiming/pc/06-calendar.png"
        },
        {
          "label": "PC 科室矩阵视角",
          "src": "admin-chaiyiming/pc/rest-03-06-cal-1.png"
        },
        {
          "label": "PC 周视图",
          "src": "admin-chaiyiming/pc/rest-03-06-cal-2.png"
        },
        {
          "label": "PC 议程视图",
          "src": "admin-chaiyiming/pc/rest-03-06-cal-3.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "状态变更（仅PC有→部分有）：移动端已升100dvh独立教学日历子系统（月/周/议程+3组筛选抽屉）；仅缺「科室矩阵」与「发布通知」。",
      "alignDetail": {
        "detailChecklist": "聚合全院课程/教学活动/考试评估，支持月/周/议程/科室矩阵 4 种视图、类型与对象筛选及「发布通知」",
        "subPageStatus": "教学日历 / 科室矩阵视角",
        "subModalStatus": "—",
        "funcDiff": "聚合全院课程/教学活动/考试评估，支持月/周/议程/科室矩阵 4 种视图、类型与对象筛选及「发布通知」",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "12.1 教学活动"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "全院多科室排期矩阵适合大屏PC"
      },
      "pcScreenshotsToday": [
        {
          "label": "教学日历子系统",
          "src": "admin-chaiyiming/pc/02-calendar.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "教学日历子系统",
          "src": "admin-chaiyiming/mobile/03-calendar.jpg"
        }
      ]
    },
    {
      "id": "admin-tree-3-5",
      "code": "3.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "菜单 - 移动端消息中心 & 异常上报（移动端专属快捷面板）",
      "moduleType": "弹窗面板（移动端）",
      "pcScreenshots": [],
      "mobileScreenshots": [
        {
          "label": "移动端消息中心",
          "src": "admin-chaiyiming/mobile/05-popup-messages.png"
        },
        {
          "label": "移动端异常上报（仅Toast）",
          "src": "admin-chaiyiming/mobile/20-info-abnormal-report.png"
        },
        {
          "label": "移动端身份切换",
          "src": "admin-chaiyiming/mobile/12-popup-personal-roles.png"
        }
      ],
      "alignStatus": "仅移动端有",
      "defaultKeepMobile": true,
      "alignSummary": "【已整改】已彻底删除 PC 不存在的「异常上报」，保留消息中心与身份切换",
      "alignDetail": {
        "detailChecklist": "移动端提供消息中心、身份切换与异常上报弹窗（异常上报提交仅 Toast 无落库）",
        "subPageStatus": "—",
        "subModalStatus": "showMessagesPanel / showPersonalRoles / showInfoPanel(异常上报)",
        "funcDiff": "移动端提供消息中心、身份切换与异常上报弹窗（异常上报提交仅 Toast 无落库）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "消息中心与身份切换必须保留；异常上报需接真实工单或移除"
      },
      "detail": {
        "detailChecklist": "【已整改】已彻底删除 PC 不存在的「异常上报」，保留消息中心与身份切换",
        "funcDiff": "【已整改】已彻底删除 PC 不存在的「异常上报」，保留消息中心与身份切换"
      }
    },
    {
      "id": "admin-tree-4",
      "code": "4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "空间管理（空间工作台 / 预约审批 / 空间资产 / 班牌管理）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 空间工作台",
          "src": "admin-chaiyiming/pc/18-space-wb.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端空间预约表单",
          "src": "admin-chaiyiming/mobile/09-popup-space-form.png"
        },
        {
          "label": "移动端远程门禁",
          "src": "admin-chaiyiming/mobile/11-popup-door-panel.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
      "alignDetail": {
        "detailChecklist": "PC 含 4 个完整页面；移动端仅空间预约表单与远程门禁面板（注：按组织架构图，本模块归属技能中心管理员，住培管理员默认建议不保留）",
        "subPageStatus": "PC 4页 / 移动端 2弹窗",
        "subModalStatus": "—",
        "funcDiff": "PC 含 4 个完整页面；移动端仅空间预约表单与远程门禁面板（注：按组织架构图，本模块归属技能中心管理员，住培管理员默认建议不保留）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有（归技能中心）",
        "dualEnd": "仅PC即可",
        "reason": "业务归属技能中心管理员，住培管理员端仅PC督导或移除"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "funcDiff": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "fieldDiff": "空间工作台/空间预约审批/空间资产管理/班牌管理/远程开门 5 个独立全屏入口，0 业务 Tab，按钮与 PC 一字不差",
        "mockDiff": "共用 shared/data/space-data.js + fdek_space_ops_v2 + fdek_remote_door_logs_v1"
      }
    },
    {
      "id": "admin-tree-4-1",
      "code": "4.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "空间管理 - 空间工作台（当前空间状态 / 空间使用分析 + 教学大屏 / 导出报表 / 快速预约）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 空间工作台",
          "src": "admin-chaiyiming/pc/18-space-wb.png"
        },
        {
          "label": "PC 快速预约弹窗",
          "src": "admin-chaiyiming/pc/rest-04-01-spacewb-2.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端空间预约表单",
          "src": "admin-chaiyiming/mobile/09-popup-space-form.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "已按9474c817从住培管理员admin.apps移除独立「空间工作台」（仅留高频审批）。",
      "alignDetail": {
        "detailChecklist": "按 3/4/5 楼查看 43 间教室实时占用、只看空闲、空间使用分析报表、教学大屏与快速预约",
        "subPageStatus": "当前空间状态 / 空间使用分析",
        "subModalStatus": "快速预约表单弹窗",
        "funcDiff": "按 3/4/5 楼查看 43 间教室实时占用、只看空闲、空间使用分析报表、教学大屏与快速预约",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "空间调度归技能中心管理员"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "funcDiff": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "fieldDiff": "空间工作台/空间预约审批/空间资产管理/班牌管理/远程开门 5 个独立全屏入口，0 业务 Tab，按钮与 PC 一字不差",
        "mockDiff": "共用 shared/data/space-data.js + fdek_space_ops_v2 + fdek_remote_door_logs_v1"
      }
    },
    {
      "id": "admin-tree-4-2",
      "code": "4.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "空间管理 - 空间预约审批（待处理/已通过/已驳回 + 审批与详情弹窗）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 空间预约审批",
          "src": "admin-chaiyiming/pc/19-space-approval.png"
        },
        {
          "label": "PC 审批操作",
          "src": "admin-chaiyiming/pc/rest-04-02-spaceapp-1.png"
        },
        {
          "label": "PC 查看详情",
          "src": "admin-chaiyiming/pc/rest-04-02-spaceapp-2.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端待办审批",
          "src": "admin-chaiyiming/mobile/06-popup-transaction-detail.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
      "alignDetail": {
        "detailChecklist": "审批全院场地预约申请，支持按状态筛选与查看详情；移动端收口在待办事务流",
        "subPageStatus": "—",
        "subModalStatus": "审批弹窗 / 查看详情抽屉",
        "funcDiff": "审批全院场地预约申请，支持按状态筛选与查看详情；移动端收口在待办事务流",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "可选",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "若住培管理员需参与终审，仅在移动端待办流保留轻量审批即可"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "funcDiff": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "fieldDiff": "空间工作台/空间预约审批/空间资产管理/班牌管理/远程开门 5 个独立全屏入口，0 业务 Tab，按钮与 PC 一字不差",
        "mockDiff": "共用 shared/data/space-data.js + fdek_space_ops_v2 + fdek_remote_door_logs_v1"
      },
      "pcScreenshotsToday": [
        {
          "label": "空间预约审批",
          "src": "admin-chaiyiming/pc/05-space-approval.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "空间预约审批",
          "src": "admin-chaiyiming/mobile/06-space-approval.jpg"
        }
      ]
    },
    {
      "id": "admin-tree-4-3",
      "code": "4.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "空间管理 - 空间资产管理（批量新增空间 / 新建空间 / 编辑档案 / 开放开关）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 空间资产管理",
          "src": "admin-chaiyiming/pc/20-space-assets.png"
        },
        {
          "label": "PC 批量新增空间",
          "src": "admin-chaiyiming/pc/rest-04-03-spaceasset-1.png"
        },
        {
          "label": "PC 编辑档案",
          "src": "admin-chaiyiming/pc/rest-04-03-spaceasset-4.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
      "alignDetail": {
        "detailChecklist": "维护楼层房间资产台账、批量新增房间、编辑空间档案与启停开放状态",
        "subPageStatus": "—",
        "subModalStatus": "批量新增空间 / 新建空间 / 编辑档案弹窗",
        "funcDiff": "维护楼层房间资产台账、批量新增房间、编辑空间档案与启停开放状态",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "资产台账配置仅PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "funcDiff": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "fieldDiff": "空间工作台/空间预约审批/空间资产管理/班牌管理/远程开门 5 个独立全屏入口，0 业务 Tab，按钮与 PC 一字不差",
        "mockDiff": "共用 shared/data/space-data.js + fdek_space_ops_v2 + fdek_remote_door_logs_v1"
      }
    },
    {
      "id": "admin-tree-4-4",
      "code": "4.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "空间管理 - 班牌管理（新建班牌 / 编辑配置）& 移动端远程门禁开门",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 班牌管理",
          "src": "admin-chaiyiming/pc/21-space-signage.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端远程门禁面板",
          "src": "admin-chaiyiming/mobile/11-popup-door-panel.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
      "alignDetail": {
        "detailChecklist": "PC 管理各楼层电子班牌终端配置；移动端提供远程门禁开门面板",
        "subPageStatus": "—",
        "subModalStatus": "PC 新建/编辑班牌；移动端 showDoorPanel",
        "funcDiff": "PC 管理各楼层电子班牌终端配置；移动端提供远程门禁开门面板",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "班牌配置仅PC；远程门禁应归技能中心管理员移动端"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "funcDiff": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "fieldDiff": "空间工作台/空间预约审批/空间资产管理/班牌管理/远程开门 5 个独立全屏入口，0 业务 Tab，按钮与 PC 一字不差",
        "mockDiff": "共用 shared/data/space-data.js + fdek_space_ops_v2 + fdek_remote_door_logs_v1"
      }
    },
    {
      "id": "admin-tree-5",
      "code": "5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "物资管理（工作台 / 使用归还 / 物资档案 / 维保 / 盘点）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 物资工作台",
          "src": "admin-chaiyiming/pc/22-mat-wb.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端物资借用/归还表单",
          "src": "admin-chaiyiming/mobile/10-popup-material-form.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
      "alignDetail": {
        "detailChecklist": "PC 含 5 页完整物资供应链；移动端仅有简化物资表单（注：按组织架构归技能中心沈老师及手持终端）",
        "subPageStatus": "PC 5页 / 移动端 1弹窗",
        "subModalStatus": "—",
        "funcDiff": "PC 含 5 页完整物资供应链；移动端仅有简化物资表单（注：按组织架构归技能中心沈老师及手持终端）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有（归技能中心）",
        "dualEnd": "仅PC即可",
        "reason": "归技能中心管理员及手持终端，住培管理员移动端不建议保留"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "funcDiff": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "fieldDiff": "全部字段、状态、按钮文案及二级操作页 100% 源自 PC 源码，0 自造词",
        "mockDiff": "共用 SpaceData.MATERIALS(16) + MaterialDomainState(86) + fdek_material_ops_v3"
      }
    },
    {
      "id": "admin-tree-5-1",
      "code": "5.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "物资管理 - 物资工作台（搜索⌘K / 年度物资 / 建单 / 准备 / 补货 / 维护）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 物资工作台",
          "src": "admin-chaiyiming/pc/22-mat-wb.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "已按9474c817从住培管理员admin.apps移除独立「物资工作台」。",
      "alignDetail": {
        "detailChecklist": "全院技能中心模型/设备/耗材运行态势、库存预警与快捷作业入口",
        "subPageStatus": "—",
        "subModalStatus": "年度物资/建单/补货",
        "funcDiff": "全院技能中心模型/设备/耗材运行态势、库存预警与快捷作业入口",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "归技能中心管理员"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "funcDiff": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "fieldDiff": "全部字段、状态、按钮文案及二级操作页 100% 源自 PC 源码，0 自造词",
        "mockDiff": "共用 SpaceData.MATERIALS(16) + MaterialDomainState(86) + fdek_material_ops_v3"
      }
    },
    {
      "id": "admin-tree-5-2",
      "code": "5.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "物资管理 - 物资使用与归还（教学使用 / 临时借用双Tab + 去准备 / 去核对 / 归还签收）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 物资使用与归还",
          "src": "admin-chaiyiming/pc/23-mat-usage.png"
        },
        {
          "label": "PC 教学使用/临时借用",
          "src": "admin-chaiyiming/pc/rest-05-02-matusage-2.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端物资借用表单",
          "src": "admin-chaiyiming/mobile/10-popup-material-form.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
      "alignDetail": {
        "detailChecklist": "跟踪待准备/待核对/待签收/已完成全流程，移动端提供轻量借还表单",
        "subPageStatus": "教学使用 / 临时借用",
        "subModalStatus": "—",
        "funcDiff": "跟踪待准备/待核对/待签收/已完成全流程，移动端提供轻量借还表单",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "现场备货与归还签收由技能中心移动端/手持终端承接"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "funcDiff": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "fieldDiff": "全部字段、状态、按钮文案及二级操作页 100% 源自 PC 源码，0 自造词",
        "mockDiff": "共用 SpaceData.MATERIALS(16) + MaterialDomainState(86) + fdek_material_ops_v3"
      }
    },
    {
      "id": "admin-tree-5-3",
      "code": "5.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "物资管理 - 物资档案（390项全量台账 / 5大分类 / 入库 / 导出RFID标签）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 物资档案",
          "src": "admin-chaiyiming/pc/24-mat-archive.png"
        },
        {
          "label": "PC 物资入库弹窗",
          "src": "admin-chaiyiming/pc/rest-05-03-matarch-2.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
      "alignDetail": {
        "detailChecklist": "管理模型/医疗设备/耗材/多媒体/其他设备全量档案、入库登记与 RFID 标签导出",
        "subPageStatus": "—",
        "subModalStatus": "入库弹窗",
        "funcDiff": "管理模型/医疗设备/耗材/多媒体/其他设备全量档案、入库登记与 RFID 标签导出",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "资产建档与RFID打印仅PC"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "funcDiff": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "fieldDiff": "全部字段、状态、按钮文案及二级操作页 100% 源自 PC 源码，0 自造词",
        "mockDiff": "共用 SpaceData.MATERIALS(16) + MaterialDomainState(86) + fdek_material_ops_v3"
      }
    },
    {
      "id": "admin-tree-5-4",
      "code": "5.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "物资管理 - 维保管理（维修管理 / 保养管理双Tab + 新建维修单 / 建单 / 详情 / 完成）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 维保管理",
          "src": "admin-chaiyiming/pc/25-mat-maint.png"
        },
        {
          "label": "PC 待报修筛选",
          "src": "admin-chaiyiming/pc/rest-05-04-matmaint-2.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
      "alignDetail": {
        "detailChecklist": "跟踪待报修/维修中/已维修状态及定期保养计划",
        "subPageStatus": "维修管理 / 保养管理",
        "subModalStatus": "新建维修单/详情",
        "funcDiff": "跟踪待报修/维修中/已维修状态及定期保养计划",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "归技能中心设备运维"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "funcDiff": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "fieldDiff": "全部字段、状态、按钮文案及二级操作页 100% 源自 PC 源码，0 自造词",
        "mockDiff": "共用 SpaceData.MATERIALS(16) + MaterialDomainState(86) + fdek_material_ops_v3"
      }
    },
    {
      "id": "admin-tree-5-5",
      "code": "5.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "物资管理 - 盘点管理（刷新结果 / 导出盘点结果 / 已盘到·未盘到·异常 / 详情）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 盘点管理",
          "src": "admin-chaiyiming/pc/26-mat-inventory.png"
        },
        {
          "label": "PC 盘点详情",
          "src": "admin-chaiyiming/pc/rest-05-05-matinv-3.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
      "alignDetail": {
        "detailChecklist": "与 RFID 手持终端联动查看盘点差异与导出盘点报告",
        "subPageStatus": "—",
        "subModalStatus": "盘点详情弹窗",
        "funcDiff": "与 RFID 手持终端联动查看盘点差异与导出盘点报告",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "盘点报表导出仅PC，现场扫码盘点用手持终端"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "funcDiff": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "fieldDiff": "全部字段、状态、按钮文案及二级操作页 100% 源自 PC 源码，0 自造词",
        "mockDiff": "共用 SpaceData.MATERIALS(16) + MaterialDomainState(86) + fdek_material_ops_v3"
      }
    },
    {
      "id": "admin-tree-6",
      "code": "6",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "教学资源库（全院云盘、资源浏览、上传与目录移动）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 教学资源库",
          "src": "admin-chaiyiming/pc/27-resource-lib.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学资源库面板",
          "src": "admin-chaiyiming/mobile/08-popup-resource-lib.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 为完整全院云盘与权限治理；移动端具备浏览、详情、新增表单与移动目录 3 个真实弹窗",
      "alignDetail": {
        "detailChecklist": "PC 为完整全院云盘与权限治理；移动端具备浏览、详情、新增表单与移动目录 3 个真实弹窗",
        "subPageStatus": "PC 完整云盘 / 移动端全屏面板",
        "subModalStatus": "移动端详情/新增/移动3个真实弹窗",
        "funcDiff": "PC 为完整全院云盘与权限治理；移动端具备浏览、详情、新增表单与移动目录 3 个真实弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "8.1 本院资源 / 8.4 本院资源"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端保留查阅与轻量审核，大文件批量治理留PC"
      }
    },
    {
      "id": "admin-tree-7",
      "code": "7",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "师生管理（师生工作台 / 师资 / 学员 / 成果 / 发证）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 师生工作台",
          "src": "admin-chaiyiming/pc/28-people-wb.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端证书发放（仅Toast）",
          "src": "admin-chaiyiming/mobile/19-info-cert-issue.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
      "alignDetail": {
        "detailChecklist": "PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
        "subPageStatus": "PC 5页",
        "subModalStatus": "PC 含导入/导出/审批/档案/模板等全套弹窗",
        "funcDiff": "PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "2.2 住院医师管理 / 2.3 住培员工管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "台账维护留PC，移动端仅保留「师资准入审批」「成果审批」2个原子待办"
      }
    },
    {
      "id": "admin-tree-7-1",
      "code": "7.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "师生管理 - 师生工作台（基地切换 / 排行榜·热力图 / 配置展示内容）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 师生工作台",
          "src": "admin-chaiyiming/pc/28-people-wb.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
      "alignDetail": {
        "detailChecklist": "按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
        "subPageStatus": "—",
        "subModalStatus": "配置展示内容面板",
        "funcDiff": "按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "大盘统计仅PC"
      }
    },
    {
      "id": "admin-tree-7-2",
      "code": "7.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "师生管理 - 师资管理（医师师资 + 批量导入 / 准入规则 / 遴选本院师资 / 审批详情；注：护理等4Tab待开发）",
      "moduleType": "二级菜单 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 师资管理",
          "src": "admin-chaiyiming/pc/29-faculty-mgmt.png"
        },
        {
          "label": "PC 师资审批详情",
          "src": "admin-chaiyiming/pc/rest-07-02-faculty-5.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】「师资准入审批」（列表行 审批详情/查看详情 → 全屏 申请审批详情：取消/驳回/通过）与「师资名册与档案」独立全屏入口",
      "alignDetail": {
        "detailChecklist": "管理本院/外院/国际师资与师资池、准入规则配置、待认定/待复核审批（护理/医技/行政/科研 4 Tab 标注「待开发」）",
        "subPageStatus": "医师师资（有效）+ 4个待开发Tab",
        "subModalStatus": "批量导入/准入规则/遴选/审批详情",
        "funcDiff": "管理本院/外院/国际师资与师资池、准入规则配置、待认定/待复核审批（护理/医技/行政/科研 4 Tab 标注「待开发」）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "2.3 住培员工管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "师资库配置留PC，师资准入终审可合入移动端待办"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】「师资准入审批」（列表行 审批详情/查看详情 → 全屏 申请审批详情：取消/驳回/通过）与「师资名册与档案」独立全屏入口",
        "funcDiff": "【已双端对齐】「师资准入审批」（列表行 审批详情/查看详情 → 全屏 申请审批详情：取消/驳回/通过）与「师资名册与档案」独立全屏入口",
        "fieldDiff": "100% 对齐 PC pages/师资管理/page.js 字段与按钮",
        "mockDiff": "同步 PC applications（王明哲/赵子涵/王静怡等）与 schedulingTeachers"
      }
    },
    {
      "id": "admin-tree-7-3",
      "code": "7.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "师生管理 - 学员管理（临床医学 / 住院医师 + 导入名单 / 导出名单 / 历史学员 / 个人档案）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学员管理",
          "src": "admin-chaiyiming/pc/30-student-mgmt.png"
        },
        {
          "label": "PC 导入住院医师名单",
          "src": "admin-chaiyiming/pc/rest-07-03-student-2.png"
        },
        {
          "label": "PC 导出名单",
          "src": "admin-chaiyiming/pc/rest-07-03-student-3.png"
        },
        {
          "label": "PC 查看档案",
          "src": "admin-chaiyiming/pc/rest-07-03-student-4.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
      "alignDetail": {
        "detailChecklist": "维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
        "subPageStatus": "—",
        "subModalStatus": "导入住院医师名单 / 导出名单 / 档案抽屉",
        "funcDiff": "维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "2.2 住院医师管理（含批量维护与导出）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "批量名单维护与导出仅PC"
      }
    },
    {
      "id": "admin-tree-7-4",
      "code": "7.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "师生管理 - 成果管理（待审批/已通过/已驳回 + 代申报 / 审批 / 详情 / 导出记录）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 成果管理",
          "src": "admin-chaiyiming/pc/31-achievement-mgmt.png"
        },
        {
          "label": "PC 已通过Tab",
          "src": "admin-chaiyiming/pc/rest-07-04-ach-2.png"
        },
        {
          "label": "PC 成果详情",
          "src": "admin-chaiyiming/pc/rest-07-04-ach-4.png"
        },
        {
          "label": "PC 导出记录",
          "src": "admin-chaiyiming/pc/rest-07-04-ach-5.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】独立全屏「成果管理」页，PC 筛选（全部/待审批/已通过/已驳回）+ 列表行（审批/详情）→ 全屏「成果详情与审批」（关闭/不予通过/审批通过）",
      "alignDetail": {
        "detailChecklist": "集中审核全院师生论文/课题/专利/获奖申报、支持代申报与导出成果台账",
        "subPageStatus": "—",
        "subModalStatus": "成果审批弹窗 / 详情抽屉 / 代申报弹窗",
        "funcDiff": "集中审核全院师生论文/课题/专利/获奖申报、支持代申报与导出成果台账",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "代申报与导出留PC，成果待审批条目建议接入移动端待办"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「成果管理」页，PC 筛选（全部/待审批/已通过/已驳回）+ 列表行（审批/详情）→ 全屏「成果详情与审批」（关闭/不予通过/审批通过）",
        "funcDiff": "【已双端对齐】独立全屏「成果管理」页，PC 筛选（全部/待审批/已通过/已驳回）+ 列表行（审批/详情）→ 全屏「成果详情与审批」（关闭/不予通过/审批通过）",
        "fieldDiff": "100% 对齐 PC pages/成果管理/page.js 12 条真实成果与按钮",
        "mockDiff": "共用 fdek_final_approval_v2"
      }
    },
    {
      "id": "admin-tree-7-5",
      "code": "7.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "师生管理 - 发证管理（证书管理 / 证书模板管理 + 证书发放 / 已发名册）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 发证管理",
          "src": "admin-chaiyiming/pc/32-cert-mgmt.png"
        },
        {
          "label": "PC 证书模板管理Tab",
          "src": "admin-chaiyiming/pc/rest-07-05-cert-3.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端证书发放（仅Toast）",
          "src": "admin-chaiyiming/mobile/19-info-cert-issue.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "Toast拦截：openFeature(\"发证管理\")(L43983)早退提示回PC，遮蔽L44258。",
      "alignDetail": {
        "detailChecklist": "PC 维护电子证书模板、批量发放与已发名册；移动端证书发放确认按钮仅假 Toast",
        "subPageStatus": "证书管理 / 证书模板管理",
        "subModalStatus": "—",
        "funcDiff": "PC 维护电子证书模板、批量发放与已发名册；移动端证书发放确认按钮仅假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "批量发证与模板设计仅PC，移动端裁撤假Toast面板"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「发证管理」页，直连 FdekCertificates.list（FDCH-2026-008821 等），支持「撤销证书」",
        "funcDiff": "【已双端对齐】独立全屏「发证管理」页，直连 FdekCertificates.list（FDCH-2026-008821 等），支持「撤销证书」",
        "fieldDiff": "字段与按钮对齐 PC pages/发证管理/page.js",
        "mockDiff": "共用 shared/data/certificates.js"
      },
      "pcScreenshotsToday": [
        {
          "label": "发证管理(PC)",
          "src": "admin-chaiyiming/pc/07-certificates.jpg"
        }
      ]
    },
    {
      "id": "admin-tree-8",
      "code": "8",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "题库与试卷（题库工作台 / 题库管理 / 试卷中心 / 题库设置 / 自适应学习）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 题库工作台",
          "src": "admin-chaiyiming/pc/33-qb-wb.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端题库只读",
          "src": "admin-chaiyiming/mobile/21-readonly-qbank.png"
        },
        {
          "label": "移动端试卷只读",
          "src": "admin-chaiyiming/mobile/22-readonly-papers.png"
        },
        {
          "label": "移动端自适应只读",
          "src": "admin-chaiyiming/mobile/23-readonly-adaptive.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
      "alignDetail": {
        "detailChecklist": "按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
        "subPageStatus": "PC 5页 / 移动端 3个 service-readonly 视图",
        "subModalStatus": "—",
        "funcDiff": "按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "7.1 考试管理 / 8.3 题库管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "完美契合「PC重生产+移动端看风控」分工"
      }
    },
    {
      "id": "admin-tree-8-1",
      "code": "8.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "题库与试卷 - 题库工作台 & 题库管理（3006题全院分布 / 两基地与科室下钻 / 终审与AI审题）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 题库工作台",
          "src": "admin-chaiyiming/pc/33-qb-wb.png"
        },
        {
          "label": "PC 题库管理",
          "src": "admin-chaiyiming/pc/34-qb-mgmt.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端题库只读摘要",
          "src": "admin-chaiyiming/mobile/21-readonly-qbank.png"
        }
      ],
      "alignStatus": "部分有",
      "defaultKeepMobile": true,
      "alignSummary": "⚠️ 点击无响应Bug：admin.apps已含「题库管理」，但openFeature(L43952)误写未绑定变量this.showOverlay=true，遮蔽L44199。",
      "alignDetail": {
        "detailChecklist": "PC 支持按儿科/儿外科及各科查看 3006 题、进入题库终审/导入/AI审题；移动端仅看题量与待审摘要",
        "subPageStatus": "—",
        "subModalStatus": "PC 审题/导入/AI审题；移动端无写操作",
        "funcDiff": "PC 支持按儿科/儿外科及各科查看 3006 题、进入题库终审/导入/AI审题；移动端仅看题量与待审摘要",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "8.3 题库管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "保留移动端只读风控摘要，审题操作留PC"
      },
      "pcScreenshotsToday": [
        {
          "label": "题库管理(PC)",
          "src": "admin-chaiyiming/pc/06-question-bank.jpg"
        }
      ]
    },
    {
      "id": "admin-tree-8-2",
      "code": "8.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "题库与试卷 - 试卷中心（草稿/已定稿/已归档 + 导入试卷 / 组卷 / 定稿 / 派生平行卷）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 试卷中心",
          "src": "admin-chaiyiming/pc/35-paper-center.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端试卷风险只读摘要",
          "src": "admin-chaiyiming/mobile/22-readonly-papers.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "Toast拦截：openFeature(\"试卷中心\")(L43978)早退提示回PC，遮蔽L44205。",
      "alignDetail": {
        "detailChecklist": "PC 支持智能组卷、导入试卷、定稿归档与派生平行卷；移动端仅看试卷风险等级与摘要",
        "subPageStatus": "—",
        "subModalStatus": "PC 组卷/导入/详情/派生平行卷",
        "funcDiff": "PC 支持智能组卷、导入试卷、定稿归档与派生平行卷；移动端仅看试卷风险等级与摘要",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "7.1 考试管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端只看风险摘要，严禁手机展开题干防泄密"
      }
    },
    {
      "id": "admin-tree-8-3",
      "code": "8.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "题库与试卷 - 题库设置（标签字典 / 组卷与考试规则 / 题型 / 胜任力 4 Tab）",
      "moduleType": "二级菜单（4 子Tab）",
      "pcScreenshots": [
        {
          "label": "PC 题库设置",
          "src": "admin-chaiyiming/pc/36-qb-settings.png"
        },
        {
          "label": "PC 题型配置Tab",
          "src": "admin-chaiyiming/pc/rest-08-04-qbset-2.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "配置病种标签字典、组卷规则、支持题型与胜任力映射",
      "alignDetail": {
        "detailChecklist": "配置病种标签字典、组卷规则、支持题型与胜任力映射",
        "subPageStatus": "标签字典 / 组卷与考试规则 / 题型 / 胜任力",
        "subModalStatus": "—",
        "funcDiff": "配置病种标签字典、组卷规则、支持题型与胜任力映射",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "3.4 基本信息设置"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "后台全局参数配置仅PC"
      }
    },
    {
      "id": "admin-tree-8-4",
      "code": "8.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "题库与试卷 - 自适应学习管理（规则设置 / 人工复核 / 判定记录 3 Tab）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 自适应学习管理",
          "src": "admin-chaiyiming/pc/37-adaptive.png"
        },
        {
          "label": "PC 规则与复核Tab",
          "src": "admin-chaiyiming/pc/rest-08-05-adapt-1.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端自适应只读摘要",
          "src": "admin-chaiyiming/mobile/23-readonly-adaptive.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "admin端无自适应学习管理入口。",
      "alignDetail": {
        "detailChecklist": "PC 支持掌握度阈值规则设置、人工复核学员申诉与判定记录追溯；移动端仅只读概览",
        "subPageStatus": "规则设置 / 人工复核 / 判定记录",
        "subModalStatus": "—",
        "funcDiff": "PC 支持掌握度阈值规则设置、人工复核学员申诉与判定记录追溯；移动端仅只读概览",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "规则留PC，移动端只读看复核积压数"
      }
    },
    {
      "id": "admin-tree-9",
      "code": "9",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "评估管理（标准与计划 / 住培蓝图 / 评估资源 / 评估实施与监控 / 结果与改进）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 标准与计划",
          "src": "admin-chaiyiming/pc/38-eval-std-plan.png"
        },
        {
          "label": "PC 评估资源",
          "src": "admin-chaiyiming/pc/40-eval-resources.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端评估表单二级审核",
          "src": "admin-chaiyiming/mobile/07-popup-tool-dev.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
      "alignDetail": {
        "detailChecklist": "PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
        "subPageStatus": "PC 5大模块 / 移动端 1审批面板",
        "subModalStatus": "—",
        "funcDiff": "PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "3.5-3.8 考核评价模板 / 11 360评估"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "蓝图/OSCE/分析留PC，移动端保留表单二级审核"
      }
    },
    {
      "id": "admin-tree-9-1",
      "code": "9.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "评估管理 - 标准与计划（评估目标和框架 / 评估计划 / 住培评估计划）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 标准与计划",
          "src": "admin-chaiyiming/pc/38-eval-std-plan.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "定义全院六大胜任力评估目标框架与年度住培评估计划",
      "alignDetail": {
        "detailChecklist": "定义全院六大胜任力评估目标框架与年度住培评估计划",
        "subPageStatus": "评估目标和框架 / 评估计划 / 住培评估计划",
        "subModalStatus": "—",
        "funcDiff": "定义全院六大胜任力评估目标框架与年度住培评估计划",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "顶层标准与计划配置仅PC"
      }
    },
    {
      "id": "admin-tree-9-2",
      "code": "9.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "评估管理 - 住培蓝图（课程蓝图 / 轮转蓝图 / 评估蓝图矩阵）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 住培蓝图",
          "src": "admin-chaiyiming/pc/39-eval-blueprint.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
      "alignDetail": {
        "detailChecklist": "建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
        "subPageStatus": "课程蓝图 / 轮转蓝图 / 评估蓝图",
        "subModalStatus": "—",
        "funcDiff": "建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "超大二维映射矩阵纯属桌面端能力"
      }
    },
    {
      "id": "admin-tree-9-3",
      "code": "9.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "评估管理 - 评估资源（评估工具库 / 工具开发二级审核 / 考官与 SP 库）",
      "moduleType": "二级菜单 / 审批面板",
      "pcScreenshots": [
        {
          "label": "PC 评估资源",
          "src": "admin-chaiyiming/pc/40-eval-resources.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端评估表单二级审核面板",
          "src": "admin-chaiyiming/mobile/07-popup-tool-dev.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "Toast拦截：openFeature(\"表单开发审核\")(L43942)早退提示回PC，遮蔽L44271。",
      "alignDetail": {
        "detailChecklist": "PC 管理工具库、开发任务与考官/SP库；移动端完整实现表单开发二级审核详情与审批弹窗",
        "subPageStatus": "—",
        "subModalStatus": "移动端 showToolDevPanel / showToolDevDetail / showToolDevReviewModal",
        "funcDiff": "PC 管理工具库、开发任务与考官/SP库；移动端完整实现表单开发二级审核详情与审批弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": "../移动端/admin-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "3.5-3.8 评估模板"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "工具库与考官库留PC，移动端保留表单二级审批（已实现真闭环）"
      }
    },
    {
      "id": "admin-tree-9-4",
      "code": "9.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "评估管理 - 评估实施与监控（学员评估 / 教师评估 / 项目评估 / OSCE 管理）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 评估实施与监控",
          "src": "admin-chaiyiming/pc/41-eval-impl.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
      "alignDetail": {
        "detailChecklist": "统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
        "subPageStatus": "学员评估 / 住培学员评估 / 教师评估 / 项目评估 / OSCE管理",
        "subModalStatus": "—",
        "funcDiff": "统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "11 360评估管理 / 10.18 形成性评价"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "多站 OSCE 考务与全局监控仅PC"
      }
    },
    {
      "id": "admin-tree-9-5",
      "code": "9.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "评估管理 - 结果与改进（结果分析 / 反馈与报告中心）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 结果与改进",
          "src": "admin-chaiyiming/pc/42-eval-results.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
      "alignDetail": {
        "detailChecklist": "全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
        "subPageStatus": "结果分析 / 反馈与报告中心",
        "subModalStatus": "—",
        "funcDiff": "全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "11.2 查看评估数据"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "深度统计分析与报告导出仅PC"
      }
    },
    {
      "id": "admin-tree-10",
      "code": "10",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "用户与权限（用户管理：账号列表 / 角色授权 / 批量导入）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 用户管理",
          "src": "admin-chaiyiming/pc/43-user-mgmt.png"
        },
        {
          "label": "PC 批量导入用户弹窗",
          "src": "admin-chaiyiming/pc/rest-10-01-user-4.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "全院账号增删改查、多角色授权、批量导入与启停管控",
      "alignDetail": {
        "detailChecklist": "全院账号增删改查、多角色授权、批量导入与启停管控",
        "subPageStatus": "—",
        "subModalStatus": "批量导入弹窗 / 新增编辑账号弹窗",
        "funcDiff": "全院账号增删改查、多角色授权、批量导入与启停管控",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../manager.html?role=admin",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "2.1 用户列表 / 2.4 用户组管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "账号与权限配置严禁手机误操作，仅PC"
      }
    },
    {
      "id": "admin-tree-11",
      "code": "11",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "【内部研判】CCMTV 竞品独有功能（我方双端均无，对外客户版已隐藏）",
      "moduleType": "内部竞品研判组",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": false,
      "alignSummary": "供内部决策是否补建考勤请假、绩效考评、入院教育、年度评优等",
      "alignDetail": {
        "detailChecklist": "供内部决策是否补建考勤请假、绩效考评、入院教育、年度评优等",
        "subPageStatus": "5项竞品独有能力",
        "subModalStatus": "—",
        "funcDiff": "供内部决策是否补建考勤请假、绩效考评、入院教育、年度评优等",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "见子项",
        "ccmtvRef": "10.1 / 11.3 / 14 / 15 / 18"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "按子项分别决策"
      }
    },
    {
      "id": "admin-tree-11-1",
      "code": "11.1",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "考勤管理（日常打卡 / 请假多级审批 / 全院考勤统计）",
      "moduleType": "一级模块（竞品独有）",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": true,
      "alignSummary": "我方仅有活动单次签到，缺日常轮转考勤与请假审批流",
      "alignDetail": {
        "detailChecklist": "我方仅有活动单次签到，缺日常轮转考勤与请假审批流",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "我方仅有活动单次签到，缺日常轮转考勤与请假审批流",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "14.1-14.8 考勤管理"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "国家住培检查重视在岗天数，建议 PC 统计 + 移动端请假审批"
      }
    },
    {
      "id": "admin-tree-11-2",
      "code": "11.2",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "绩效考评（学员津贴绩效 / 带教老师绩效核算）",
      "moduleType": "一级模块（竞品独有）",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": false,
      "alignSummary": "CCMTV 按考勤/出科/带教人次自动核算发放明细",
      "alignDetail": {
        "detailChecklist": "CCMTV 按考勤/出科/带教人次自动核算发放明细",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "CCMTV 按考勤/出科/带教人次自动核算发放明细",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "15.1 学员绩效 / 15.2 带教绩效"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "仅PC即可",
        "reason": "若需挂钩津贴发放建议在PC补建"
      }
    },
    {
      "id": "admin-tree-11-3",
      "code": "11.3",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "过程考核 - 入院教育管理（新进住培生集中教育）",
      "moduleType": "二级页面（竞品独有）",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": false,
      "alignSummary": "可用我方现有年度课程计划专题包替代，无需单独重造",
      "alignDetail": {
        "detailChecklist": "可用我方现有年度课程计划专题包替代，无需单独重造",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "可用我方现有年度课程计划专题包替代，无需单独重造",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.1 入院教育"
      },
      "recommendation": {
        "needFeature": "可选",
        "dualEnd": "仅PC即可",
        "reason": "可用年度课程计划承载"
      }
    },
    {
      "id": "admin-tree-11-4",
      "code": "11.4",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "360 评估 - 年度评优（优秀住培医师 / 优秀带教老师）",
      "moduleType": "二级页面（竞品独有）",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": false,
      "alignSummary": "每年一次低频评选，可作为评估结果分析扩展报表",
      "alignDetail": {
        "detailChecklist": "每年一次低频评选，可作为评估结果分析扩展报表",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "每年一次低频评选，可作为评估结果分析扩展报表",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "11.3-11.4 年度评优"
      },
      "recommendation": {
        "needFeature": "可选",
        "dualEnd": "仅PC即可",
        "reason": "低频评选，仅PC扩展即可"
      }
    },
    {
      "id": "admin-tree-11-5",
      "code": "11.5",
      "role": "住培管理员（柴毅明）",
      "group": "partial",
      "modulePath": "师承管理（跟师笔记 / 心得 / 临床医案 / 总结论文）",
      "moduleType": "一级模块（中医专有）",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": false,
      "alignSummary": "中医住培专有业务，西医儿科医院无需建设",
      "alignDetail": {
        "detailChecklist": "中医住培专有业务，西医儿科医院无需建设",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "中医住培专有业务，西医儿科医院无需建设",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "18.1-18.4 师承管理"
      },
      "recommendation": {
        "needFeature": "不建议",
        "dualEnd": "不建议",
        "reason": "中医专有模块，复旦儿科医院完全不需要"
      }
    }
  ]
};
