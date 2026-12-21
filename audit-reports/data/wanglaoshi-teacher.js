// 角色原子级树形走查数据：教师（王老师）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["wanglaoshi-teacher"] = {
  "roleKey": "wanglaoshi-teacher",
  "roleName": "教师（王老师）",
  "group": "full",
  "pcEntry": "王老师.html?role=teacher",
  "mobileEntry": "移动端/teacher-tdesign.html",
  "updatedAt": "2026-12-20",
  "placeholders": [
    {
      "id": "wl-ph-01",
      "platform": "移动端",
      "role": "教师（王老师）",
      "tab": "题库管理",
      "level": "二级页面（Overlay）",
      "feature": "复合题型（A3/A4/B1/X）与批量导入",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：引导回PC",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：移动端仅支持 A1/A2/判断题文本快速录入（按口径不做拍照/语音记题），复杂题型与批量导入提示回 PC 题库管理处理。",
      "codeRef": "移动端/shared/tdesign-app.js:10367",
      "screenshot": "wanglaoshi-teacher/mobile/07-qbank.png",
      "jumpUrl": "../移动端/teacher-tdesign.html"
    },
    {
      "id": "wl-ph-02",
      "platform": "移动端",
      "role": "教师（王老师）",
      "tab": "首页 / 全部功能",
      "level": "二级页面（Overlay）",
      "feature": "课程开发（教案编辑与评分表细项）",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：引导回PC",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：移动端课程开发主要支持进度查看、待返修提醒与轻量操作，完整教案结构、评分表细项与资源批量维护明确引导回 PC 端处理。",
      "codeRef": "移动端/shared/tdesign-app.js:8948",
      "screenshot": "wanglaoshi-teacher/mobile/09-course-dev.png",
      "jumpUrl": "../移动端/teacher-tdesign.html"
    },
    {
      "id": "wl-ph-03",
      "platform": "移动端",
      "role": "教师（王老师）",
      "tab": "授课 - 随堂测验",
      "level": "弹窗/提示",
      "feature": "异常答卷人工复核",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：引导回PC",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：理论测验自动判分，页内明确提示「如需复核异常答卷，请在 PC 端试卷中心处理」。",
      "codeRef": "移动端/shared/tdesign-app.js:16078",
      "screenshot": "wanglaoshi-teacher/mobile/02-tab-teaching.png",
      "jumpUrl": "../移动端/teacher-tdesign.html"
    },
    {
      "id": "wl-ph-04",
      "platform": "移动端",
      "role": "教师（王老师）",
      "tab": "首页 - 全部功能",
      "level": "二级页面（空间/物资）",
      "feature": "空间预约科室硬编码与模拟拍照归还",
      "status": "✅ 已修复｜原：字段/数据占位 + 模拟功能",
      "detail": "【已修复】空间预约弹窗科室硬编码 PICU；物资自助归还「点击模拟拍照归还」无真实相机上传。",
      "codeRef": "移动端/shared/tdesign-app.js:14062, 14680",
      "screenshot": "wanglaoshi-teacher/mobile/19-space-material.png",
      "jumpUrl": "../移动端/teacher-tdesign.html"
    },
    {
      "id": "wl-ph-05",
      "platform": "移动端",
      "role": "教师（王老师）",
      "tab": "首页 - 日历弹窗",
      "level": "弹窗",
      "feature": "日历点击旧版课程/活动卡片按钮仅 Toast",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：仅Toast提示",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：从首页日历弹窗点入旧版静态映射课程/活动详情时，底部操作按钮仍为静态 Toast。",
      "codeRef": "移动端/shared/tdesign-app.js:5813, 5866",
      "screenshot": "wanglaoshi-teacher/mobile/20-calendar.png",
      "jumpUrl": "../移动端/teacher-tdesign.html"
    },
    {
      "id": "wl-ph-06",
      "platform": "PC端",
      "role": "教师（王老师）",
      "tab": "我的成果 - 新教师画像 AT 版 / AT2",
      "level": "一级页面（2 个专题页）",
      "feature": "多版教师画像并存（我的教师画像 / AT版 / AT2）",
      "status": "✅ 已修复｜原：多版并存 / 未收口",
      "detail": "【已修复】教师左侧「我的成果」同时保留 3 套教师画像页面，交付前需确定唯一正式版。",
      "codeRef": "shared/js/nav-data.js (roles.teacher)",
      "screenshot": "wanglaoshi-teacher/pc/19-portrait-at1.png",
      "jumpUrl": "../王老师.html?role=teacher"
    }
  ],
  "comparisons": [
    {
      "id": "wl-tree-1",
      "code": "1",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "菜单（教师工作台 / 教学日历）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 教师工作台",
          "src": "wanglaoshi-teacher/pc/01-workbench.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端首页",
          "src": "wanglaoshi-teacher/mobile/01-tab-home.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 含工作台与教学日历；移动端为 5-Tab 教师标杆壳（100% Follow PC 口径）",
      "alignDetail": {
        "detailChecklist": "PC 含工作台与教学日历；移动端为 5-Tab 教师标杆壳（100% Follow PC 口径）",
        "subPageStatus": "工作台 / 教学日历",
        "subModalStatus": "—",
        "funcDiff": "PC 含工作台与教学日历；移动端为 5-Tab 教师标杆壳（100% Follow PC 口径）",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.4 审核管理 / 12.3 教学活动"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "教师每日授课/带教核心入口"
      }
    },
    {
      "id": "wl-tree-1-1",
      "code": "1.1",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "菜单 - 工作台（今日授课、带教待办与常用服务）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 教师工作台",
          "src": "wanglaoshi-teacher/pc/01-workbench.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端首页",
          "src": "wanglaoshi-teacher/mobile/01-tab-home.png"
        },
        {
          "label": "移动端全部功能",
          "src": "wanglaoshi-teacher/mobile/06-all-apps.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端均聚合今日授课/待评估/待审手册与常用服务宫格",
      "alignDetail": {
        "detailChecklist": "双端均聚合今日授课/待评估/待审手册与常用服务宫格",
        "subPageStatus": "—",
        "subModalStatus": "自定义常用服务",
        "funcDiff": "双端均聚合今日授课/待评估/待审手册与常用服务宫格",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.1 待办事宜"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "双端高频入口"
      }
    },
    {
      "id": "wl-tree-1-2",
      "code": "1.2",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "菜单 - 教学日历（个人授课与活动日程）",
      "moduleType": "二级菜单 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 教学日历",
          "src": "wanglaoshi-teacher/pc/02-calendar.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端日历弹窗",
          "src": "wanglaoshi-teacher/mobile/20-calendar.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 为月/周/议程全功能日历；移动端为首页快捷日历弹窗（点击旧事件仅 Toast）",
      "alignDetail": {
        "detailChecklist": "PC 为月/周/议程全功能日历；移动端为首页快捷日历弹窗（点击旧事件仅 Toast）",
        "subPageStatus": "—",
        "subModalStatus": "移动端 showCalendarPopup",
        "funcDiff": "PC 为月/周/议程全功能日历；移动端为首页快捷日历弹窗（点击旧事件仅 Toast）",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "移动端建议补齐周/日程视图并接真实课程详情"
      }
    },
    {
      "id": "wl-tree-2",
      "code": "2",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的授课（技能中心课程 / 教学活动 / 线上课程 / 临床思维）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程",
          "src": "wanglaoshi-teacher/pc/03-skill-course.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学Tab",
          "src": "wanglaoshi-teacher/mobile/02-tab-teaching.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 4 个授课菜单；移动端「教学」Tab 与课程开发全面覆盖",
      "alignDetail": {
        "detailChecklist": "PC 4 个授课菜单；移动端「教学」Tab 与课程开发全面覆盖",
        "subPageStatus": "技能中心课程/教学活动/线上课程/临床思维",
        "subModalStatus": "—",
        "funcDiff": "PC 4 个授课菜单；移动端「教学」Tab 与课程开发全面覆盖",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "12.3 教学活动（主讲人）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "教师课堂现场高频使用"
      }
    },
    {
      "id": "wl-tree-2-1",
      "code": "2.1",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的授课 - 技能中心课程（授课实施：发起签到/测验/作业批改/评分 + 课程开发）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程",
          "src": "wanglaoshi-teacher/pc/03-skill-course.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学Tab",
          "src": "wanglaoshi-teacher/mobile/02-tab-teaching.png"
        },
        {
          "label": "移动端课程开发",
          "src": "wanglaoshi-teacher/mobile/09-course-dev.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端均支持授课现场发起签到、发布测验、打分与讨论；复杂教案编辑与评分表细项配置收口在 PC",
      "alignDetail": {
        "detailChecklist": "双端均支持授课现场发起签到、发布测验、打分与讨论；复杂教案编辑与评分表细项配置收口在 PC",
        "subPageStatus": "课程实施 / 课程开发",
        "subModalStatus": "—",
        "funcDiff": "双端均支持授课现场发起签到、发布测验、打分与讨论；复杂教案编辑与评分表细项配置收口在 PC",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "课堂签到/点名/现场打分必须双端；复杂教案编辑留PC"
      }
    },
    {
      "id": "wl-tree-2-2",
      "code": "2.2",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的授课 - 教学活动（主讲人实施、签到码、资料上传与测验）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 教学活动",
          "src": "wanglaoshi-teacher/pc/04-teaching-activity.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学Tab",
          "src": "wanglaoshi-teacher/mobile/02-tab-teaching.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端均支持主讲人查看活动、展示签到码、现场拍照上传佐证与查看考勤",
      "alignDetail": {
        "detailChecklist": "双端均支持主讲人查看活动、展示签到码、现场拍照上传佐证与查看考勤",
        "subPageStatus": "—",
        "subModalStatus": "签到码/资料/测验弹窗",
        "funcDiff": "双端均支持主讲人查看活动、展示签到码、现场拍照上传佐证与查看考勤",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "12.3 教学活动（主讲人）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "查房/病例讨论现场展示签到码刚需"
      }
    },
    {
      "id": "wl-tree-2-3",
      "code": "2.3",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的授课 - 线上课程（录播/直播管理与学习进度）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 线上课程",
          "src": "wanglaoshi-teacher/pc/05-online-course.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学Tab",
          "src": "wanglaoshi-teacher/mobile/02-tab-teaching.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 支持完整录播建课/视频弹题配置；移动端支持查看课程与讨论互动",
      "alignDetail": {
        "detailChecklist": "PC 支持完整录播建课/视频弹题配置；移动端支持查看课程与讨论互动",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "PC 支持完整录播建课/视频弹题配置；移动端支持查看课程与讨论互动",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "9 题目与视频管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "建课与弹题留PC，移动端保查看与讨论"
      }
    },
    {
      "id": "wl-tree-2-4",
      "code": "2.4",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的授课 - 临床思维课程（带教查看）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 临床思维课程",
          "src": "wanglaoshi-teacher/pc/06-clinical-thinking.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 查看学员临床思维训练成绩与复盘；移动端教师端无独立页",
      "alignDetail": {
        "detailChecklist": "PC 查看学员临床思维训练成绩与复盘；移动端教师端无独立页",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "PC 查看学员临床思维训练成绩与复盘；移动端教师端无独立页",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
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
        "reason": "外链复盘报告仅PC即可"
      }
    },
    {
      "id": "wl-tree-3",
      "code": "3",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的学员（我的轮转学员 / 我的责任学员）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 我的轮转学员",
          "src": "wanglaoshi-teacher/pc/07-rot-students.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端学员带教Tab",
          "src": "wanglaoshi-teacher/mobile/04-tab-students.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端完整对齐带教审核手册与责任导师三年追踪",
      "alignDetail": {
        "detailChecklist": "双端完整对齐带教审核手册与责任导师三年追踪",
        "subPageStatus": "我的轮转学员 / 我的责任学员",
        "subModalStatus": "—",
        "funcDiff": "双端完整对齐带教审核手册与责任导师三年追踪",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.7 带教学员 / 17.3 我的学生（导师移动端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "床旁审核轮转手册与导师互选双端刚需"
      }
    },
    {
      "id": "wl-tree-3-1",
      "code": "3.1",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的学员 - 我的轮转学员（轮转手册病种/技能/大病历审核与出科评语）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 我的轮转学员",
          "src": "wanglaoshi-teacher/pc/07-rot-students.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端学员带教Tab",
          "src": "wanglaoshi-teacher/mobile/04-tab-students.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端均支持审核带教学员提交的病种、技能操作、大病历与填写评语",
      "alignDetail": {
        "detailChecklist": "双端均支持审核带教学员提交的病种、技能操作、大病历与填写评语",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "双端均支持审核带教学员提交的病种、技能操作、大病历与填写评语",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.7 带教学员 / 10.9 轮转手册审核"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "临床带教随时手机审手册属最高频场景"
      }
    },
    {
      "id": "wl-tree-3-2",
      "code": "3.2",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的学员 - 我的责任学员（师生互选确认 / 面谈记录 / 三年成长追踪）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 我的责任学员",
          "src": "wanglaoshi-teacher/pc/08-mentor-students.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端我的责任学员",
          "src": "wanglaoshi-teacher/mobile/10-mentor-students.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端同源 mentor-mobile.js + rotations.js，完整支持互选确认、换导师与面谈记录",
      "alignDetail": {
        "detailChecklist": "双端同源 mentor-mobile.js + rotations.js，完整支持互选确认、换导师与面谈记录",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "双端同源 mentor-mobile.js + rotations.js，完整支持互选确认、换导师与面谈记录",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "17.2 师生互选（PC） / 17.3 我的学生（移动端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "双端已高度对齐"
      }
    },
    {
      "id": "wl-tree-4",
      "code": "4",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "教学资源库（7 大资源库浏览、上传与分享）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 教学资源库",
          "src": "wanglaoshi-teacher/pc/09-resource-lib.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学资源库",
          "src": "wanglaoshi-teacher/mobile/08-resource-lib.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端均向教师开放 7 大资源库浏览与详情；PC 端支持批量上传、多选与下载管理",
      "alignDetail": {
        "detailChecklist": "双端均向教师开放 7 大资源库浏览与详情；PC 端支持批量上传、多选与下载管理",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "双端均向教师开放 7 大资源库浏览与详情；PC 端支持批量上传、多选与下载管理",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "8.4 本院资源"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端保留浏览与收藏，大文件上传留PC"
      }
    },
    {
      "id": "wl-tree-5",
      "code": "5",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "题库与试卷 - 题库管理（全院题库只读 + 我的出题）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 题库管理",
          "src": "wanglaoshi-teacher/pc/10-qbank.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端题库管理",
          "src": "wanglaoshi-teacher/mobile/07-qbank.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "按已确认口径：双端均支持查看全院题库与「我的出题」；移动端仅开放 A1/A2/判断题文本快录（不开放试卷中心、不做拍照/语音记题）",
      "alignDetail": {
        "detailChecklist": "按已确认口径：双端均支持查看全院题库与「我的出题」；移动端仅开放 A1/A2/判断题文本快录（不开放试卷中心、不做拍照/语音记题）",
        "subPageStatus": "—",
        "subModalStatus": "移动端新建试题/AI命题配置弹窗",
        "funcDiff": "按已确认口径：双端均支持查看全院题库与「我的出题」；移动端仅开放 A1/A2/判断题文本快录（不开放试卷中心、不做拍照/语音记题）",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "8.3 题库管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "符合既定口径：文本快录+查看放移动端，复杂题型与批量导入留PC"
      }
    },
    {
      "id": "wl-tree-6",
      "code": "6",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "评估（评估任务 / 表单开发 / 年度谈话 / 委员会工作）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 评估任务",
          "src": "wanglaoshi-teacher/pc/11-eval-tasks.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端评估Tab",
          "src": "wanglaoshi-teacher/mobile/03-tab-assessment.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 4 个评估菜单在移动端全部有对应入口",
      "alignDetail": {
        "detailChecklist": "PC 4 个评估菜单在移动端全部有对应入口",
        "subPageStatus": "评估任务 / 表单开发 / 年度谈话 / 委员会工作",
        "subModalStatus": "—",
        "funcDiff": "PC 4 个评估菜单在移动端全部有对应入口",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.18 形成性评价 / 11.6 360评估"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "床旁打分与谈话记录双端刚需"
      }
    },
    {
      "id": "wl-tree-6-1",
      "code": "6.1",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "评估 - 评估任务（Mini-CEX / DOPS / 出科 / 360° 现场打分）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 评估任务",
          "src": "wanglaoshi-teacher/pc/11-eval-tasks.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端评估Tab",
          "src": "wanglaoshi-teacher/mobile/03-tab-assessment.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端均支持教师接收学员发起的评估任务并现场量化打分",
      "alignDetail": {
        "detailChecklist": "双端均支持教师接收学员发起的评估任务并现场量化打分",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "双端均支持教师接收学员发起的评估任务并现场量化打分",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.13 日常考核（带教） / 11.6 360评估"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "床旁手机当场打分体验远优于事后补录"
      }
    },
    {
      "id": "wl-tree-6-2",
      "code": "6.2",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "评估 - 表单开发任务（工具开发）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 工具开发",
          "src": "wanglaoshi-teacher/pc/12-tool-dev.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端表单开发任务",
          "src": "wanglaoshi-teacher/mobile/12-tool-dev.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 支持可视化表单量表搭建；移动端仅看任务状态与审核意见",
      "alignDetail": {
        "detailChecklist": "PC 支持可视化表单量表搭建；移动端仅看任务状态与审核意见",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "PC 支持可视化表单量表搭建；移动端仅看任务状态与审核意见",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "复杂量表设计在 PC 完成即可"
      }
    },
    {
      "id": "wl-tree-6-3",
      "code": "6.3",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "评估 - 年度谈话（学员追踪与反馈 R2C2）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 学员追踪与反馈",
          "src": "wanglaoshi-teacher/pc/13-annual-talk.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端年度谈话",
          "src": "wanglaoshi-teacher/mobile/13-annual-talk.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端支持责任导师与学员开展年度 R2C2 谈话并填写共识计划",
      "alignDetail": {
        "detailChecklist": "双端支持责任导师与学员开展年度 R2C2 谈话并填写共识计划",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "双端支持责任导师与学员开展年度 R2C2 谈话并填写共识计划",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "面对面谈话时手机记录便捷"
      }
    },
    {
      "id": "wl-tree-6-4",
      "code": "6.4",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "评估 - 委员会工作（里程碑集体评议与投票）",
      "moduleType": "二级菜单",
      "pcScreenshots": [
        {
          "label": "PC 委员会工作",
          "src": "wanglaoshi-teacher/pc/14-committee.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端委员会工作",
          "src": "wanglaoshi-teacher/mobile/11-committee.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端均支持临床能力委员会成员查阅学员材料并参与评议",
      "alignDetail": {
        "detailChecklist": "双端均支持临床能力委员会成员查阅学员材料并参与评议",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "双端均支持临床能力委员会成员查阅学员材料并参与评议",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "会前手机阅览材料与会中投票便捷"
      }
    },
    {
      "id": "wl-tree-7",
      "code": "7",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的成果（成果申报 / 师资申请 / 我的档案 / 教师画像 / 我的证书）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 我的档案",
          "src": "wanglaoshi-teacher/pc/17-dossier.png"
        },
        {
          "label": "PC 我的教师画像",
          "src": "wanglaoshi-teacher/pc/18-portrait.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端我的Tab",
          "src": "wanglaoshi-teacher/mobile/05-tab-mine.png"
        },
        {
          "label": "移动端我的档案",
          "src": "wanglaoshi-teacher/mobile/15-mine-dossier.png"
        },
        {
          "label": "移动端我的画像",
          "src": "wanglaoshi-teacher/mobile/16-mine-portrait.png"
        },
        {
          "label": "移动端我的证书",
          "src": "wanglaoshi-teacher/mobile/17-mine-certs.png"
        },
        {
          "label": "移动端成果申报",
          "src": "wanglaoshi-teacher/mobile/18-mine-achievements.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 含 7 个成果页（含 3 版教师画像）；移动端「我的」Tab 完整覆盖档案(8分区)/画像/证书(5本)/成果申报及师资申请",
      "alignDetail": {
        "detailChecklist": "PC 含 7 个成果页（含 3 版教师画像）；移动端「我的」Tab 完整覆盖档案(8分区)/画像/证书(5本)/成果申报及师资申请",
        "subPageStatus": "成果申报 / 师资申请 / 我的档案 / 我的画像 / 我的证书",
        "subModalStatus": "—",
        "funcDiff": "PC 含 7 个成果页（含 3 版教师画像）；移动端「我的」Tab 完整覆盖档案(8分区)/画像/证书(5本)/成果申报及师资申请",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "2.5 个人资料"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "教师个人成长档案双端对齐度高"
      }
    },
    {
      "id": "wl-tree-7-1",
      "code": "7.1",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "我的成果 - 新教师画像 AT 版 / AT2（专题汇报版）",
      "moduleType": "二级菜单（2 页）",
      "pcScreenshots": [
        {
          "label": "PC 新教师画像 AT 版",
          "src": "wanglaoshi-teacher/pc/19-portrait-at1.png"
        },
        {
          "label": "PC 新教师画像 AT2",
          "src": "wanglaoshi-teacher/pc/20-portrait-at2.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "大屏汇报型教师画像专题页，移动端无",
      "alignDetail": {
        "detailChecklist": "大屏汇报型教师画像专题页，移动端无",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "大屏汇报型教师画像专题页，移动端无",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../王老师.html?role=teacher",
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
        "reason": "专题汇报导出页留PC即可"
      }
    },
    {
      "id": "wl-tree-8",
      "code": "8",
      "role": "教师（王老师）",
      "group": "full",
      "modulePath": "移动端快捷入口 - 空间预约 / 物资借用（教师授课申请）",
      "moduleType": "二级页面（移动端）",
      "pcScreenshots": [],
      "mobileScreenshots": [
        {
          "label": "移动端空间与物资申请",
          "src": "wanglaoshi-teacher/mobile/19-space-material.png"
        }
      ],
      "alignStatus": "仅移动端有",
      "defaultKeepMobile": true,
      "alignSummary": "教师在移动端可直接发起实训室预约与课前物资借用（注意：科室硬编码 PICU、自助归还模拟拍照需修复）",
      "alignDetail": {
        "detailChecklist": "教师在移动端可直接发起实训室预约与课前物资借用（注意：科室硬编码 PICU、自助归还模拟拍照需修复）",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "教师在移动端可直接发起实训室预约与课前物资借用（注意：科室硬编码 PICU、自助归还模拟拍照需修复）",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "",
        "mobileUrl": "../移动端/teacher-tdesign.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "教师手机端快速借教室/借模型非常实用"
      }
    }
  ]
};
