// 角色原子级树形走查数据：科室教秘 · 重症医学科（薛老师）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["dept-mgr-xue"] = {
  "roleKey": "dept-mgr-xue",
  "roleName": "科室教秘 · 重症医学科（薛老师）",
  "group": "partial",
  "pcEntry": "程主任.html",
  "mobileEntry": "移动端/department-manager-tdesign.html",
  "updatedAt": "2026-12-21",
  "placeholders": [
    {
      "id": "xue-ph-01",
      "platform": "PC端",
      "role": "科室教秘 · 重症医学科（薛老师）",
      "tab": "入口文件名与账号口径",
      "level": "入口文件",
      "feature": "入口文件仍命名为「程主任.html」，实际演示角色为「薛老师·重症医学科教秘」",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：命名/口径历史遗留",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：nav.html 指向 程主任.html（account=cheng），而角色档案中姓名为薛老师，存在历史命名不一致。",
      "codeRef": "程主任.html; nav.html",
      "screenshot": "dept-mgr-xue/pc/01-workbench.png",
      "jumpUrl": "../程主任.html"
    },
    {
      "id": "xue-ph-02",
      "platform": "移动端",
      "role": "科室教秘 · 重症医学科（薛老师）",
      "tab": "题库初审 / 试卷 / 自适应",
      "level": "二级只读页",
      "feature": "移动端不做初审通过/驳回，仅查看与退回补充意见",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：引导回PC（按口径只读）",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：按 ROLE-ENTRIES.md 口径，通过/驳回/启用仍在 PC 完成。",
      "codeRef": "移动端/shared/service-readonly-app.js",
      "screenshot": "dept-mgr-xue/mobile/07-qbank.png",
      "jumpUrl": "../移动端/department-manager-tdesign.html"
    }
  ],
  "comparisons": [
    {
      "id": "dept-mgr-xue-tree-1",
      "code": "1",
      "role": "科室教秘 · 重症医学科（薛老师）",
      "group": "partial",
      "modulePath": "菜单（科室工作台 / 科室总览 / 科室教学日历）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 科室工作台",
          "src": "dept-mgr-xue/pc/01-workbench.png"
        },
        {
          "label": "PC 科室总览",
          "src": "dept-mgr-xue/pc/02-dept-overview.png"
        },
        {
          "label": "PC 科室教学日历",
          "src": "dept-mgr-xue/pc/03-dept-calendar.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端首页",
          "src": "dept-mgr-xue/mobile/01-tab-home.png"
        },
        {
          "label": "移动端待办",
          "src": "dept-mgr-xue/mobile/02-tab-todo.png"
        },
        {
          "label": "移动端我的",
          "src": "dept-mgr-xue/mobile/03-tab-mine.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 含本科室工作台/总览/教学日历；移动端统一 3-Tab（首页/待办/我的）聚焦本科室初审与科室近况二级页",
      "alignDetail": {
        "detailChecklist": "PC 含本科室工作台/总览/教学日历；移动端统一 3-Tab（首页/待办/我的）聚焦本科室初审与科室近况二级页",
        "subPageStatus": "工作台/科室总览/科室教学日历",
        "subModalStatus": "—",
        "funcDiff": "PC 含本科室工作台/总览/教学日历；移动端统一 3-Tab（首页/待办/我的）聚焦本科室初审与科室近况二级页",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../程主任.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.4 审核管理 / 12.2 教学活动（科室）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "本科室日常教务待办与日历摘要适合移动端"
      }
    },
    {
      "id": "dept-mgr-xue-tree-2",
      "code": "2",
      "role": "科室教秘 · 重症医学科（薛老师）",
      "group": "partial",
      "modulePath": "课程管理（本科室技能中心课程 / 线上课程 / 临床思维课程）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程",
          "src": "dept-mgr-xue/pc/04-skill-course.png"
        },
        {
          "label": "PC 线上课程",
          "src": "dept-mgr-xue/pc/05-online-course.png"
        },
        {
          "label": "PC 临床思维课程",
          "src": "dept-mgr-xue/pc/06-clinical-thinking.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "管理本科室课程申报与实施查看；移动端收口在待办初审流",
      "alignDetail": {
        "detailChecklist": "管理本科室课程申报与实施查看；移动端收口在待办初审流",
        "subPageStatus": "3个课程菜单",
        "subModalStatus": "—",
        "funcDiff": "管理本科室课程申报与实施查看；移动端收口在待办初审流",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../程主任.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "12 培训管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "课程维护留PC，审核进待办流"
      }
    },
    {
      "id": "dept-mgr-xue-tree-3",
      "code": "3",
      "role": "科室教秘 · 重症医学科（薛老师）",
      "group": "partial",
      "modulePath": "轮转管理（本科室轮转学员 / 教学活动排期 / 指导医师分配）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 轮转学员",
          "src": "dept-mgr-xue/pc/07-rot-students.png"
        },
        {
          "label": "PC 教学活动",
          "src": "dept-mgr-xue/pc/08-teaching-activity.png"
        },
        {
          "label": "PC 指导医师",
          "src": "dept-mgr-xue/pc/09-advisors.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端全部应用",
          "src": "dept-mgr-xue/mobile/04-all-apps.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "科室教秘核心执行阵地：本科室入科分配指导医师、教学活动排期与考勤初审、轮转学员进度监控",
      "alignDetail": {
        "detailChecklist": "科室教秘核心执行阵地：本科室入科分配指导医师、教学活动排期与考勤初审、轮转学员进度监控",
        "subPageStatus": "轮转学员 / 教学活动 / 指导医师",
        "subModalStatus": "—",
        "funcDiff": "科室教秘核心执行阵地：本科室入科分配指导医师、教学活动排期与考勤初审、轮转学员进度监控",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../程主任.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.4 入科教育（科室教秘） / 10.6.2 入科管理 / 12.2 教学活动（科室）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "教学活动排期/考勤初审与分配带教建议移动端轻量支持"
      }
    },
    {
      "id": "dept-mgr-xue-tree-4",
      "code": "4",
      "role": "科室教秘 · 重症医学科（薛老师）",
      "group": "partial",
      "modulePath": "科室评估（日常考核 / 科室出科考核发起与特批 / 科室评估结果）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 日常考核",
          "src": "dept-mgr-xue/pc/10-daily-exam.png"
        },
        {
          "label": "PC 科室出科考核",
          "src": "dept-mgr-xue/pc/11-exit-exam.png"
        },
        {
          "label": "PC 科室评估结果",
          "src": "dept-mgr-xue/pc/12-dept-eval-result.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室评估",
          "src": "dept-mgr-xue/mobile/05-dept-eval.png"
        },
        {
          "label": "移动端月度出科考核",
          "src": "dept-mgr-xue/mobile/06-exit-exam.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 支持科室教秘发起本科室出科考核、直接特批、补加考生与提交成绩；移动端支持科室评估与月度出科考核查看/处理",
      "alignDetail": {
        "detailChecklist": "PC 支持科室教秘发起本科室出科考核、直接特批、补加考生与提交成绩；移动端支持科室评估与月度出科考核查看/处理",
        "subPageStatus": "日常考核 / 科室出科考核 / 科室评估结果",
        "subModalStatus": "—",
        "funcDiff": "PC 支持科室教秘发起本科室出科考核、直接特批、补加考生与提交成绩；移动端支持科室评估与月度出科考核查看/处理",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../程主任.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.13.2 日常考核（教秘） / 10.14 出科考核"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "出科考核发起、特批与月度审核包是科室教秘最高频场景"
      }
    },
    {
      "id": "dept-mgr-xue-tree-5",
      "code": "5",
      "role": "科室教秘 · 重症医学科（薛老师）",
      "group": "partial",
      "modulePath": "题库与试卷（题库工作台 / 题库初审 / 试卷中心 / 自适应学习）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 题库工作台",
          "src": "dept-mgr-xue/pc/13-qb-wb.png"
        },
        {
          "label": "PC 题库管理",
          "src": "dept-mgr-xue/pc/14-qb-mgmt.png"
        },
        {
          "label": "PC 试卷中心",
          "src": "dept-mgr-xue/pc/15-paper-center.png"
        },
        {
          "label": "PC 自适应学习",
          "src": "dept-mgr-xue/pc/16-adaptive.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端题库初审",
          "src": "dept-mgr-xue/mobile/07-qbank.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "按已确认口径：科室教秘与学科主任拥有本科室题库初审权；移动端仅做查看与「退回补充意见」，通过/驳回/启用在 PC 完成",
      "alignDetail": {
        "detailChecklist": "按已确认口径：科室教秘与学科主任拥有本科室题库初审权；移动端仅做查看与「退回补充意见」，通过/驳回/启用在 PC 完成",
        "subPageStatus": "PC 4页 / 移动端只读初审视图",
        "subModalStatus": "—",
        "funcDiff": "按已确认口径：科室教秘与学科主任拥有本科室题库初审权；移动端仅做查看与「退回补充意见」，通过/驳回/启用在 PC 完成",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../程主任.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "8.3 题库管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "符合既定口径：移动端只看不做绿色通道快速通过"
      }
    },
    {
      "id": "dept-mgr-xue-tree-6",
      "code": "6",
      "role": "科室教秘 · 重症医学科（薛老师）",
      "group": "partial",
      "modulePath": "教学资源库（本科室云盘）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 教学资源库",
          "src": "dept-mgr-xue/pc/17-resource-lib.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学资源库",
          "src": "dept-mgr-xue/mobile/08-resource-lib.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端管理与查阅本科室教学资料",
      "alignDetail": {
        "detailChecklist": "双端管理与查阅本科室教学资料",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "双端管理与查阅本科室教学资料",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../程主任.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "8.4 本院资源"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端保留浏览与审核"
      }
    }
  ]
};
