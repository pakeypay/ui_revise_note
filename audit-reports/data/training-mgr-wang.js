// 角色原子级树形走查数据：进修管理员（王颖雯老师）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["training-mgr-wang"] = {
  "roleKey": "training-mgr-wang",
  "roleName": "进修管理员（王颖雯老师）",
  "group": "partial",
  "pcEntry": "王颖雯老师.html",
  "mobileEntry": "",
  "updatedAt": "2026-12-21",
  "placeholders": [
    {
      "id": "wyw-ph-01",
      "platform": "移动端",
      "role": "进修管理员（王颖雯老师）",
      "tab": "全角色入口",
      "level": "整端缺失",
      "feature": "进修管理员（王颖雯老师）移动端入口整体缺失",
      "status": "⏸️ 待客户勾选后再建（C类·待明天复核）｜原：功能缺失",
      "detail": "【⏸️ 待客户勾选后再建（C类·待明天复核）】按约定 C 类缺失移动端入口/视角待客户在对比清单勾选后再统一开发。原说明：nav.html 标注进修管理员移动端缺失；移动端未配置 continuing-manager 角色。",
      "codeRef": "nav.html; 移动端/shared/mobile-role-registry.js",
      "screenshot": "training-mgr-wang/pc/01-landing.png",
      "jumpUrl": "../王颖雯老师.html"
    },
    {
      "id": "wyw-ph-02",
      "platform": "PC端",
      "role": "进修管理员（王颖雯老师）",
      "tab": "侧边栏角色菜单隔离度",
      "level": "权限边界问题",
      "feature": "王颖雯老师.html 虽声明 data-role=\"continuing-manager\"，但 RoleNav 复用全量管理员 43 项菜单（含住培管理员柴老师工作台新方案等）",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：权限未收敛 / 菜单复用过宽",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：实测 RoleNav 中未为 continuing-manager 定义独立精简菜单，导致进修管理员侧边栏出现住培专属工作台与全院轮转菜单，需按进修业务（进修课程/报名/证书/评估/进修生用户）收敛。",
      "codeRef": "王颖雯老师.html:body; shared/js/nav-render.js",
      "screenshot": "training-mgr-wang/pc/01-landing.png",
      "jumpUrl": "../王颖雯老师.html"
    }
  ],
  "comparisons": [
    {
      "id": "training-mgr-wang-tree-1",
      "code": "1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转管理（大模块总览）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 轮转工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 含 6 个菜单/50+ 原子子功能；移动端几乎空白（仅教学活动为假 Toast 弹窗）",
      "alignDetail": {
        "detailChecklist": "展开下方 1.1~1.6 逐 Tab、逐按钮、逐弹窗决策移动端是否需要保留具体小功能（如催办提醒、请假登记、发起院级活动等）",
        "subPageStatus": "PC 6个菜单含9个子Tab",
        "subModalStatus": "PC 45+ 弹窗与抽屉",
        "funcDiff": "PC 含 6 个菜单/50+ 原子子功能；移动端几乎空白（仅教学活动为假 Toast 弹窗）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-1.1",
      "code": "1.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转管理 - 轮转工作台（及轮转进度/要求配置）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 轮转工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
        "funcDiff": "PC 含轮转概览(3主题)+数据导出+轮转进度+轮转要求配置；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.1",
      "code": "1.1.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 轮转与出科看板（基地KPI/分布图/各科进度/考核质量）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 轮转与出科看板",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「轮转看板与预警」「提醒未出科学员」「提醒未达标科室」3 个独立全屏入口，实时计算 Rotations.STUDENTS（180 名住培生）",
      "alignDetail": {
        "detailChecklist": "展示在培/在科/实出/待出科/待补考/合格率及多图表下钻（reasonDrawer/qualityDeptDrawer/passRateDrawer/studentDrawer）",
        "subPageStatus": "支持点击科室下钻 L3 单科视图",
        "subModalStatus": "待出科原因抽屉/合格率明细抽屉/学员成绩与轮转手册抽屉",
        "funcDiff": "展示在培/在科/实出/待出科/待补考/合格率及多图表下钻（reasonDrawer/qualityDeptDrawer/passRateDrawer/studentDrawer）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.2",
      "code": "1.1.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转与出科 - 「批量提醒未出科」弹窗",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 批量提醒未出科弹窗",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.3",
      "code": "1.1.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 科室教学月报（含活动明细/360明细抽屉）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 科室教学月报",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
        "funcDiff": "按月督导各科小讲课/查房/病例讨论/360达标情况，点击单元格下钻明细抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.4",
      "code": "1.1.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转工作台 - 科室教学月报 - 「批量提醒未达标」弹窗",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 批量提醒未达标弹窗",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.5",
      "code": "1.1.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转概览 - 教师工作量（含教师4维明细抽屉）",
      "moduleType": "页面子Tab",
      "pcScreenshots": [
        {
          "label": "PC 教师工作量",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
        "funcDiff": "统计带教人数/责任导师人数/出科考官次数/教学活动次数，点击柱条看4Tab抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.6",
      "code": "1.1.6",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转工作台 - 数据导出 Tab（主题/板块/字段细选 + 批量成绩单PDF/Word/Excel）",
      "moduleType": "页面Tab",
      "pcScreenshots": [
        {
          "label": "PC 数据导出Tab",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
        "funcDiff": "自定义勾选导出字段、批量导出个人成绩单PDF/Word与Excel",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.7",
      "code": "1.1.7",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转工作台 - 轮转进度（两基地筛选 + 查看学员轮转手册抽屉）",
      "moduleType": "二级子页 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转进度列表",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
        "funcDiff": "按基地/招收年度/科室/状态检索学员轮转进度，点「详情」打开轮转手册抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.8",
      "code": "1.1.8",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 教学活动类型字典（增删改）",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 教学活动类型字典",
          "src": "training-mgr-wang/pc/10-教学活动.png"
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
        "funcDiff": "维护全院教学活动类型字典，支持新增/删除与保存校验",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.9",
      "code": "1.1.9",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 教学活动审核策略",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 教学活动审核策略",
          "src": "training-mgr-wang/pc/10-教学活动.png"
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
        "funcDiff": "配置系统自动初筛预设与教学活动审核流规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.1.10",
      "code": "1.1.10",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转要求配置 - 基地培养标准（轮转通用要求 / 出科考核要求 / 科室专项培养指标）",
      "moduleType": "二级子页 / 配置项",
      "pcScreenshots": [
        {
          "label": "PC 基地轮转通用要求",
          "src": "training-mgr-wang/pc/11-考核管理.png"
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
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；配置儿科/儿外科大病历、小结、教学活动、出科前置条件、补考规则及各科病种/技能/手术/抢救指标（含Excel导入抽屉）",
      "alignDetail": {
        "detailChecklist": "配置儿科/儿外科大病历、小结、教学活动、出科前置条件、补考规则及各科病种/技能/手术/抢救指标（含Excel导入抽屉）",
        "subPageStatus": "—",
        "subModalStatus": "importVisible导入预览抽屉",
        "funcDiff": "配置儿科/儿外科大病历、小结、教学活动、出科前置条件、补考规则及各科病种/技能/手术/抢救指标（含Excel导入抽屉）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2",
      "code": "1.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转管理 - 轮转安排（甘特图排班与科室负荷）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 学员排班甘特图",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
        "subPageStatus": "学员排班 / 科室排班",
        "subModalStatus": "22个抽屉与弹窗",
        "funcDiff": "PC 含学员排班/科室排班双视图及 22 个排班/AI/导入/规则/请假/发布抽屉弹窗；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2.1",
      "code": "1.2.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转安排 - 学员排班甘特图 & 批量调整弹窗",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学员排班甘特图",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
        },
        {
          "label": "PC 批量调整弹窗",
          "src": "admin-chaiyiming/pc/rot-16-sched-batch-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
      "alignDetail": {
        "detailChecklist": "36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
        "subPageStatus": "—",
        "subModalStatus": "chooseVisible（批量调整/手动排班）+ manualVisible（手动安排轮转）",
        "funcDiff": "36个月甘特图拖拽、缩放、基地/届别筛选、批量调整/手动排班弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2.2",
      "code": "1.2.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转安排 - 「异常提醒」抽屉（科室人员不足 / 学员时长不足）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 异常提醒抽屉",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
      "alignDetail": {
        "detailChecklist": "按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
        "subPageStatus": "—",
        "subModalStatus": "issueDrawer（2个Tab）",
        "funcDiff": "按科室/学员双视角查看排班缺口，支持忽略/恢复/快速定位处理",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2.3",
      "code": "1.2.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转安排 - 「开始排班 → AI 排班」抽屉（配置与方案Diff预览）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC AI排班抽屉",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
      "alignDetail": {
        "detailChecklist": "两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
        "subPageStatus": "—",
        "subModalStatus": "aiDrawer + previewIssueVisible + previewDiffVisible",
        "funcDiff": "两步向导：配置名册/顺延规则 → AI 生成方案并预览学员/负荷 Diff 与异常明细",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2.4",
      "code": "1.2.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转安排 - 「开始排班 → 导入 Excel」抽屉（下载模板与导入）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC Excel排班导入抽屉",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
      "alignDetail": {
        "detailChecklist": "下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
        "subPageStatus": "—",
        "subModalStatus": "importDrawer + rosterDrawer",
        "funcDiff": "下载 xlsx 模板并导入既有轮转安排或轮转学员名册",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2.5",
      "code": "1.2.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转安排 - 「更多功能 → 规则设置」抽屉（科室容量/阶段/常驻顺延规则）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转规则设置抽屉",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；配置轮转科室月容量、阶段、例外与顺延规则",
      "alignDetail": {
        "detailChecklist": "配置轮转科室月容量、阶段、例外与顺延规则",
        "subPageStatus": "—",
        "subModalStatus": "ruleDrawer + batchCapVisible + picker弹窗",
        "funcDiff": "配置轮转科室月容量、阶段、例外与顺延规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2.6",
      "code": "1.2.6",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转安排 - 「更多功能 → 请假登记」抽屉（写入轮转顺延计划）",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 请假登记抽屉",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2.7",
      "code": "1.2.7",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转安排 - 「发布轮转计划 / 发布记录 / 历年记录」抽屉",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 发布记录抽屉",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
        },
        {
          "label": "PC 历年轮转记录抽屉",
          "src": "admin-chaiyiming/pc/rot-22-sched-history-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
      "alignDetail": {
        "detailChecklist": "核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
        "subPageStatus": "—",
        "subModalStatus": "publishVisible + publishDiffVisible + recordVisible + historyVisible",
        "funcDiff": "核验阻断项后发布计划、查看更新明细、追溯历次发布批次及导出近五届记录",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.2.8",
      "code": "1.2.8",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转安排 - 科室排班视图（月度负荷 / 人员对调 / 机动学员名单）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 科室排班视图",
          "src": "training-mgr-wang/pc/09-轮转安排.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
      "alignDetail": {
        "detailChecklist": "按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
        "subPageStatus": "—",
        "subModalStatus": "deptMonthVisible + swapDrawerVisible + floatListDrawerVisible",
        "funcDiff": "按科室×月份查看负荷，点击单元格打开人员名单/调配对调/机动学员指派抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.3",
      "code": "1.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转管理 - 教学活动（全院活动督导与院级活动发起）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 教学活动列表",
          "src": "training-mgr-wang/pc/10-教学活动.png"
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
        "funcDiff": "PC 含列表/热力图/签到管理/发起院级活动/台账导出；移动端仅为假 Toast 列表弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-1.3.1",
      "code": "1.3.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "教学活动 - 列表视图与活动详情页（含资料预览/随堂测验答卷）",
      "moduleType": "页面Tab / 三级子页",
      "pcScreenshots": [
        {
          "label": "PC 教学活动列表",
          "src": "training-mgr-wang/pc/10-教学活动.png"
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
        "funcDiff": "PC 支持跨基地筛选与进入活动详情页查看资料/考勤/测验答卷；移动端无详情页且按钮全假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-1.3.2",
      "code": "1.3.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "教学活动 - 「发起院级活动」表单页（含引用资源库/批量粘贴名单）",
      "moduleType": "主要功能按钮 / 三级子页",
      "pcScreenshots": [
        {
          "label": "PC 发起院级活动表单页",
          "src": "training-mgr-wang/pc/10-教学活动.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.3.3",
      "code": "1.3.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "教学活动 - 「导出迎检台账」弹窗（含 A4 横向打印预览）",
      "moduleType": "主要功能按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 导出迎检台账弹窗",
          "src": "training-mgr-wang/pc/10-教学活动.png"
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
        "funcDiff": "按住培迎检标准导出教学活动台账并支持 A4 横向打印预览",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.3.4",
      "code": "1.3.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "教学活动 - 「热力图」视图（含次数达标要求与单元格下钻抽屉）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 教学活动热力图",
          "src": "training-mgr-wang/pc/10-教学活动.png"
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
        "funcDiff": "按科室×活动类型热力图监控开展频次，支持点击下钻明细与查看达标规则",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.3.5",
      "code": "1.3.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "教学活动 - 「签到管理」视图与「配置签到时间」弹窗（支持批量配置）",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 签到管理视图",
          "src": "training-mgr-wang/pc/10-教学活动.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.4",
      "code": "1.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转管理 - 考核管理（入基地/日常/出科/年度 4 类考核）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 入基地技能考",
          "src": "training-mgr-wang/pc/11-考核管理.png"
        },
        {
          "label": "PC 出科考核",
          "src": "admin-chaiyiming/pc/rot-37-exam-exit.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 含 4 个一级考核页签及全套建考/成绩/补考抽屉；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含 4 个一级考核页签及全套建考/成绩/补考抽屉；移动端无",
        "subPageStatus": "入基地技能考 / 日常考核 / 出科考核 / 年度考核",
        "subModalStatus": "10+ 抽屉与弹窗",
        "funcDiff": "PC 含 4 个一级考核页签及全套建考/成绩/补考抽屉；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.4.1",
      "code": "1.4.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "考核管理 - 入基地技能考（列表 + 新建考试抽屉 + 成绩汇总抽屉）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 入基地技能考列表",
          "src": "training-mgr-wang/pc/11-考核管理.png"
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
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
      "alignDetail": {
        "detailChecklist": "发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
        "subPageStatus": "—",
        "subModalStatus": "createVisible（分步建考抽屉）+ scoreVisible（成绩汇总抽屉）",
        "funcDiff": "发起新入培住培生技能基线考（配课程/免修线/考官/考生组）并查看分课程成绩汇总",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.4.2",
      "code": "1.4.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "考核管理 - 日常考核（预警监控 + 考核明细抽屉 + 大病历评分/照片弹窗）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 日常考核列表",
          "src": "training-mgr-wang/pc/11-考核管理.png"
        },
        {
          "label": "PC 日常考核明细抽屉",
          "src": "admin-chaiyiming/pc/rot-36-exam-daily-detail-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
      "alignDetail": {
        "detailChecklist": "监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
        "subPageStatus": "—",
        "subModalStatus": "detailVisible + hbEvalVisible + hbPhotoVisible",
        "funcDiff": "监控在科过程预警，下钻查看过程概览、只读手册、大病历评分表及照片附件",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.4.3",
      "code": "1.4.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "考核管理 - 出科考核（6 状态子Tab + 详情抽屉 + 批量成绩单PDF/Word导出）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 出科考核列表",
          "src": "training-mgr-wang/pc/11-考核管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；住培管理员以全院只读督导视角查看未发布/已发布/待提交/已提交/待补考/基地复核 6 状态并批量导出个人成绩单",
      "alignDetail": {
        "detailChecklist": "住培管理员以全院只读督导视角查看未发布/已发布/待提交/已提交/待补考/基地复核 6 状态并批量导出个人成绩单",
        "subPageStatus": "—",
        "subModalStatus": "ExitDetailDrawer + 临床操作评分表原图/表单弹窗",
        "funcDiff": "住培管理员以全院只读督导视角查看未发布/已发布/待提交/已提交/待补考/基地复核 6 状态并批量导出个人成绩单",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.4.4",
      "code": "1.4.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "考核管理 - 年度考核（理论上传导入 / OSCE成绩 / 课程终结性 / 规则设置）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 年度考核",
          "src": "training-mgr-wang/pc/11-考核管理.png"
        },
        {
          "label": "PC 上传理论成绩抽屉",
          "src": "admin-chaiyiming/pc/rot-40-exam-annual-upload-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
      "alignDetail": {
        "detailChecklist": "分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
        "subPageStatus": "—",
        "subModalStatus": "theory_import抽屉 + import_detail + osceScoreDrawer + courseScoreDrawer",
        "funcDiff": "分年度/基地管理理论成绩导入、OSCE成绩下钻、课程终结性成绩及基地规则配置",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.4.5",
      "code": "1.4.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "考核管理 - 年度考核 - 「年度补考」子视图（登记理论补考 / 批量发起OSCE补考）",
      "moduleType": "页面子Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 年度补考子视图",
          "src": "training-mgr-wang/pc/11-考核管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
      "alignDetail": {
        "detailChecklist": "集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
        "subPageStatus": "—",
        "subModalStatus": "annualMakeupEdit登记理论补考弹窗",
        "funcDiff": "集中筛选不及格学员，登记理论补考成绩或勾选批量发起年度 OSCE 补考",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.5",
      "code": "1.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转管理 - 责任导师分配（双选统筹与台账）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 责任导师-学员视角",
          "src": "training-mgr-wang/pc/12-责任导师分配.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
        "subPageStatus": "学员视角 / 教师视角",
        "subModalStatus": "10个抽屉与弹窗",
        "funcDiff": "PC 含学员/教师双视角、开启互选、调配换绑、人数上限设置与电子协议台账；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.5.1",
      "code": "1.5.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "责任导师分配 - 学员视角（未绑定/已绑定筛选 + 分配/更换/解绑/电子协议弹窗）",
      "moduleType": "页面Tab / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学员视角列表",
          "src": "training-mgr-wang/pc/12-责任导师分配.png"
        },
        {
          "label": "PC 分配/更换导师弹窗",
          "src": "admin-chaiyiming/pc/rot-45-mentor-bind-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
      "alignDetail": {
        "detailChecklist": "开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
        "subPageStatus": "—",
        "subModalStatus": "bindVisible / transferModalVisible / unbindModalVisible / agrModal / mutualStartVisible",
        "funcDiff": "开启/修改互选截止时间、一键催办学员与导师、手动分配/更换/解绑及预览三方电子协议书",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.5.2",
      "code": "1.5.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "责任导师分配 - 「协议与变更台账」抽屉 & 「带教人数设置」抽屉",
      "moduleType": "主要功能按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 协议与变更台账抽屉",
          "src": "training-mgr-wang/pc/12-责任导师分配.png"
        },
        {
          "label": "PC 带教人数设置抽屉",
          "src": "admin-chaiyiming/pc/rot-44-mentor-quota-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
      "alignDetail": {
        "detailChecklist": "追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
        "subPageStatus": "—",
        "subModalStatus": "ledgerVisible（2Tab）+ respSettingsVisible",
        "funcDiff": "追溯全部电子协议与换绑日志（导出CSV）；批量设定各导师最大带教名额",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.5.3",
      "code": "1.5.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "责任导师分配 - 教师视角（带教负荷统计 + 导师档案抽屉 + 导出CSV）",
      "moduleType": "页面Tab / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 教师视角列表",
          "src": "training-mgr-wang/pc/12-责任导师分配.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
      "alignDetail": {
        "detailChecklist": "按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
        "subPageStatus": "—",
        "subModalStatus": "mentor-profile-drawer",
        "funcDiff": "按科室与统计周期查看每位责任导师带教人数，点击看导师履历抽屉",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.6",
      "code": "1.6",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "轮转管理 - 结业办理（结业核验与终审签批）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 结业信息列表",
          "src": "training-mgr-wang/pc/13-结业办理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
        "subPageStatus": "结业信息列表",
        "subModalStatus": "结业申请审核抽屉 / 轮转生涯全息档案抽屉",
        "funcDiff": "PC 含结业列表、批量确认结业、上海Excel导出、轮转生涯全息档案与结业申请终审抽屉；移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.6.1",
      "code": "1.6.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "结业办理 - 结业列表、卡点内联标注、批量确认结业与导出名单",
      "moduleType": "页面主视图 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 结业信息列表",
          "src": "training-mgr-wang/pc/13-结业办理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
      "alignDetail": {
        "detailChecklist": "按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
        "subPageStatus": "—",
        "subModalStatus": "Modal.confirm批量确认对话框",
        "funcDiff": "按届别/状态筛选应结业学员、内联填写卡点归因、批量标注异常/确认结业及导出上报Excel",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-1.6.2",
      "code": "1.6.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "结业办理 - 「轮转生涯」全息档案抽屉 & 「审核」结业申请终审抽屉",
      "moduleType": "行操作按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 轮转生涯全息档案抽屉",
          "src": "training-mgr-wang/pc/13-结业办理.png"
        },
        {
          "label": "PC 结业申请审核抽屉",
          "src": "admin-chaiyiming/pc/rot-49-grad-audit-drawer.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
      "alignDetail": {
        "detailChecklist": "调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
        "subPageStatus": "—",
        "subModalStatus": "轮转生涯抽屉 + 结业申请审核抽屉",
        "funcDiff": "调阅学员三年完整轮转/考核/手册全息档案，执行驳回申请或审核通过并确认结业",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-3",
      "code": "3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "菜单（院级工作台 / 数据汇总 / 教学日历）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 通用工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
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
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-3.1",
      "code": "3.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "菜单 - 工作台（通用角色工作台：全局搜索⌘K / 待办与审批 / 本周日程 / 添加常用）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 通用工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 含全局搜索、待办与审批、本周教学日程、常用功能自定义与分组胶囊；移动端收口为 3-Tab 与全部服务弹窗（身份写死王院长）",
      "alignDetail": {
        "detailChecklist": "PC 含全局搜索、待办与审批、本周教学日程、常用功能自定义与分组胶囊；移动端收口为 3-Tab 与全部服务弹窗（身份写死王院长）",
        "subPageStatus": "—",
        "subModalStatus": "PC 添加常用弹窗 / 移动端全部服务与审批详情弹窗",
        "funcDiff": "PC 含全局搜索、待办与审批、本周教学日程、常用功能自定义与分组胶囊；移动端收口为 3-Tab 与全部服务弹窗（身份写死王院长）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      }
    },
    {
      "id": "training-mgr-wang-tree-3.2",
      "code": "3.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "菜单 - 王颖雯老师工作台 / 新方案 / 新方案2（3 套实验工作台方案）",
      "moduleType": "二级菜单（3 页）",
      "pcScreenshots": [
        {
          "label": "PC 王颖雯老师工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；含同色小卡片/分组大卡片切换、自定义置顶、12 项实时预警指标卡（与「工作台」重复，建议收敛定稿唯一版本）",
      "alignDetail": {
        "detailChecklist": "含同色小卡片/分组大卡片切换、自定义置顶、12 项实时预警指标卡（与「工作台」重复，建议收敛定稿唯一版本）",
        "subPageStatus": "—",
        "subModalStatus": "自定义置顶弹窗",
        "funcDiff": "含同色小卡片/分组大卡片切换、自定义置顶、12 项实时预警指标卡（与「工作台」重复，建议收敛定稿唯一版本）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-3.3",
      "code": "3.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "菜单 - 数据汇总（师资/学员/课程/评估/物资/空间 6 维大盘）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 数据汇总大盘",
          "src": "training-mgr-wang/pc/19-空间工作台.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-3.4",
      "code": "3.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "菜单 - 教学日历（日历月/周/议程三视图 + 科室矩阵视角 + 发布通知）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 教学日历",
          "src": "training-mgr-wang/pc/07-教学日历.png"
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
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；聚合全院课程/教学活动/考试评估，支持月/周/议程/科室矩阵 4 种视图、类型与对象筛选及「发布通知」",
      "alignDetail": {
        "detailChecklist": "聚合全院课程/教学活动/考试评估，支持月/周/议程/科室矩阵 4 种视图、类型与对象筛选及「发布通知」",
        "subPageStatus": "教学日历 / 科室矩阵视角",
        "subModalStatus": "—",
        "funcDiff": "聚合全院课程/教学活动/考试评估，支持月/周/议程/科室矩阵 4 种视图、类型与对象筛选及「发布通知」",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      }
    },
    {
      "id": "training-mgr-wang-tree-3.5",
      "code": "3.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "菜单 - 移动端消息中心 & 异常上报（移动端专属快捷面板）",
      "moduleType": "弹窗面板（移动端）",
      "pcScreenshots": [
        {
          "label": "PC 菜单 - 移动端消息中心 & 异常上报（移动端专属快捷面",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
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
        "pcUrl": "../王颖雯老师.html",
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
        "reason": "消息中心与身份切换必须保留；异常上报需接真实工单或移除"
      },
      "detail": {
        "detailChecklist": "【已整改】已彻底删除 PC 不存在的「异常上报」，保留消息中心与身份切换",
        "funcDiff": "【已整改】已彻底删除 PC 不存在的「异常上报」，保留消息中心与身份切换"
      }
    },
    {
      "id": "training-mgr-wang-tree-5",
      "code": "5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "物资管理（工作台 / 使用归还 / 物资档案 / 维保 / 盘点）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 物资工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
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
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-5.1",
      "code": "5.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "物资管理 - 物资工作台（搜索⌘K / 年度物资 / 建单 / 准备 / 补货 / 维护）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 物资工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
      "alignDetail": {
        "detailChecklist": "全院技能中心模型/设备/耗材运行态势、库存预警与快捷作业入口",
        "subPageStatus": "—",
        "subModalStatus": "年度物资/建单/补货",
        "funcDiff": "全院技能中心模型/设备/耗材运行态势、库存预警与快捷作业入口",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-5.2",
      "code": "5.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "物资管理 - 物资使用与归还（教学使用 / 临时借用双Tab + 去准备 / 去核对 / 归还签收）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 物资使用与归还",
          "src": "training-mgr-wang/pc/23-物资工作台.png"
        },
        {
          "label": "PC 教学使用/临时借用",
          "src": "admin-chaiyiming/pc/rest-05-02-matusage-2.png"
        }
      ],
      "mobileScreenshots": [],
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-5.3",
      "code": "5.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "物资管理 - 物资档案（390项全量台账 / 5大分类 / 入库 / 导出RFID标签）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 物资档案",
          "src": "training-mgr-wang/pc/23-物资工作台.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-5.4",
      "code": "5.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "物资管理 - 维保管理（维修管理 / 保养管理双Tab + 新建维修单 / 建单 / 详情 / 完成）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 维保管理",
          "src": "training-mgr-wang/pc/23-物资工作台.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-5.5",
      "code": "5.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "物资管理 - 盘点管理（刷新结果 / 导出盘点结果 / 已盘到·未盘到·异常 / 详情）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 盘点管理",
          "src": "training-mgr-wang/pc/23-物资工作台.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-7",
      "code": "7",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "师生管理（师生工作台 / 师资 / 学员 / 成果 / 发证）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 师生工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
      "alignDetail": {
        "detailChecklist": "PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
        "subPageStatus": "PC 5页",
        "subModalStatus": "PC 含导入/导出/审批/档案/模板等全套弹窗",
        "funcDiff": "PC 含 5 页完整台账与审批；移动端仅假 Toast 证书发放面板 + 待办流轻审",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-7.1",
      "code": "7.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "师生管理 - 师生工作台（基地切换 / 排行榜·热力图 / 配置展示内容）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 师生工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
      "alignDetail": {
        "detailChecklist": "按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
        "subPageStatus": "—",
        "subModalStatus": "配置展示内容面板",
        "funcDiff": "按儿科/儿外科/两基地共用维度展示师资与学员规模排行榜及热力图",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-7.2",
      "code": "7.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "师生管理 - 师资管理（医师师资 + 批量导入 / 准入规则 / 遴选本院师资 / 审批详情；注：护理等4Tab待开发）",
      "moduleType": "二级菜单 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 师资管理",
          "src": "training-mgr-wang/pc/30-师资管理.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-7.3",
      "code": "7.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "师生管理 - 学员管理（临床医学 / 住院医师 + 导入名单 / 导出名单 / 历史学员 / 个人档案）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学员管理",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
      "alignDetail": {
        "detailChecklist": "维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
        "subPageStatus": "—",
        "subModalStatus": "导入住院医师名单 / 导出名单 / 档案抽屉",
        "funcDiff": "维护全院住院医师与历史培训学员名册、Excel 批量导入导出及个人全息档案查看",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-7.4",
      "code": "7.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "师生管理 - 成果管理（待审批/已通过/已驳回 + 代申报 / 审批 / 详情 / 导出记录）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 成果管理",
          "src": "training-mgr-wang/pc/02-工作台.png"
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
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-7.5",
      "code": "7.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "师生管理 - 发证管理（证书管理 / 证书模板管理 + 证书发放 / 已发名册）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 发证管理",
          "src": "training-mgr-wang/pc/02-工作台.png"
        },
        {
          "label": "PC 证书模板管理Tab",
          "src": "admin-chaiyiming/pc/rest-07-05-cert-3.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】独立全屏「发证管理」页，直连 FdekCertificates.list（FDCH-2026-008821 等），支持「撤销证书」",
      "alignDetail": {
        "detailChecklist": "PC 维护电子证书模板、批量发放与已发名册；移动端证书发放确认按钮仅假 Toast",
        "subPageStatus": "证书管理 / 证书模板管理",
        "subModalStatus": "—",
        "funcDiff": "PC 维护电子证书模板、批量发放与已发名册；移动端证书发放确认按钮仅假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
        "reason": "批量发证与模板设计仅PC，移动端裁撤假Toast面板"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「发证管理」页，直连 FdekCertificates.list（FDCH-2026-008821 等），支持「撤销证书」",
        "funcDiff": "【已双端对齐】独立全屏「发证管理」页，直连 FdekCertificates.list（FDCH-2026-008821 等），支持「撤销证书」",
        "fieldDiff": "字段与按钮对齐 PC pages/发证管理/page.js",
        "mockDiff": "共用 shared/data/certificates.js"
      }
    },
    {
      "id": "training-mgr-wang-tree-8",
      "code": "8",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "题库与试卷（题库工作台 / 题库管理 / 试卷中心 / 题库设置 / 自适应学习）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 题库工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
      "alignDetail": {
        "detailChecklist": "按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
        "subPageStatus": "PC 5页 / 移动端 3个 service-readonly 视图",
        "subModalStatus": "—",
        "funcDiff": "按已确认口径：PC 5 页全量审题/组卷/规则配置；移动端 3 页纯只读风控摘要（不展题干答案）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-8.1",
      "code": "8.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "题库与试卷 - 题库工作台 & 题库管理（3006题全院分布 / 两基地与科室下钻 / 终审与AI审题）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 题库工作台",
          "src": "training-mgr-wang/pc/02-工作台.png"
        },
        {
          "label": "PC 题库管理",
          "src": "admin-chaiyiming/pc/34-qb-mgmt.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 支持按儿科/儿外科及各科查看 3006 题、进入题库终审/导入/AI审题；移动端仅看题量与待审摘要",
      "alignDetail": {
        "detailChecklist": "PC 支持按儿科/儿外科及各科查看 3006 题、进入题库终审/导入/AI审题；移动端仅看题量与待审摘要",
        "subPageStatus": "—",
        "subModalStatus": "PC 审题/导入/AI审题；移动端无写操作",
        "funcDiff": "PC 支持按儿科/儿外科及各科查看 3006 题、进入题库终审/导入/AI审题；移动端仅看题量与待审摘要",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-8.2",
      "code": "8.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "题库与试卷 - 试卷中心（草稿/已定稿/已归档 + 导入试卷 / 组卷 / 定稿 / 派生平行卷）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 试卷中心",
          "src": "training-mgr-wang/pc/35-题库管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 支持智能组卷、导入试卷、定稿归档与派生平行卷；移动端仅看试卷风险等级与摘要",
      "alignDetail": {
        "detailChecklist": "PC 支持智能组卷、导入试卷、定稿归档与派生平行卷；移动端仅看试卷风险等级与摘要",
        "subPageStatus": "—",
        "subModalStatus": "PC 组卷/导入/详情/派生平行卷",
        "funcDiff": "PC 支持智能组卷、导入试卷、定稿归档与派生平行卷；移动端仅看试卷风险等级与摘要",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-8.3",
      "code": "8.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "题库与试卷 - 题库设置（标签字典 / 组卷与考试规则 / 题型 / 胜任力 4 Tab）",
      "moduleType": "二级菜单（4 子Tab）",
      "pcScreenshots": [
        {
          "label": "PC 题库设置",
          "src": "training-mgr-wang/pc/35-题库管理.png"
        },
        {
          "label": "PC 题型配置Tab",
          "src": "admin-chaiyiming/pc/rest-08-04-qbset-2.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；配置病种标签字典、组卷规则、支持题型与胜任力映射",
      "alignDetail": {
        "detailChecklist": "配置病种标签字典、组卷规则、支持题型与胜任力映射",
        "subPageStatus": "标签字典 / 组卷与考试规则 / 题型 / 胜任力",
        "subModalStatus": "—",
        "funcDiff": "配置病种标签字典、组卷规则、支持题型与胜任力映射",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-8.4",
      "code": "8.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "题库与试卷 - 自适应学习管理（规则设置 / 人工复核 / 判定记录 3 Tab）",
      "moduleType": "二级菜单 / 只读页",
      "pcScreenshots": [
        {
          "label": "PC 自适应学习管理",
          "src": "training-mgr-wang/pc/35-题库管理.png"
        },
        {
          "label": "PC 规则与复核Tab",
          "src": "admin-chaiyiming/pc/rest-08-05-adapt-1.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 支持掌握度阈值规则设置、人工复核学员申诉与判定记录追溯；移动端仅只读概览",
      "alignDetail": {
        "detailChecklist": "PC 支持掌握度阈值规则设置、人工复核学员申诉与判定记录追溯；移动端仅只读概览",
        "subPageStatus": "规则设置 / 人工复核 / 判定记录",
        "subModalStatus": "—",
        "funcDiff": "PC 支持掌握度阈值规则设置、人工复核学员申诉与判定记录追溯；移动端仅只读概览",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
        "reason": "规则留PC，移动端只读看复核积压数"
      }
    },
    {
      "id": "training-mgr-wang-tree-9",
      "code": "9",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "评估管理（标准与计划 / 住培蓝图 / 评估资源 / 评估实施与监控 / 结果与改进）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 标准与计划",
          "src": "training-mgr-wang/pc/39-标准与计划.png"
        },
        {
          "label": "PC 评估资源",
          "src": "admin-chaiyiming/pc/40-eval-resources.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
      "alignDetail": {
        "detailChecklist": "PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
        "subPageStatus": "PC 5大模块 / 移动端 1审批面板",
        "subModalStatus": "—",
        "funcDiff": "PC 含 5 大重组评估治理模块（16 个细分能力）；移动端精准收口「评估表单二级审核」1 个真实审批闭环",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-9.1",
      "code": "9.1",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "评估管理 - 标准与计划（评估目标和框架 / 评估计划 / 住培评估计划）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 标准与计划",
          "src": "training-mgr-wang/pc/39-标准与计划.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；定义全院六大胜任力评估目标框架与年度住培评估计划",
      "alignDetail": {
        "detailChecklist": "定义全院六大胜任力评估目标框架与年度住培评估计划",
        "subPageStatus": "评估目标和框架 / 评估计划 / 住培评估计划",
        "subModalStatus": "—",
        "funcDiff": "定义全院六大胜任力评估目标框架与年度住培评估计划",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-9.2",
      "code": "9.2",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "评估管理 - 住培蓝图（课程蓝图 / 轮转蓝图 / 评估蓝图矩阵）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 住培蓝图",
          "src": "training-mgr-wang/pc/40-住培蓝图.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
      "alignDetail": {
        "detailChecklist": "建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
        "subPageStatus": "课程蓝图 / 轮转蓝图 / 评估蓝图",
        "subModalStatus": "—",
        "funcDiff": "建立课程、轮转、评估工具与胜任力/EPA 的二维蓝图映射矩阵",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-9.3",
      "code": "9.3",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "评估管理 - 评估资源（评估工具库 / 工具开发二级审核 / 考官与 SP 库）",
      "moduleType": "二级菜单 / 审批面板",
      "pcScreenshots": [
        {
          "label": "PC 评估资源",
          "src": "training-mgr-wang/pc/41-评估资源.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；PC 管理工具库、开发任务与考官/SP库；移动端完整实现表单开发二级审核详情与审批弹窗",
      "alignDetail": {
        "detailChecklist": "PC 管理工具库、开发任务与考官/SP库；移动端完整实现表单开发二级审核详情与审批弹窗",
        "subPageStatus": "—",
        "subModalStatus": "移动端 showToolDevPanel / showToolDevDetail / showToolDevReviewModal",
        "funcDiff": "PC 管理工具库、开发任务与考官/SP库；移动端完整实现表单开发二级审核详情与审批弹窗",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
        "mobileUrl": ""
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
      "id": "training-mgr-wang-tree-9.4",
      "code": "9.4",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "评估管理 - 评估实施与监控（学员评估 / 教师评估 / 项目评估 / OSCE 管理）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 评估实施与监控",
          "src": "training-mgr-wang/pc/42-评估实施与监控.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
      "alignDetail": {
        "detailChecklist": "统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
        "subPageStatus": "学员评估 / 住培学员评估 / 教师评估 / 项目评估 / OSCE管理",
        "subModalStatus": "—",
        "funcDiff": "统筹全院学员评估、教师评估、项目评估与 OSCE 多站考务编排监控",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-9.5",
      "code": "9.5",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "评估管理 - 结果与改进（结果分析 / 反馈与报告中心）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 结果与改进",
          "src": "training-mgr-wang/pc/43-结果与改进.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
      "alignDetail": {
        "detailChecklist": "全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
        "subPageStatus": "结果分析 / 反馈与报告中心",
        "subModalStatus": "—",
        "funcDiff": "全院评估数据多维对比分析、里程碑分布与年度反馈报告生成导出",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
      "id": "training-mgr-wang-tree-10",
      "code": "10",
      "role": "进修管理员（王颖雯老师）",
      "group": "partial",
      "modulePath": "用户与权限（用户管理：账号列表 / 角色授权 / 批量导入）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 用户管理",
          "src": "training-mgr-wang/pc/44-用户管理.png"
        },
        {
          "label": "PC 批量导入用户弹窗",
          "src": "admin-chaiyiming/pc/rest-10-01-user-4.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅 PC 端实现（移动端入口缺失）；全院账号增删改查、多角色授权、批量导入与启停管控",
      "alignDetail": {
        "detailChecklist": "全院账号增删改查、多角色授权、批量导入与启停管控",
        "subPageStatus": "—",
        "subModalStatus": "批量导入弹窗 / 新增编辑账号弹窗",
        "funcDiff": "全院账号增删改查、多角色授权、批量导入与启停管控",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../王颖雯老师.html",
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
    }
  ]
};
