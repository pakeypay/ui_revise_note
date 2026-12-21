// 角色原子级树形走查数据：学科主任 · 重症医学科（陆主任）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["dept-leader-lu"] = {
  "roleKey": "dept-leader-lu",
  "roleName": "学科主任 · 重症医学科（陆主任）",
  "group": "partial",
  "pcEntry": "dept-leader.html",
  "mobileEntry": "移动端/department-manager-tdesign.html?role=dept-leader",
  "updatedAt": "2026-12-21",
  "placeholders": [
    {
      "id": "lu-ph-01",
      "platform": "移动端",
      "role": "学科主任 · 重症医学科（陆主任）",
      "tab": "入口与视角切换",
      "level": "入口方式",
      "feature": "无独立 HTML，需通过 department-manager-tdesign.html 切换学科主任视角",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：多角色复用壳",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：nav.html 学科主任移动端指向 department-manager-tdesign.html（默认进入科室教秘视角，需手动切视角或带 ?role=dept-leader 参数）。",
      "codeRef": "nav.html; 移动端/department-manager-tdesign.html",
      "screenshot": "dept-leader-lu/mobile/01-tab-home.png",
      "jumpUrl": "../移动端/department-manager-tdesign.html?role=dept-leader"
    }
  ],
  "comparisons": [
    {
      "id": "dept-leader-lu-tree-1",
      "code": "1",
      "role": "学科主任 · 重症医学科（陆主任）",
      "group": "partial",
      "modulePath": "菜单（学科主任工作台 / 科室总览 / 科室教学日历）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 学科主任工作台",
          "src": "dept-leader-lu/pc/01-workbench.png"
        },
        {
          "label": "PC 科室总览",
          "src": "dept-leader-lu/pc/02-dept-overview.png"
        },
        {
          "label": "PC 科室教学日历",
          "src": "dept-leader-lu/pc/03-dept-calendar.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端首页",
          "src": "dept-leader-lu/mobile/01-tab-home.png"
        },
        {
          "label": "移动端待办",
          "src": "dept-leader-lu/mobile/02-tab-todo.png"
        },
        {
          "label": "移动端我的",
          "src": "dept-leader-lu/mobile/03-tab-mine.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 含本科室总览与教学日历；移动端 3-Tab（首页/待办/我的）聚焦本科室初审待办",
      "alignDetail": {
        "detailChecklist": "PC 含本科室总览与教学日历；移动端 3-Tab（首页/待办/我的）聚焦本科室初审待办",
        "subPageStatus": "工作台 / 科室总览 / 科室教学日历",
        "subModalStatus": "—",
        "funcDiff": "PC 含本科室总览与教学日历；移动端 3-Tab（首页/待办/我的）聚焦本科室初审待办",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../dept-leader.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html?role=dept-leader"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.4 审核管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "主任手机端看本科室质控与审待办属核心刚需"
      }
    },
    {
      "id": "dept-leader-lu-tree-2",
      "code": "2",
      "role": "学科主任 · 重症医学科（陆主任）",
      "group": "partial",
      "modulePath": "课程管理（本科室课程初审：技能中心课程 / 线上课程 / 临床思维）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程",
          "src": "dept-leader-lu/pc/04-skill-course.png"
        },
        {
          "label": "PC 线上课程",
          "src": "dept-leader-lu/pc/05-online-course.png"
        },
        {
          "label": "PC 临床思维课程",
          "src": "dept-leader-lu/pc/06-clinical-thinking.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端待办（课程初审）",
          "src": "dept-leader-lu/mobile/02-tab-todo.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "学科主任承担本科室新课教案与线上课程初审职责",
      "alignDetail": {
        "detailChecklist": "学科主任承担本科室新课教案与线上课程初审职责",
        "subPageStatus": "3个课程菜单",
        "subModalStatus": "—",
        "funcDiff": "学科主任承担本科室新课教案与线上课程初审职责",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../dept-leader.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html?role=dept-leader"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.1 待办事宜"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端保留课程初审待办，详细教案核验留PC"
      }
    },
    {
      "id": "dept-leader-lu-tree-3",
      "code": "3",
      "role": "学科主任 · 重症医学科（陆主任）",
      "group": "partial",
      "modulePath": "轮转管理（本科室轮转学员 / 教学活动 / 指导医师）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 轮转学员",
          "src": "dept-leader-lu/pc/07-rot-students.png"
        },
        {
          "label": "PC 教学活动",
          "src": "dept-leader-lu/pc/08-teaching-activity.png"
        },
        {
          "label": "PC 指导医师",
          "src": "dept-leader-lu/pc/09-advisors.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
      "alignDetail": {
        "detailChecklist": "本科室轮转督导与指导医师查看（日常排期由科室教秘薛老师执行）",
        "subPageStatus": "轮转学员 / 教学活动 / 指导医师",
        "subModalStatus": "—",
        "funcDiff": "本科室轮转督导与指导医师查看（日常排期由科室教秘薛老师执行）",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../dept-leader.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "10.6 入科管理 / 12.2 教学活动"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "日常执行由教秘负责，主任PC查看即可"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "funcDiff": "【已双端对齐】拆为「教学活动列表」（右上角「发起院级活动」）与「教学活动签到管理」（配置签到/调整时间/再次签到/关闭）两个独立全屏入口",
        "fieldDiff": "0 跨业务顶栏 Tab，按钮对齐 PC pages/教学活动实施/page.js",
        "mockDiff": "共用 shared/js/teaching-activity-store.js"
      }
    },
    {
      "id": "dept-leader-lu-tree-4",
      "code": "4",
      "role": "学科主任 · 重症医学科（陆主任）",
      "group": "partial",
      "modulePath": "科室评估（日常考核 / 科室出科考核 / ★里程碑审核 / ★工具开发一级审核 / 科室评估结果）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 科室出科考核",
          "src": "dept-leader-lu/pc/11-exit-exam.png"
        },
        {
          "label": "PC 里程碑审核",
          "src": "dept-leader-lu/pc/12-milestone-audit.png"
        },
        {
          "label": "PC 工具开发一级审核",
          "src": "dept-leader-lu/pc/13-tool-dev.png"
        },
        {
          "label": "PC 科室评估结果",
          "src": "dept-leader-lu/pc/14-dept-eval-result.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端科室评估与里程碑",
          "src": "dept-leader-lu/mobile/05-dept-eval.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【学科主任专属核心权】相比科室教秘多出「里程碑审核」与「评估表单工具开发一级审核」两大终极质控权，移动端已做深度适配",
      "alignDetail": {
        "detailChecklist": "【学科主任专属核心权】相比科室教秘多出「里程碑审核」与「评估表单工具开发一级审核」两大终极质控权，移动端已做深度适配",
        "subPageStatus": "日常考核 / 科室出科考核 / 里程碑审核 / 工具开发 / 科室评估结果",
        "subModalStatus": "—",
        "funcDiff": "【学科主任专属核心权】相比科室教秘多出「里程碑审核」与「评估表单工具开发一级审核」两大终极质控权，移动端已做深度适配",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../dept-leader.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html?role=dept-leader"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "10.14 出科考核 / 10.18 形成性评价"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "里程碑审核、出科考核月度审核与表单一级审核高度适合移动端审批"
      }
    },
    {
      "id": "dept-leader-lu-tree-5",
      "code": "5",
      "role": "学科主任 · 重症医学科（陆主任）",
      "group": "partial",
      "modulePath": "题库与试卷（本科室题库初审 / 试卷中心 / 自适应学习）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 题库工作台",
          "src": "dept-leader-lu/pc/15-qb-wb.png"
        },
        {
          "label": "PC 题库管理",
          "src": "dept-leader-lu/pc/16-qb-mgmt.png"
        },
        {
          "label": "PC 试卷中心",
          "src": "dept-leader-lu/pc/17-paper-center.png"
        },
        {
          "label": "PC 自适应学习",
          "src": "dept-leader-lu/pc/18-adaptive.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端题库初审",
          "src": "dept-leader-lu/mobile/06-qbank.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "拥有本科室题库初审权；移动端按口径只做查看与「退回补充意见」，通过/驳回仍在 PC 完成",
      "alignDetail": {
        "detailChecklist": "拥有本科室题库初审权；移动端按口径只做查看与「退回补充意见」，通过/驳回仍在 PC 完成",
        "subPageStatus": "PC 4页 / 移动端只读初审",
        "subModalStatus": "—",
        "funcDiff": "拥有本科室题库初审权；移动端按口径只做查看与「退回补充意见」，通过/驳回仍在 PC 完成",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../dept-leader.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html?role=dept-leader"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅PC有",
        "ccmtvRef": "8.3 题库管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "符合既定口径"
      }
    },
    {
      "id": "dept-leader-lu-tree-6",
      "code": "6",
      "role": "学科主任 · 重症医学科（陆主任）",
      "group": "partial",
      "modulePath": "师生管理 - 成果审批（本科室师生论文/课题/获奖初审）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 成果审批",
          "src": "dept-leader-lu/pc/20-achievement-audit.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端待办",
          "src": "dept-leader-lu/mobile/02-tab-todo.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】独立全屏「成果管理」页，PC 筛选（全部/待审批/已通过/已驳回）+ 列表行（审批/详情）→ 全屏「成果详情与审批」（关闭/不予通过/审批通过）",
      "alignDetail": {
        "detailChecklist": "【学科主任专属】相比科室教秘多出本科室成果初审权",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "【学科主任专属】相比科室教秘多出本科室成果初审权",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../dept-leader.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html?role=dept-leader"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "成果初审材料轻量，非常适合移动端审批"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】独立全屏「成果管理」页，PC 筛选（全部/待审批/已通过/已驳回）+ 列表行（审批/详情）→ 全屏「成果详情与审批」（关闭/不予通过/审批通过）",
        "funcDiff": "【已双端对齐】独立全屏「成果管理」页，PC 筛选（全部/待审批/已通过/已驳回）+ 列表行（审批/详情）→ 全屏「成果详情与审批」（关闭/不予通过/审批通过）",
        "fieldDiff": "100% 对齐 PC pages/成果管理/page.js 12 条真实成果与按钮",
        "mockDiff": "共用 fdek_final_approval_v2"
      }
    },
    {
      "id": "dept-leader-lu-tree-7",
      "code": "7",
      "role": "学科主任 · 重症医学科（陆主任）",
      "group": "partial",
      "modulePath": "教学资源库（本科室云盘）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 教学资源库",
          "src": "dept-leader-lu/pc/19-resource-lib.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学资源库",
          "src": "dept-leader-lu/mobile/07-resource-lib.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端查阅本科室教学资源",
      "alignDetail": {
        "detailChecklist": "双端查阅本科室教学资源",
        "subPageStatus": "—",
        "subModalStatus": "—",
        "funcDiff": "双端查阅本科室教学资源",
        "fieldDiff": "—",
        "mockDiff": "同源 SSOT",
        "pcUrl": "../dept-leader.html",
        "mobileUrl": "../移动端/department-manager-tdesign.html?role=dept-leader"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "8.4 本院资源"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "移动端保留查阅"
      }
    }
  ]
};
