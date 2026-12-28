// 角色原子级树形走查数据：技能中心管理员 · 排课（谭老师）（2026-12-28 复核更新 @ ab576bd5）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["skill-mgr-tan"] = {
  "roleKey": "skill-mgr-tan",
  "roleName": "技能中心管理员 · 排课（谭老师）",
  "group": "partial",
  "pcEntry": "谭老师.html",
  "mobileEntry": "移动端/谭老师.html",
  "updatedAt": "2026-12-28",
  "placeholders": [
    {
      "id": "tan-ph-01",
      "platform": "PC端",
      "role": "技能中心管理员 · 排课（谭老师）",
      "tab": "空间管理 - 空间工作台",
      "level": "一级页面（路由跳错）",
      "feature": "点击「空间工作台」实际停留在排课管理",
      "status": "✅ 已修复｜原：路由错配",
      "detail": "【已修复｜2026-12-21 PC源码逐字对齐+全屏无冗余Tab】实测从排课与报名切换「空间工作台」时页面 active 仍显示排课管理，需核查路由切换时序。",
      "codeRef": "谭老师.html / shared/js/nav-render.js",
      "screenshot": "skill-mgr-tan/pc/03-space-wb.png",
      "jumpUrl": "../谭老师.html"
    },
    {
      "id": "tan-ph-02",
      "platform": "移动端",
      "role": "技能中心管理员 · 排课（谭老师）",
      "tab": "首页 - 空间和物资申请",
      "level": "弹窗",
      "feature": "空间预约科室硬编码 PICU & 自助归还模拟拍照",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：字段/数据占位 + 模拟功能",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：与学员/教师端共用弹窗组件，自助归还为点击模拟拍照，无真实相机上传。",
      "codeRef": "移动端/shared/tdesign-app.js:14062, 14680",
      "screenshot": "skill-mgr-tan/mobile/05-space-material.png",
      "jumpUrl": "../移动端/谭老师.html"
    }
  ],
  "comparisons": [
    {
      "id": "tan-tree-1",
      "code": "1",
      "role": "技能中心管理员 · 排课（谭老师）",
      "group": "partial",
      "modulePath": "菜单 - 工作台（技能中心排课/空间/物资待办三栏）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 谭老师工作台",
          "src": "skill-mgr-tan/pc/01-workbench.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端首页",
          "src": "skill-mgr-tan/mobile/01-tab-home.png"
        },
        {
          "label": "移动端待办（空间审批/物资备货/归还签收）",
          "src": "skill-mgr-tan/mobile/02-tab-todo.png"
        },
        {
          "label": "移动端我的",
          "src": "skill-mgr-tan/mobile/03-tab-mine.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "双端均聚焦技能中心调度；移动端采用统一 3-Tab（首页/待办/我的）承接空间预约审批、物资备货与归还签收",
      "alignDetail": {
        "detailChecklist": "PC 为工作台大盘；移动端首页/待办/我的三栏聚焦空间审批、课前物资备货、归还签收与教学资源库。",
        "subPageStatus": "移动端 3 Tab + 全部应用 + 空间物资 + 资源库 + 消息",
        "subModalStatus": "审批详情底部弹窗",
        "funcDiff": "非常适合技能中心现场走动办公。",
        "fieldDiff": "移动端精简为待办审批卡片。",
        "mockDiff": "独立演示队列",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无技能中心调度工作台",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "技能中心管理员高频在实训室现场审批空间与签收物资，移动端 3-Tab 价值极高"
      },
      "pcScreenshotsToday": [
        {
          "label": "技能中心工作台",
          "src": "skill-mgr-tan/pc/01-home.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "技能中心工作台",
          "src": "skill-mgr-tan/mobile/01-home.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-2",
      "code": "2",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignSummary": "旧假Toast(admin-tdesign-app.js)已下线；现移动端实装「收集教师可授课时间」与「报名名单提醒（开课提醒设置）」，完整3步排课与报名名单管理仅PC有。",
      "alignDetail": {
        "detailChecklist": "大模块整体偏 PC 重交互，但展开下方原子项可精准勾选「教师可授课时间表单发放」「催办教师确认」「查看报名名单」等需要在移动端落地的小功能！",
        "subPageStatus": "排课管理（3步L2工作流） / 报名管理",
        "subModalStatus": "30+ 抽屉与弹窗",
        "funcDiff": "PC 含排课管理（3步工作流+20+抽屉弹窗）与报名管理（8个抽屉弹窗）；移动端两面板按钮全为假 Toast",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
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
      "id": "tan-tree-2-1",
      "code": "2.1",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignSummary": "仅「收集教师可授课时间」已双端打通(openDispatchCenter)；排课计划/准备/可视化排课/审核确认/报名设置仅PC有。",
      "alignDetail": {
        "detailChecklist": "包含新建/编辑/归档计划、两套教师可授课时间收集、3 步排课（准备→可视化排课→审核确认）",
        "subPageStatus": "L1计划首页 → L2三步工作流",
        "subModalStatus": "24个抽屉与弹窗",
        "funcDiff": "包含新建/编辑/归档计划、两套教师可授课时间收集、3 步排课（准备→可视化排课→审核确认）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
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
      "id": "tan-tree-2-1-1",
      "code": "2.1.1",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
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
      "id": "tan-tree-2-1-2",
      "code": "2.1.2",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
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
      },
      "mobileScreenshotsToday": [
        {
          "label": "收集教师可授课时间",
          "src": "skill-mgr-tan/mobile/11-availability.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-2-1-3",
      "code": "2.1.3",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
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
      "id": "tan-tree-2-1-4",
      "code": "2.1.4",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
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
      "id": "tan-tree-2-1-5",
      "code": "2.1.5",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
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
      "id": "tan-tree-2-1-6",
      "code": "2.1.6",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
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
      "id": "tan-tree-2-1-7",
      "code": "2.1.7",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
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
      "id": "tan-tree-2-1-8",
      "code": "2.1.8",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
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
      "id": "tan-tree-2-2",
      "code": "2.2",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignSummary": "现仅实装「报名名单提醒（开课提醒设置）」；无查看名单/导入/移除/取消统计/变动记录。",
      "alignDetail": {
        "detailChecklist": "PC 含报名列表、名单详情与导入、调教师/场地、取消统计、变动记录、开课提醒设置；移动端「查看名单」「提醒」全假 Toast",
        "subPageStatus": "报名管理主列表",
        "subModalStatus": "8个抽屉与弹窗",
        "funcDiff": "【谭老师独有权限】skill-center-cancellation.js 中 canCancelOpening() 仅对 resource-scheduler（谭老师）开放「取消开课」按钮，其余结构与柴毅明排课与报名完全一致。",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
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
          "label": "报名管理/开课提醒",
          "src": "skill-mgr-tan/pc/07-enroll-mgmt.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "报名管理/开课提醒",
          "src": "skill-mgr-tan/mobile/12-enroll-remind.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-2-2-1",
      "code": "2.2.1",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "funcDiff": "【谭老师独有权限】skill-center-cancellation.js 中 canCancelOpening() 仅对 resource-scheduler（谭老师）开放「取消开课」按钮，其余结构与柴毅明排课与报名完全一致。",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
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
      "id": "tan-tree-2-2-2",
      "code": "2.2.2",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignSummary": "报名名单提醒已提供真实「开课提醒设置」(L23063-23078)；仅缺取消统计、报名变动记录2个抽屉。",
      "alignDetail": {
        "detailChecklist": "统计开课取消与学员主动取消原因汇总、追溯报名变动日志、配置定时开课提醒规则",
        "subPageStatus": "—",
        "subModalStatus": "cancellationStatsVisible / enrollExceptionVisible / reminderDrawerVisible",
        "funcDiff": "【谭老师独有权限】skill-center-cancellation.js 中 canCancelOpening() 仅对 resource-scheduler（谭老师）开放「取消开课」按钮，其余结构与柴毅明排课与报名完全一致。",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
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
      "id": "tan-tree-3",
      "code": "3",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
      "alignDetail": {
        "detailChecklist": "PC 含 4 个完整页面；移动端仅空间预约表单与远程门禁面板（注：按组织架构图，本模块归属技能中心管理员，住培管理员默认建议不保留）",
        "subPageStatus": "PC 4页 / 移动端 2弹窗",
        "subModalStatus": "—",
        "funcDiff": "PC 含 4 个完整页面；移动端仅空间预约表单与远程门禁面板（注：按组织架构图，本模块归属技能中心管理员，住培管理员默认建议不保留）",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "谭老师作为技能中心管理员，现场空间审批与物资备货归还属核心移动端刚需"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "funcDiff": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
        "fieldDiff": "空间工作台/空间预约审批/空间资产管理/班牌管理/远程开门 5 个独立全屏入口，0 业务 Tab，按钮与 PC 一字不差",
        "mockDiff": "共用 shared/data/space-data.js + fdek_space_ops_v2 + fdek_remote_door_logs_v1"
      }
    },
    {
      "id": "tan-tree-3-1",
      "code": "3.1",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignStatus": "双端都有",
      "defaultKeepMobile": false,
      "alignSummary": "【已双端对齐】100% 对齐 PC SpaceData.ROOMS（14 间真实教室）与 pages/空间预约审批（审批/查看详情→空间审批详情），并新增双端实时互通「远程开门」（PC 空间工作台右上角 + 移动端独立全屏入口）",
      "alignDetail": {
        "detailChecklist": "按 3/4/5 楼查看 43 间教室实时占用、只看空闲、空间使用分析报表、教学大屏与快速预约",
        "subPageStatus": "当前空间状态 / 空间使用分析",
        "subModalStatus": "快速预约表单弹窗",
        "funcDiff": "按 3/4/5 楼查看 43 间教室实时占用、只看空闲、空间使用分析报表、教学大屏与快速预约",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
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
      },
      "pcScreenshotsToday": [
        {
          "label": "空间工作台",
          "src": "skill-mgr-tan/pc/02-space-workbench.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "空间工作台",
          "src": "skill-mgr-tan/mobile/02-space-workbench.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-3-2",
      "code": "3.2",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "谭老师作为技能中心管理员，现场空间审批与物资备货归还属核心移动端刚需"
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
          "src": "skill-mgr-tan/pc/03-space-approval.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "空间预约审批",
          "src": "skill-mgr-tan/mobile/04-space-approval.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-3-3",
      "code": "3.3",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "空间资产列表/暂停开放/远程开门已实装；缺批量新增空间/新建空间/编辑档案。",
      "alignDetail": {
        "detailChecklist": "维护楼层房间资产台账、批量新增房间、编辑空间档案与启停开放状态",
        "subPageStatus": "—",
        "subModalStatus": "批量新增空间 / 新建空间 / 编辑档案弹窗",
        "funcDiff": "维护楼层房间资产台账、批量新增房间、编辑空间档案与启停开放状态",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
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
      },
      "pcScreenshotsToday": [
        {
          "label": "空间资产管理",
          "src": "skill-mgr-tan/pc/04-rooms.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "空间资产管理",
          "src": "skill-mgr-tan/mobile/05-rooms.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-3-4",
      "code": "3.4",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "班牌启用/停用已实装；缺新建班牌/编辑配置。",
      "alignDetail": {
        "detailChecklist": "PC 管理各楼层电子班牌终端配置；移动端提供远程门禁开门面板",
        "subPageStatus": "—",
        "subModalStatus": "PC 新建/编辑班牌；移动端 showDoorPanel",
        "funcDiff": "PC 管理各楼层电子班牌终端配置；移动端提供远程门禁开门面板",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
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
      },
      "mobileScreenshotsToday": [
        {
          "label": "班牌管理",
          "src": "skill-mgr-tan/mobile/06-signboard.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-4",
      "code": "4",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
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
      "id": "tan-tree-4-1",
      "code": "4.1",
      "role": "技能中心管理员 · 排课（谭老师）",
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
        "pcUrl": "../谭老师.html",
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
      },
      "pcScreenshotsToday": [
        {
          "label": "物资工作台",
          "src": "skill-mgr-tan/pc/05-material-ops.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "物资工作台",
          "src": "skill-mgr-tan/mobile/07-mat-workbench.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-4-2",
      "code": "4.2",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "defaultKeepMobile": true,
      "alignSummary": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
      "alignDetail": {
        "detailChecklist": "跟踪待准备/待核对/待签收/已完成全流程，移动端提供轻量借还表单",
        "subPageStatus": "教学使用 / 临时借用",
        "subModalStatus": "—",
        "funcDiff": "跟踪待准备/待核对/待签收/已完成全流程，移动端提供轻量借还表单",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
        "mobileUrl": "../移动端/谭老师.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "谭老师作为技能中心管理员，现场空间审批与物资备货归还属核心移动端刚需"
      },
      "detail": {
        "detailChecklist": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "funcDiff": "【已双端对齐】100% 一字不差对齐 PC pages/使用管理 & pages/物资档案：教学使用与借用与归还拆为独立全屏入口（去准备/去核对/查看/准备/驳回/签收/提醒 + 全屏二级页）；物资档案统一保留 PC 6 分类胶囊（全部/模型/医疗设备/耗材/多媒体设备/其他设备）；维保（建单/详情/完成）与盘点（详情）全量对齐",
        "fieldDiff": "全部字段、状态、按钮文案及二级操作页 100% 源自 PC 源码，0 自造词",
        "mockDiff": "共用 SpaceData.MATERIALS(16) + MaterialDomainState(86) + fdek_material_ops_v3"
      },
      "pcScreenshotsToday": [
        {
          "label": "教学使用/借用归还",
          "src": "skill-mgr-tan/pc/05-material-ops.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "教学使用/借用归还",
          "src": "skill-mgr-tan/mobile/08-mat-teaching.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-4-3",
      "code": "4.3",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "物资档案浏览/筛选/搜索已实装；缺入库与导出RFID标签。",
      "alignDetail": {
        "detailChecklist": "管理模型/医疗设备/耗材/多媒体/其他设备全量档案、入库登记与 RFID 标签导出",
        "subPageStatus": "—",
        "subModalStatus": "入库弹窗",
        "funcDiff": "管理模型/医疗设备/耗材/多媒体/其他设备全量档案、入库登记与 RFID 标签导出",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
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
      },
      "pcScreenshotsToday": [
        {
          "label": "物资档案",
          "src": "skill-mgr-tan/pc/06-mat-archive.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "物资档案",
          "src": "skill-mgr-tan/mobile/10-mat-archive.jpg"
        }
      ]
    },
    {
      "id": "tan-tree-4-4",
      "code": "4.4",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "维保队列建单/详情/完成已实装；缺新建维修单与保养管理Tab。",
      "alignDetail": {
        "detailChecklist": "跟踪待报修/维修中/已维修状态及定期保养计划",
        "subPageStatus": "维修管理 / 保养管理",
        "subModalStatus": "新建维修单/详情",
        "funcDiff": "跟踪待报修/维修中/已维修状态及定期保养计划",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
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
      "id": "tan-tree-4-5",
      "code": "4.5",
      "role": "技能中心管理员 · 排课（谭老师）",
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
      "alignStatus": "部分有",
      "defaultKeepMobile": false,
      "alignSummary": "盘点历史/已盘到-未盘到/详情已实装；缺刷新结果与导出盘点结果。",
      "alignDetail": {
        "detailChecklist": "与 RFID 手持终端联动查看盘点差异与导出盘点报告",
        "subPageStatus": "—",
        "subModalStatus": "盘点详情弹窗",
        "funcDiff": "与 RFID 手持终端联动查看盘点差异与导出盘点报告",
        "fieldDiff": "—",
        "mockDiff": "同源/本地Mock",
        "pcUrl": "../谭老师.html",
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
    }
  ]
};
