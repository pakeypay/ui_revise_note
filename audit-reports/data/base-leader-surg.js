// 角色原子级树形走查数据：基地负责人 · 儿外科（沈淳）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["base-leader-surg"] = {
  "roleKey": "base-leader-surg",
  "roleName": "基地负责人 · 儿外科（沈淳）",
  "group": "partial",
  "pcEntry": "surgery-base-leader.html",
  "mobileEntry": "移动端/admin-tdesign.html?role=surgery-base-leader",
  "updatedAt": "2026-12-21",
  "placeholders": [
    {
      "id": "sc-ph-01",
      "platform": "移动端",
      "role": "基地负责人 · 儿外科（沈淳）",
      "tab": "入口与角色注册表（mobile-role-registry.js）",
      "level": "全局架构 / 入口冲突",
      "feature": "mobile-role-registry.js 重复定义了 2 条 surgery-base-leader，入口指向冲突",
      "status": "✅ 已修复｜原：角色配置冲突",
      "detail": "【已修复】第 31 行指向 admin-tdesign.html?role=surgery-base-leader，遮蔽了第 84 行指向 department-manager-tdesign.html?role=surgery-base-leader 的定义。",
      "codeRef": "移动端/shared/mobile-role-registry.js:31-36, 84-88",
      "screenshot": "base-leader-surg/mobile/01-admin-shell-home.png",
      "jumpUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
    },
    {
      "id": "sc-ph-02",
      "platform": "移动端",
      "role": "基地负责人 · 儿外科（沈淳）",
      "tab": "首页待办与个人中心（只读口径越界 + 硬编码）",
      "level": "权限越界 + 硬编码占位",
      "feature": "儿外科基地负责人为纯只读角色，但移动端 admin 壳展示终审按钮且个人中心硬编码为「王院长」",
      "status": "✅ 已修复｜原：权限口径不一致 / 硬编码占位",
      "detail": "【已修复】实测 admin-tdesign.html?role=surgery-base-leader 首页展示课程开发终审「去审批」，个人中心硬编码「王院长」而非「沈淳」。",
      "codeRef": "移动端/shared/admin-tdesign-app.js",
      "screenshot": "base-leader-surg/mobile/02-admin-shell-mine.png",
      "jumpUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
    },
    {
      "id": "sc-ph-03",
      "platform": "PC端",
      "role": "基地负责人 · 儿外科（沈淳）",
      "tab": "入口账号 ID 历史遗留 + 师资管理占位",
      "level": "入口文件 / 二级 Tab",
      "feature": "surgery-base-leader.html 中 data-account-id 仍为 \"zheng_surgery_leader\"，师资管理 4 Tab 为「待开发」",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：命名遗留 + 占位页面",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：HTML body 声明 data-account-id=\"zheng_surgery_leader\"（当前姓名为沈淳）；师资管理护理/医技/行政/科研 4 Tab 为「待开发」。",
      "codeRef": "surgery-base-leader.html:body; pages/师资管理/",
      "screenshot": "base-leader-surg/pc/01-landing.png",
      "jumpUrl": "../surgery-base-leader.html"
    }
  ],
  "comparisons": [
    {
      "id": "base-leader-surg-tree-1",
      "code": "1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "菜单（儿外科基地负责人（只读）工作台 / 基地总览 / 教学日历）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 沈淳工作台",
          "src": "base-leader-surg/pc/02-工作台.png"
        },
        {
          "label": "PC 儿外科基地总览",
          "src": "base-td-surg/pc/02-base-overview.png"
        },
        {
          "label": "PC 儿外科教学日历",
          "src": "base-td-surg/pc/03-calendar.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端 admin 壳首页（含误显审批待办）",
          "src": "base-leader-surg/mobile/01-admin-shell-home.png"
        },
        {
          "label": "移动端个人中心（硬编码王院长）",
          "src": "base-leader-surg/mobile/02-admin-shell-mine.png"
        }
      ],
      "alignStatus": "双端都有（移动端仅为复用壳/待建）",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】PC 完整呈现儿外科基地唯一终审工作台；移动端无独立专属入口（仅在科室壳中复用月度出科复核，admin 壳显示待建横幅）",
      "alignDetail": {
        "detailChecklist": "PC 含 27 个儿外科基地全过程管理与终审页面；移动端目前仅打通「月度出科考核基地复核」，其余终审（课程/题库/成果/换导师/结业）移动端尚未独立开放。",
        "subPageStatus": "PC 3页（工作台/基地总览/教学日历）；移动端借壳演示",
        "subModalStatus": "移动端月度出科审核包签字归档/退回补正",
        "funcDiff": "基地负责人（只读）作为本基地唯一终审签批人，手机端非常需要统一的「终审待办收件箱」。",
        "fieldDiff": "PC 隔离为儿外科基地；移动端账号登记表存在重复 key 冲突。",
        "mockDiff": "同源 rotations / eval-tasks",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.4 审核管理-APP端/微信端 / 13.4 轮转计划（专业基地端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "基地负责人（只读）核心痛点是「各类终审签批（出科复核/课程终审/成果终审/换导师/结业终批）」，强烈建议移动端收口为统一终审待办"
      }
    },
    {
      "id": "base-leader-surg-tree-2",
      "code": "2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转管理（大模块总览）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 轮转工作台",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含 6 个菜单/50+ 原子子功能；移动端几乎空白（仅教学活动为假 Toast 弹窗）",
      "alignDetail": {
        "detailChecklist": "展开下方 1.1~1.6 逐 Tab、逐按钮、逐弹窗决策移动端是否需要保留具体小功能（如催办提醒、请假登记、发起院级活动等）",
        "subPageStatus": "PC 6个菜单含9个子Tab",
        "subModalStatus": "PC 45+ 弹窗与抽屉",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含 6 个菜单/50+ 原子子功能；移动端几乎空白（仅教学活动为假 Toast 弹窗）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1",
      "code": "2.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转管理 - 轮转工作台（及轮转进度/要求配置）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科轮转工作台",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "PC 含轮转概览(3主题)+数据导出+轮转进度+轮转要求配置；移动端无",
        "subPageStatus": "轮转概览/数据导出/轮转进度/轮转要求配置",
        "subModalStatus": "10个下钻抽屉与批量提醒弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含轮转概览(3主题)+数据导出+轮转进度+轮转要求配置；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.1",
      "code": "2.1.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 轮转与出科看板（基地KPI/分布图/各科进度/考核质量）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 轮转与出科看板",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "展示在培/在科/实出/待出科/待补考/合格率及多图表下钻（reasonDrawer/qualityDeptDrawer/passRateDrawer/studentDrawer）",
        "subPageStatus": "支持点击科室下钻 L3 单科视图",
        "subModalStatus": "待出科原因抽屉/合格率明细抽屉/学员成绩与轮转手册抽屉",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。展示在培/在科/实出/待出科/待补考/合格率及多图表下钻（reasonDrawer/qualityDeptDrawer/passRateDrawer/studentDrawer）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.2",
      "code": "2.1.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转与出科 - 「批量提醒未出科」弹窗",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 批量提醒未出科弹窗",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "一键向未按期出科学员及科室教秘发送催办提醒",
        "subPageStatus": "—",
        "subModalStatus": "batchRemindModal（确认发送提醒）",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。一键向未按期出科学员及科室教秘发送催办提醒",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.3",
      "code": "2.1.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 科室教学月报（含活动明细/360明细抽屉）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 科室教学月报",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "按月督导各科小讲课/查房/病例讨论/360达标情况，点击单元格下钻明细抽屉",
        "subPageStatus": "—",
        "subModalStatus": "deptActDrawer / dept360Drawer",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按月督导各科小讲课/查房/病例讨论/360达标情况，点击单元格下钻明细抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.4",
      "code": "2.1.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转工作台 - 科室教学月报 - 「批量提醒未达标」弹窗",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 批量提醒未达标弹窗",
          "src": "base-leader-surg/pc/02-工作台.png"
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
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。一键催办本月教学活动未达标科室",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.5",
      "code": "2.1.5",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 教师工作量（含教师4维明细抽屉）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 教师工作量",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "统计带教人数/责任导师人数/出科考官次数/教学活动次数，点击柱条看4Tab抽屉",
        "subPageStatus": "—",
        "subModalStatus": "teacherDrawer（4个子Tab）",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。统计带教人数/责任导师人数/出科考官次数/教学活动次数，点击柱条看4Tab抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.6",
      "code": "2.1.6",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转工作台 - 数据导出 Tab（主题/板块/字段细选 + 批量成绩单PDF/Word/Excel）",
      "moduleType": "页面Tab",
      "pcScreenshots": [
        {
          "label": "PC 数据导出Tab",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "自定义勾选导出字段、批量导出个人成绩单PDF/Word与Excel",
        "subPageStatus": "—",
        "subModalStatus": "字段细选展开面板 + 宽表预览",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。自定义勾选导出字段、批量导出个人成绩单PDF/Word与Excel",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.7",
      "code": "2.1.7",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转进度（两基地筛选 + 查看学员轮转手册抽屉）",
      "moduleType": "二级子页 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转进度列表",
          "src": "base-leader-surg/pc/02-工作台.png"
        },
        {
          "label": "PC 轮转手册只读抽屉",
          "src": "admin-chaiyiming/pc/rot-08-progress-handbook-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "按基地/招收年度/科室/状态检索学员轮转进度，点「详情」打开轮转手册抽屉",
        "subPageStatus": "—",
        "subModalStatus": "handbook-view-drawer（只读查看手册）",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按基地/招收年度/科室/状态检索学员轮转进度，点「详情」打开轮转手册抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.8",
      "code": "2.1.8",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 教学活动类型字典（增删改）",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 教学活动类型字典",
          "src": "base-leader-surg/pc/11-教学活动.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "维护全院教学活动类型字典，支持新增/删除与保存校验",
        "subPageStatus": "—",
        "subModalStatus": "leaveGuard未保存离开弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。维护全院教学活动类型字典，支持新增/删除与保存校验",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.9",
      "code": "2.1.9",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 教学活动审核策略",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 教学活动审核策略",
          "src": "base-leader-surg/pc/11-教学活动.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "配置系统自动初筛预设与教学活动审核流规则",
        "subPageStatus": "—",
        "subModalStatus": "策略快捷预设",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。配置系统自动初筛预设与教学活动审核流规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.1.10",
      "code": "2.1.10",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 基地培养标准（轮转通用要求 / 出科考核要求 / 科室专项培养指标）",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 基地轮转通用要求",
          "src": "base-leader-surg/pc/12-考核管理.png"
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
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】配置儿科/儿外科大病历、小结、教学活动、出科前置条件、补考规则及各科病种/技能/手术/抢救指标（含Excel导入抽屉）",
      "alignDetail": {
        "detailChecklist": "配置儿科/儿外科大病历、小结、教学活动、出科前置条件、补考规则及各科病种/技能/手术/抢救指标（含Excel导入抽屉）",
        "subPageStatus": "—",
        "subModalStatus": "importVisible导入预览抽屉",
        "funcDiff": "【儿外科基地负责人（只读）唯一终审】PC 端具备全流程管理；移动端通过 department-manager-tdesign.html?role=surgery-base-leader 开放「月度出科考核 · 基地复核」（签字归档或退回科室补正）。",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2",
      "code": "2.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转管理 - 轮转安排（甘特图排班与科室负荷）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科轮转安排",
          "src": "base-leader-surg/pc/10-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
        "subPageStatus": "学员排班 / 科室排班",
        "subModalStatus": "22个抽屉与弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2.1",
      "code": "2.2.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转安排 - 学员排班甘特图 & 批量调整弹窗",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学员排班甘特图",
          "src": "base-leader-surg/pc/10-轮转安排.png"
        },
        {
          "label": "PC 批量调整弹窗",
          "src": "admin-chaiyiming/pc/rot-16-sched-batch-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
      "alignDetail": {
        "detailChecklist": "36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
        "subPageStatus": "—",
        "subModalStatus": "chooseVisible（批量调整/手动排班）+ manualVisible（手动安排轮转）",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2.2",
      "code": "2.2.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转安排 - 「异常提醒」抽屉（科室人员不足 / 学员时长不足）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 异常提醒抽屉",
          "src": "base-leader-surg/pc/10-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
      "alignDetail": {
        "detailChecklist": "按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
        "subPageStatus": "—",
        "subModalStatus": "issueDrawer（2个Tab）",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2.3",
      "code": "2.2.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转安排 - 「开始排班 → AI 排班」抽屉（配置与方案Diff预览）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC AI排班抽屉",
          "src": "base-leader-surg/pc/10-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
      "alignDetail": {
        "detailChecklist": "两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
        "subPageStatus": "—",
        "subModalStatus": "aiDrawer + previewIssueVisible + previewDiffVisible",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2.4",
      "code": "2.2.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转安排 - 「开始排班 → 导入 Excel」抽屉（下载模板与导入）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC Excel排班导入抽屉",
          "src": "base-leader-surg/pc/10-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
      "alignDetail": {
        "detailChecklist": "下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
        "subPageStatus": "—",
        "subModalStatus": "importDrawer + rosterDrawer",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2.5",
      "code": "2.2.5",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转安排 - 「更多功能 → 规则设置」抽屉（科室容量/阶段/常驻顺延规则）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转规则设置抽屉",
          "src": "base-leader-surg/pc/10-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】配置轮转科室月容量、阶段、例外与顺延规则",
      "alignDetail": {
        "detailChecklist": "配置轮转科室月容量、阶段、例外与顺延规则",
        "subPageStatus": "—",
        "subModalStatus": "ruleDrawer + batchCapVisible + picker弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。配置轮转科室月容量、阶段、例外与顺延规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2.6",
      "code": "2.2.6",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转安排 - 「更多功能 → 请假登记」抽屉（写入轮转顺延计划）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 请假登记抽屉",
          "src": "base-leader-surg/pc/10-轮转安排.png"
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
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。登记学员长假/产假/病假及 OA 编号，自动写入轮转顺延计划",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2.7",
      "code": "2.2.7",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转安排 - 「发布轮转计划 / 发布记录 / 历年记录」抽屉",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 发布记录抽屉",
          "src": "base-leader-surg/pc/10-轮转安排.png"
        },
        {
          "label": "PC 历年轮转记录抽屉",
          "src": "admin-chaiyiming/pc/rot-22-sched-history-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
      "alignDetail": {
        "detailChecklist": "核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
        "subPageStatus": "—",
        "subModalStatus": "publishVisible + publishDiffVisible + recordVisible + historyVisible",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.2.8",
      "code": "2.2.8",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转安排 - 科室排班视图（月度负荷 / 人员对调 / 机动学员名单）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 科室排班视图",
          "src": "base-leader-surg/pc/10-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
      "alignDetail": {
        "detailChecklist": "按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
        "subPageStatus": "—",
        "subModalStatus": "deptMonthVisible + swapDrawerVisible + floatListDrawerVisible",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.3",
      "code": "2.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转管理 - 教学活动（全院活动督导与院级活动发起）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科教学活动",
          "src": "base-leader-surg/pc/11-教学活动.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "PC 含列表/热力图/签到管理/发起院级活动/台账导出；移动端仅为假 Toast 列表弹窗",
        "subPageStatus": "列表 / 热力图 / 签到管理 / 发起页 / 详情页",
        "subModalStatus": "12个抽屉与弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含列表/热力图/签到管理/发起院级活动/台账导出；移动端仅为假 Toast 列表弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "base-leader-surg-tree-2.3.1",
      "code": "2.3.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "教学活动 - 列表视图与活动详情页（含资料预览/随堂测验答卷）",
      "moduleType": "页面Tab / 三级子页",
      "pcScreenshots": [
        {
          "label": "PC 教学活动列表",
          "src": "base-leader-surg/pc/11-教学活动.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "PC 支持跨基地筛选与进入活动详情页查看资料/考勤/测验答卷；移动端无详情页且按钮全假 Toast",
        "subPageStatus": "detail详情页",
        "subModalStatus": "filePreviewVisible / quizResultsDrawerVisible / certModalVisible",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 支持跨基地筛选与进入活动详情页查看资料/考勤/测验答卷；移动端无详情页且按钮全假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "base-leader-surg-tree-2.3.2",
      "code": "2.3.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "教学活动 - 「发起院级活动」表单页（含引用资源库/批量粘贴名单）",
      "moduleType": "主要功能按钮 / 三级子页",
      "pcScreenshots": [
        {
          "label": "PC 发起院级活动表单页",
          "src": "base-leader-surg/pc/11-教学活动.png"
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
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。住培管理员可发起跨基地院级教学活动，配置主讲人、资料链接、参训名单与随堂测验",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.3.3",
      "code": "2.3.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "教学活动 - 「导出迎检台账」弹窗（含 A4 横向打印预览）",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 导出迎检台账弹窗",
          "src": "base-leader-surg/pc/11-教学活动.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "按住培迎检标准导出教学活动台账并支持 A4 横向打印预览",
        "subPageStatus": "—",
        "subModalStatus": "ledgerExportModalVisible + ledgerPrintPreviewVisible",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按住培迎检标准导出教学活动台账并支持 A4 横向打印预览",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.3.4",
      "code": "2.3.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "教学活动 - 「热力图」视图（含次数达标要求与单元格下钻抽屉）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 教学活动热力图",
          "src": "base-leader-surg/pc/11-教学活动.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "按科室×活动类型热力图监控开展频次，支持点击下钻明细与查看达标规则",
        "subPageStatus": "—",
        "subModalStatus": "heatDrilldownVisible + mergedRuleVisible",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按科室×活动类型热力图监控开展频次，支持点击下钻明细与查看达标规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.3.5",
      "code": "2.3.5",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "教学活动 - 「签到管理」视图与「配置签到时间」弹窗（支持批量配置）",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 签到管理视图",
          "src": "base-leader-surg/pc/11-教学活动.png"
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
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。统一监控全院活动签到窗状态，单场或批量配置开放/截止签到时间及临时关闭",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.4",
      "code": "2.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转管理 - 考核管理（入基地/日常/出科/年度 4 类考核）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科考核管理",
          "src": "base-leader-surg/pc/12-考核管理.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】PC 含 4 个一级考核页签及全套建考/成绩/补考抽屉；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含 4 个一级考核页签及全套建考/成绩/补考抽屉；移动端无",
        "subPageStatus": "入基地技能考 / 日常考核 / 出科考核 / 年度考核",
        "subModalStatus": "10+ 抽屉与弹窗",
        "funcDiff": "【儿外科基地负责人（只读）唯一终审】PC 端具备全流程管理；移动端通过 department-manager-tdesign.html?role=surgery-base-leader 开放「月度出科考核 · 基地复核」（签字归档或退回科室补正）。",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.4.1",
      "code": "2.4.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "考核管理 - 入基地技能考（列表 + 新建考试抽屉 + 成绩汇总抽屉）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 入基地技能考列表",
          "src": "base-leader-surg/pc/12-考核管理.png"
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
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
      "alignDetail": {
        "detailChecklist": "发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
        "subPageStatus": "—",
        "subModalStatus": "createVisible（分步建考抽屉）+ scoreVisible（成绩汇总抽屉）",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.4.2",
      "code": "2.4.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "考核管理 - 日常考核（预警监控 + 考核明细抽屉 + 大病历评分/照片弹窗）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 日常考核列表",
          "src": "base-leader-surg/pc/12-考核管理.png"
        },
        {
          "label": "PC 日常考核明细抽屉",
          "src": "admin-chaiyiming/pc/rot-36-exam-daily-detail-drawer.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
      "alignDetail": {
        "detailChecklist": "监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
        "subPageStatus": "—",
        "subModalStatus": "detailVisible + hbEvalVisible + hbPhotoVisible",
        "funcDiff": "【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.4.3",
      "code": "2.4.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "考核管理 - 出科考核（6 状态子Tab + 详情抽屉 + 批量成绩单PDF/Word导出）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 出科考核列表",
          "src": "base-leader-surg/pc/12-考核管理.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "住培管理员以全院只读督导视角查看未发布/已发布/待提交/已提交/待补考/基地复核 6 状态并批量导出个人成绩单",
      "alignDetail": {
        "detailChecklist": "住培管理员以全院只读督导视角查看未发布/已发布/待提交/已提交/待补考/基地复核 6 状态并批量导出个人成绩单",
        "subPageStatus": "—",
        "subModalStatus": "ExitDetailDrawer + 临床操作评分表原图/表单弹窗",
        "funcDiff": "【儿外科基地负责人（只读）唯一终审】PC 端具备全流程管理；移动端通过 department-manager-tdesign.html?role=surgery-base-leader 开放「月度出科考核 · 基地复核」（签字归档或退回科室补正）。",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.4.4",
      "code": "2.4.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "考核管理 - 年度考核（理论上传导入 / OSCE成绩 / 课程终结性 / 规则设置）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 年度考核",
          "src": "base-leader-surg/pc/12-考核管理.png"
        },
        {
          "label": "PC 上传理论成绩抽屉",
          "src": "admin-chaiyiming/pc/rot-40-exam-annual-upload-drawer.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
      "alignDetail": {
        "detailChecklist": "分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
        "subPageStatus": "—",
        "subModalStatus": "theory_import抽屉 + import_detail + osceScoreDrawer + courseScoreDrawer",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.4.5",
      "code": "2.4.5",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "考核管理 - 年度考核 - 「年度补考」子视图（登记理论补考 / 批量发起OSCE补考）",
      "moduleType": "页面子Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 年度补考子视图",
          "src": "base-leader-surg/pc/12-考核管理.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室壳出科复核（被重名配置遮蔽）",
          "src": "base-leader-surg/mobile/03-dept-shell-home.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
      "alignDetail": {
        "detailChecklist": "集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
        "subPageStatus": "—",
        "subModalStatus": "annualMakeupEdit登记理论补考弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.5",
      "code": "2.5",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转管理 - 责任导师分配（双选统筹与台账）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科责任导师分配",
          "src": "base-leader-surg/pc/13-责任导师分配.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
        "subPageStatus": "学员视角 / 教师视角",
        "subModalStatus": "10个抽屉与弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.5.1",
      "code": "2.5.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "责任导师分配 - 学员视角（未绑定/已绑定筛选 + 分配/更换/解绑/电子协议弹窗）",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学员视角列表",
          "src": "base-leader-surg/pc/13-责任导师分配.png"
        },
        {
          "label": "PC 分配/更换导师弹窗",
          "src": "admin-chaiyiming/pc/rot-45-mentor-bind-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
      "alignDetail": {
        "detailChecklist": "开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
        "subPageStatus": "—",
        "subModalStatus": "bindVisible / transferModalVisible / unbindModalVisible / agrModal / mutualStartVisible",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.5.2",
      "code": "2.5.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "责任导师分配 - 「协议与变更台账」抽屉 & 「带教人数设置」抽屉",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 协议与变更台账抽屉",
          "src": "base-leader-surg/pc/13-责任导师分配.png"
        },
        {
          "label": "PC 带教人数设置抽屉",
          "src": "admin-chaiyiming/pc/rot-44-mentor-quota-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
      "alignDetail": {
        "detailChecklist": "追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
        "subPageStatus": "—",
        "subModalStatus": "ledgerVisible（2Tab）+ respSettingsVisible",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.5.3",
      "code": "2.5.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "责任导师分配 - 教师视角（带教负荷统计 + 导师档案抽屉 + 导出CSV）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 教师视角列表",
          "src": "base-leader-surg/pc/13-责任导师分配.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
      "alignDetail": {
        "detailChecklist": "按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
        "subPageStatus": "—",
        "subModalStatus": "mentor-profile-drawer",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.6",
      "code": "2.6",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "轮转管理 - 结业办理（结业核验与终审签批）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科结业办理",
          "src": "base-leader-surg/pc/14-结业办理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
        "subPageStatus": "结业信息列表",
        "subModalStatus": "结业申请审核抽屉 / 轮转生涯全息档案抽屉",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.6.1",
      "code": "2.6.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "结业办理 - 结业列表、卡点内联标注、批量确认结业与导出名单",
      "moduleType": "页面主视图 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 结业信息列表",
          "src": "base-leader-surg/pc/14-结业办理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
      "alignDetail": {
        "detailChecklist": "按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
        "subPageStatus": "—",
        "subModalStatus": "Modal.confirm批量确认对话框",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-2.6.2",
      "code": "2.6.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "结业办理 - 「轮转生涯」全息档案抽屉 & 「审核」结业申请终审抽屉",
      "moduleType": "行操作按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转生涯全息档案抽屉",
          "src": "base-leader-surg/pc/14-结业办理.png"
        },
        {
          "label": "PC 结业申请审核抽屉",
          "src": "admin-chaiyiming/pc/rot-49-grad-audit-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
      "alignDetail": {
        "detailChecklist": "调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
        "subPageStatus": "—",
        "subModalStatus": "轮转生涯抽屉 + 结业申请审核抽屉",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3",
      "code": "3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "课程管理（大模块总览）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 课程工作台",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含 5 个菜单/50+ 原子子功能；移动端仅课程审核审批可用，课程开发/池/实施/排课/报名全为假 Toast 面板",
      "alignDetail": {
        "detailChecklist": "展开下方 2.1~2.5 逐 Tab、逐按钮决策（重点看 2.5.1.2/2.5.1.3 教师可授课时间收集表单发放！）",
        "subPageStatus": "PC 5个菜单含10+子Tab与二级编辑页",
        "subModalStatus": "PC 60+ 抽屉与弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含 5 个菜单/50+ 原子子功能；移动端仅课程审核审批可用，课程开发/池/实施/排课/报名全为假 Toast 面板",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.1",
      "code": "3.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "课程管理 - 课程工作台（数据概览 + 年度课程计划）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科课程工作台",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含「课程数据概览」与「年度课程计划」2 大 Tab（Shadow DOM），移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含「课程数据概览」与「年度课程计划」2 大 Tab（Shadow DOM），移动端无",
        "subPageStatus": "课程数据概览 / 年度课程计划 / 群体大纲配置L2页",
        "subModalStatus": "配置展示内容 / 新建群体 / 批量装配大纲 / 正式下发弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含「课程数据概览」与「年度课程计划」2 大 Tab（Shadow DOM），移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.1.1",
      "code": "3.1.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "课程工作台 - 课程数据概览（KPI卡片/趋势/科室贡献/教师授课/热力图 + 配置展示内容）",
      "moduleType": "页面Tab / Popover",
      "pcScreenshots": [
        {
          "label": "PC 课程数据概览",
          "src": "base-leader-surg/pc/02-工作台.png"
        },
        {
          "label": "PC 配置展示内容弹窗",
          "src": "admin-chaiyiming/pc/course-02-wb-config-popover.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】支持年份切换、自定义增删 KPI 卡片与分区显隐、导出统计明细、点击热力图弹出活动列表 Dialog",
      "alignDetail": {
        "detailChecklist": "支持年份切换、自定义增删 KPI 卡片与分区显隐、导出统计明细、点击热力图弹出活动列表 Dialog",
        "subPageStatus": "—",
        "subModalStatus": "config-panel配置面板 + activity-detail-dialog弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。支持年份切换、自定义增删 KPI 卡片与分区显隐、导出统计明细、点击热力图弹出活动列表 Dialog",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.1.2",
      "code": "3.1.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "课程工作台 - 年度课程计划（群体列表 / 新建群体 / L2大纲装配与正式下发）",
      "moduleType": "页面Tab / 二级子页 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 年度课程计划列表",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】维护各培养对象群体，进入 L2 详情批量从学员/师资课程池装配必修/选修大纲并正式下发学员",
      "alignDetail": {
        "detailChecklist": "维护各培养对象群体，进入 L2 详情批量从学员/师资课程池装配必修/选修大纲并正式下发学员",
        "subPageStatus": "L2 年度课程计划配置详情页",
        "subModalStatus": "新建/编辑群体Modal + 批量装配大纲Drawer + 确认正式下发Modal",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。维护各培养对象群体，进入 L2 详情批量从学员/师资课程池装配必修/选修大纲并正式下发学员",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.2",
      "code": "3.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "课程管理 - 技能中心课程（开发 / 审核 / 课程池 / 实施）",
      "moduleType": "二级菜单（4 子Tab）",
      "pcScreenshots": [
        {
          "label": "PC 儿外科技能中心课程",
          "src": "base-leader-surg/pc/17-技能中心课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 4 大全生命周期 Tab；移动端仅「课程审核」待办可用，开发/池/实施 3 个面板按钮全为假 Toast",
      "alignDetail": {
        "detailChecklist": "PC 4 大全生命周期 Tab；移动端仅「课程审核」待办可用，开发/池/实施 3 个面板按钮全为假 Toast",
        "subPageStatus": "课程开发 / 课程审核 / 课程池 / 课程实施",
        "subModalStatus": "35+ 抽屉与弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 4 大全生命周期 Tab；移动端仅「课程审核」待办可用，开发/池/实施 3 个面板按钮全为假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.2.1",
      "code": "3.2.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "技能中心课程 - 课程开发（列表/单次与专项切换 + 创建专项 + AI教案/常规建课编辑器 + 转为常规课）",
      "moduleType": "页面Tab / 二级编辑器",
      "pcScreenshots": [
        {
          "label": "PC 课程开发列表",
          "src": "base-leader-surg/pc/17-技能中心课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含完整单次/专项课程列表、AI 教案生成、全功能教案编辑器（6大分区+资料/作业/考评抽屉）、一键转为常规课；移动端仅假 Toast「提醒返修」「附件摘要」",
      "alignDetail": {
        "detailChecklist": "PC 含完整单次/专项课程列表、AI 教案生成、全功能教案编辑器（6大分区+资料/作业/考评抽屉）、一键转为常规课；移动端仅假 Toast「提醒返修」「附件摘要」",
        "subPageStatus": "start建课引导页 / editor教案编辑器 / review提交审核页",
        "subModalStatus": "15个编辑抽屉 + 15个弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含完整单次/专项课程列表、AI 教案生成、全功能教案编辑器（6大分区+资料/作业/考评抽屉）、一键转为常规课；移动端仅假 Toast「提醒返修」「附件摘要」",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.2.2",
      "code": "3.2.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "技能中心课程 - 课程审核（待审列表 + 初审/复审工作台 + 评为示范教案/下架/提醒）",
      "moduleType": "页面Tab / 二级审核页",
      "pcScreenshots": [
        {
          "label": "PC 课程审核列表",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】独立全屏「课程审核」页，PC 状态胶囊（全部/待审核/审核通过/已退回/已下架）+ 列表行按钮（初审/复审/查看/提醒/下架/撤销下架）→ 全屏「课程审核详情」（初审通过/初审不通过/复审通过/复审不通过）",
      "alignDetail": {
        "detailChecklist": "PC 含完整教案预览、AI 核验、初审质量核验弹窗、复审评为示范教案与下架；移动端待办支持轻量通过/驳回",
        "subPageStatus": "L2-02 课程审核工作台",
        "subModalStatus": "课程审核预览Drawer / 科室初审核验Modal / 下架Modal / 提醒Modal",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含完整教案预览、AI 核验、初审质量核验弹窗、复审评为示范教案与下架；移动端待办支持轻量通过/驳回",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      }
    },
    {
      "id": "base-leader-surg-tree-3.2.3",
      "code": "3.2.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "技能中心课程 - 课程池（学员/师资双池 + 导入/导出Excel + 标签运营与师资组抽屉）",
      "moduleType": "页面Tab / 抽屉弹窗",
      "pcScreenshots": [
        {
          "label": "PC 课程池列表",
          "src": "base-leader-surg/pc/17-技能中心课程.png"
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
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 支持双池筛选、Excel 批量导入导出、精品课标签运营、师资组维护与版本对比；移动端仅假 Toast「只读详情」「PC维护」",
      "alignDetail": {
        "detailChecklist": "PC 支持双池筛选、Excel 批量导入导出、精品课标签运营、师资组维护与版本对比；移动端仅假 Toast「只读详情」「PC维护」",
        "subPageStatus": "—",
        "subModalStatus": "标签运营Drawer / 入池版本记录Modal / 导入Modal / 导出Modal / 下架Modal",
        "funcDiff": "【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 支持双池筛选、Excel 批量导入导出、精品课标签运营、师资组维护与版本对比；移动端仅假 Toast「只读详情」「PC维护」",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.2.4",
      "code": "3.2.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "技能中心课程 - 课程实施（列表/课表视图 + 批量发放证书 + L2实施详情5Tab）",
      "moduleType": "页面Tab / 二级详情页",
      "pcScreenshots": [
        {
          "label": "PC 课程实施列表",
          "src": "base-leader-surg/pc/17-技能中心课程.png"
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
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含实施列表/课表视图、批量发证、归档，点入 L2 详情含课程信息/课程任务/学习进度/讨论区/评价反馈 5 Tab 及 15+ 抽屉弹窗；移动端两面板均纯 Toast",
      "alignDetail": {
        "detailChecklist": "PC 含实施列表/课表视图、批量发证、归档，点入 L2 详情含课程信息/课程任务/学习进度/讨论区/评价反馈 5 Tab 及 15+ 抽屉弹窗；移动端两面板均纯 Toast",
        "subPageStatus": "L2 课程实施详情（5子Tab）",
        "subModalStatus": "批量证书/发通知/开课日志/补录学员/提交成绩/失分分析等15+弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含实施列表/课表视图、批量发证、归档，点入 L2 详情含课程信息/课程任务/学习进度/讨论区/评价反馈 5 Tab 及 15+ 抽屉弹窗；移动端两面板均纯 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.3",
      "code": "3.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "课程管理 - 线上课程（管理 / 审核 / 统计 / 新建录播直播专项）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科线上课程",
          "src": "base-leader-surg/pc/18-线上课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含管理、审核、统计分析二级页及新建录播/直播/专项课程；移动端管理端无",
      "alignDetail": {
        "detailChecklist": "PC 含管理、审核、统计分析二级页及新建录播/直播/专项课程；移动端管理端无",
        "subPageStatus": "管理 / 审核 / 统计分析 / 新建编辑 / 详情 / 海报",
        "subModalStatus": "新建专项/标签运营/视频审核/名单下钻/视频弹题等",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含管理、审核、统计分析二级页及新建录播/直播/专项课程；移动端管理端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.3.1",
      "code": "3.3.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "线上课程 - 线上课程管理（科室筛选 / 标签运营 / 详情与海报 / 新建录播直播专项）",
      "moduleType": "页面Tab / 二级子页",
      "pcScreenshots": [
        {
          "label": "PC 线上课程管理",
          "src": "base-leader-surg/pc/18-线上课程.png"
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
      "alignSummary": "【全站纯只读监督视图】管理全院录播/直播/专项线上课，支持标签运营、设为官网精选、生成海报及完整建课编辑器（含视频弹题/测验/作业）",
      "alignDetail": {
        "detailChecklist": "管理全院录播/直播/专项线上课，支持标签运营、设为官网精选、生成海报及完整建课编辑器（含视频弹题/测验/作业）",
        "subPageStatus": "create建课页 / detail详情页 / poster海报页",
        "subModalStatus": "createPackageModalVisible / tagEditorVisible / 视频弹题Drawer",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。管理全院录播/直播/专项线上课，支持标签运营、设为官网精选、生成海报及完整建课编辑器（含视频弹题/测验/作业）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.3.2",
      "code": "3.3.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "线上课程 - 线上课程审核（初审 / 复审 / 视频审核弹窗 / 下架）",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 线上课程审核Tab",
          "src": "base-leader-surg/pc/18-线上课程.png"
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
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。审核教师提交的录播/直播课程，支持视频预览弹窗、科室初审核验与下架",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.3.3",
      "code": "3.3.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "线上课程 - 「统计分析」二级页（课程统计明细 / 学员明细 / 名单下钻弹窗）",
      "moduleType": "主要功能按钮 / 二级子页",
      "pcScreenshots": [
        {
          "label": "PC 线上课程统计二级页",
          "src": "base-leader-surg/pc/18-线上课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】统计各线上课播放与完课率，点击「名单下钻」弹窗查看学习人员达标清单",
      "alignDetail": {
        "detailChecklist": "统计各线上课播放与完课率，点击「名单下钻」弹窗查看学习人员达标清单",
        "subPageStatus": "—",
        "subModalStatus": "studentModalVisible（学习人员达标清单）",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。统计各线上课播放与完课率，点击「名单下钻」弹窗查看学习人员达标清单",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-3.4",
      "code": "3.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "课程管理 - 临床思维课程（KPI概览 / 学员名单抽屉 / 成绩复盘弹窗）",
      "moduleType": "二级菜单 / 抽屉弹窗",
      "pcScreenshots": [
        {
          "label": "PC 儿外科临床思维课程",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】展示思维课程 KPI、按培养身份/科室筛选，支持「模拟外部回传」「进入外部平台管理端」，点行开学员名单抽屉与成绩复盘弹窗",
      "alignDetail": {
        "detailChecklist": "展示思维课程 KPI、按培养身份/科室筛选，支持「模拟外部回传」「进入外部平台管理端」，点行开学员名单抽屉与成绩复盘弹窗",
        "subPageStatus": "—",
        "subModalStatus": "courseDrawerVisible（学员名单）+ reportModalVisible（成绩复盘详情）",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。展示思维课程 KPI、按培养身份/科室筛选，支持「模拟外部回传」「进入外部平台管理端」，点行开学员名单抽屉与成绩复盘弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-4",
      "code": "4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "教学资源库（全院云盘、资源浏览、上传与目录移动）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 儿外科教学资源库",
          "src": "base-leader-surg/pc/20-教学资源库.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】PC 为完整全院云盘与权限治理；移动端具备浏览、详情、新增表单与移动目录 3 个真实弹窗",
      "alignDetail": {
        "detailChecklist": "PC 为完整全院云盘与权限治理；移动端具备浏览、详情、新增表单与移动目录 3 个真实弹窗",
        "subPageStatus": "PC 完整云盘 / 移动端全屏面板",
        "subModalStatus": "移动端详情/新增/移动3个真实弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 为完整全院云盘与权限治理；移动端具备浏览、详情、新增表单与移动目录 3 个真实弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-5",
      "code": "5",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "师生管理（师生工作台 / 师资 / 学员 / 成果 / 发证）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 师生工作台",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
      "alignDetail": {
        "detailChecklist": "PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
        "subPageStatus": "PC 5页",
        "subModalStatus": "PC 含导入/导出/审批/档案/模板等全套弹窗",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-5.1",
      "code": "5.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "师生管理 - 师生工作台（基地切换 / 排行榜·热力图 / 配置展示内容）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科师生工作台",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
      "alignDetail": {
        "detailChecklist": "按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
        "subPageStatus": "—",
        "subModalStatus": "配置展示内容面板",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-5.2",
      "code": "5.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "师生管理 - 师资管理（医师师资 + 批量导入 / 准入规则 / 遴选本院师资 / 审批详情；注：护理等4Tab待开发）",
      "moduleType": "二级菜单 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 儿外科师资管理",
          "src": "base-leader-surg/pc/22-师资管理.png"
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
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。管理本院/外院/国际师资与师资池、准入规则配置、待认定/待复核审批（护理/医技/行政/科研 4 Tab 标注「待开发」）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-5.3",
      "code": "5.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "师生管理 - 学员管理（临床医学 / 住院医师 + 导入名单 / 导出名单 / 历史学员 / 个人档案）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 儿外科学员管理",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
      "alignDetail": {
        "detailChecklist": "维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
        "subPageStatus": "—",
        "subModalStatus": "导入住院医师名单 / 导出名单 / 档案抽屉",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-5.4",
      "code": "5.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "师生管理 - 成果管理（待审批/已通过/已驳回 + 代申报 / 审批 / 详情 / 导出记录）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 儿外科成果管理（唯一终审）",
          "src": "base-leader-surg/pc/02-工作台.png"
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
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。集中审核全院师生论文/课题/专利/获奖申报、支持代申报与导出成果台账",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-6",
      "code": "6",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "题库与试卷（题库工作台 / 题库管理 / 试卷中心 / 题库设置 / 自适应学习）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 题库工作台",
          "src": "base-leader-surg/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
      "alignDetail": {
        "detailChecklist": "按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
        "subPageStatus": "PC 5页 / 移动端 3个 service-readonly 视图",
        "subModalStatus": "—",
        "funcDiff": "【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-6.1",
      "code": "6.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "题库与试卷 - 题库工作台 & 题库管理（3006题全院分布 / 两基地与科室下钻 / 终审与AI审题）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 儿外科题库工作台与题库管理",
          "src": "base-leader-surg/pc/02-工作台.png"
        },
        {
          "label": "PC 儿外科题库终审",
          "src": "base-td-surg/pc/20-qb-mgmt.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】PC 支持按儿科/儿外科及各科查看 3006 题、进入题库终审/导入/AI审题；移动端仅看题量与待审摘要",
      "alignDetail": {
        "detailChecklist": "PC 支持按儿科/儿外科及各科查看 3006 题、进入题库终审/导入/AI审题；移动端仅看题量与待审摘要",
        "subPageStatus": "—",
        "subModalStatus": "PC 审题/导入/AI审题；移动端无写操作",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 支持按儿科/儿外科及各科查看 3006 题、进入题库终审/导入/AI审题；移动端仅看题量与待审摘要",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      }
    },
    {
      "id": "base-leader-surg-tree-6.2",
      "code": "6.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "题库与试卷 - 试卷中心（草稿/已定稿/已归档 + 导入试卷 / 组卷 / 定稿 / 派生平行卷）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 儿外科试卷中心",
          "src": "base-leader-surg/pc/29-题库管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】PC 支持智能组卷、导入试卷、定稿归档与派生平行卷；移动端仅看试卷风险等级与摘要",
      "alignDetail": {
        "detailChecklist": "PC 支持智能组卷、导入试卷、定稿归档与派生平行卷；移动端仅看试卷风险等级与摘要",
        "subPageStatus": "—",
        "subModalStatus": "PC 组卷/导入/详情/派生平行卷",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 支持智能组卷、导入试卷、定稿归档与派生平行卷；移动端仅看试卷风险等级与摘要",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-6.4",
      "code": "6.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "题库与试卷 - 自适应学习管理（规则设置 / 人工复核 / 判定记录 3 Tab）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 儿外科自适应学习",
          "src": "base-leader-surg/pc/29-题库管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 支持掌握度阈值规则设置、人工复核学员申诉与判定记录追溯；移动端仅只读概览",
      "alignDetail": {
        "detailChecklist": "PC 支持掌握度阈值规则设置、人工复核学员申诉与判定记录追溯；移动端仅只读概览",
        "subPageStatus": "规则设置 / 人工复核 / 判定记录",
        "subModalStatus": "—",
        "funcDiff": "【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 支持掌握度阈值规则设置、人工复核学员申诉与判定记录追溯；移动端仅只读概览",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-7",
      "code": "7",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "评估管理（标准与计划 / 住培蓝图 / 评估资源 / 评估实施与监控 / 结果与改进）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 标准与计划",
          "src": "base-leader-surg/pc/32-标准与计划.png"
        },
        {
          "label": "PC 评估资源",
          "src": "admin-chaiyiming/pc/40-eval-resources.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
      "alignDetail": {
        "detailChecklist": "PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
        "subPageStatus": "PC 5大模块 / 移动端 1审批面板",
        "subModalStatus": "—",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-7.1",
      "code": "7.1",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "评估管理 - 标准与计划（评估目标和框架 / 评估计划 / 住培评估计划）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科标准与计划",
          "src": "base-leader-surg/pc/32-标准与计划.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】定义全院六大胜任力评估目标框架与年度住培评估计划",
      "alignDetail": {
        "detailChecklist": "定义全院六大胜任力评估目标框架与年度住培评估计划",
        "subPageStatus": "评估目标和框架 / 评估计划 / 住培评估计划",
        "subModalStatus": "—",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。定义全院六大胜任力评估目标框架与年度住培评估计划",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-7.2",
      "code": "7.2",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "评估管理 - 住培蓝图（课程蓝图 / 轮转蓝图 / 评估蓝图矩阵）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科住培蓝图",
          "src": "base-leader-surg/pc/33-住培蓝图.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
      "alignDetail": {
        "detailChecklist": "建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
        "subPageStatus": "课程蓝图 / 轮转蓝图 / 评估蓝图",
        "subModalStatus": "—",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-7.3",
      "code": "7.3",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "评估管理 - 评估资源（评估工具库 / 工具开发二级审核 / 考官与 SP 库）",
      "moduleType": "二级菜单 / 审批面板",
      "pcScreenshots": [
        {
          "label": "PC 儿外科评估资源",
          "src": "base-leader-surg/pc/34-评估资源.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "【全站纯只读监督视图】PC 管理工具库、开发任务与考官/SP库；移动端完整实现表单开发二级审核详情与审批弹窗",
      "alignDetail": {
        "detailChecklist": "PC 管理工具库、开发任务与考官/SP库；移动端完整实现表单开发二级审核详情与审批弹窗",
        "subPageStatus": "—",
        "subModalStatus": "移动端 showToolDevPanel / showToolDevDetail / showToolDevReviewModal",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。PC 管理工具库、开发任务与考官/SP库；移动端完整实现表单开发二级审核详情与审批弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-7.4",
      "code": "7.4",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "评估管理 - 评估实施与监控（学员评估 / 教师评估 / 项目评估 / OSCE 管理）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科评估实施与监控",
          "src": "base-leader-surg/pc/35-评估实施与监控.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
      "alignDetail": {
        "detailChecklist": "统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
        "subPageStatus": "学员评估 / 住培学员评估 / 教师评估 / 项目评估 / OSCE管理",
        "subModalStatus": "—",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
      "id": "base-leader-surg-tree-7.5",
      "code": "7.5",
      "role": "基地负责人 · 儿外科（沈淳）",
      "group": "partial",
      "modulePath": "评估管理 - 结果与改进（结果分析 / 反馈与报告中心）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 儿外科结果与改进",
          "src": "base-leader-surg/pc/36-结果与改进.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "【全站纯只读监督视图】全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
      "alignDetail": {
        "detailChecklist": "全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
        "subPageStatus": "结果分析 / 反馈与报告中心",
        "subModalStatus": "—",
        "funcDiff": "PC 端为基地负责人只读监督权限（不参与具体事务审批，仅查看大盘与进度）。【儿外科基地唯一终审】数据范围严格隔离为儿外科专业基地，具备本基地课程/题库/成果/教学活动/结业唯一终审与签批权；当前移动端无独立入口。全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../surgery-base-leader.html",
        "mobileUrl": "../移动端/admin-tdesign.html?role=surgery-base-leader"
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
    }
  ]
};
