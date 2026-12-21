// 角色原子级树形走查数据：督导专家（王老师·督导视角）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["wanglaoshi-supervisor"] = {
  "roleKey": "wanglaoshi-supervisor",
  "roleName": "督导专家（王老师·督导视角）",
  "group": "partial",
  "pcEntry": "王老师.html?role=supervisor",
  "mobileEntry": "移动端/teacher-tdesign.html?role=supervisor",
  "updatedAt": "2026-12-20",
  "placeholders": [
    {
      "id": "sup-ph-01",
      "platform": "移动端",
      "role": "督导专家（王老师·督导视角）",
      "tab": "督导专家视角切换（?role=supervisor 未生效）",
      "level": "核心功能缺失",
      "feature": "移动端 teacher-tdesign.html?role=supervisor 未识别督导角色，仍渲染普通带教教师首页",
      "status": "⏸️ 待客户勾选后再建（C类·待明天复核）｜原：路由参数未生效 / 功能缺失",
      "detail": "【⏸️ 待客户勾选后再建（C类·待明天复核）】按约定 C 类缺失移动端入口/视角待客户在对比清单勾选后再统一开发。原说明：实测打开 移动端/teacher-tdesign.html?role=supervisor 后，首页仍显示「发起教学活动 / 发起签到 / 教学日历」，个人中心显示「当前工作身份：教师」，无任何督导任务列表与现场督导打分表。",
      "codeRef": "移动端/teacher-tdesign.html; 移动端/shared/tdesign-app.js",
      "screenshot": "wanglaoshi-supervisor/mobile/01-teacher-shell-home.png",
      "jumpUrl": "../移动端/teacher-tdesign.html?role=supervisor"
    },
    {
      "id": "sup-ph-02",
      "platform": "移动端",
      "role": "督导专家（王老师·督导视角）",
      "tab": "个人中心 - 切换身份",
      "level": "身份切换缺失",
      "feature": "个人中心未展示「督导专家」身份标签，仅显示「临床带教老师 / 责任导师」",
      "status": "⏸️ 待客户勾选后再建（C类·待明天复核）｜原：身份配置缺失",
      "detail": "【⏸️ 待客户勾选后再建（C类·待明天复核）】按约定 C 类缺失移动端入口/视角待客户在对比清单勾选后再统一开发。原说明：PC 端王老师支持从工作台切换为「督导专家」4 菜单视图；移动端个人中心尚未接入督导专家身份切换。",
      "codeRef": "移动端/shared/tdesign-app.js",
      "screenshot": "wanglaoshi-supervisor/mobile/03-teacher-shell-mine.png",
      "jumpUrl": "../移动端/teacher-tdesign.html?role=supervisor"
    }
  ],
  "comparisons": [
    {
      "id": "wanglaoshi-supervisor-tree-1",
      "code": "1",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "菜单 - 工作台（督导专家视角）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 督导专家工作台",
          "src": "wanglaoshi-supervisor/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端 teacher 壳（未切换至督导视角）",
          "src": "wanglaoshi-supervisor/mobile/01-teacher-shell-home.png"
        },
        {
          "label": "移动端个人中心（缺少督导身份）",
          "src": "wanglaoshi-supervisor/mobile/03-teacher-shell-mine.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 端有独立督导工作台（待办与审批、本月在轮学员概览）；移动端 ?role=supervisor 未生效，回退为普通教师首页",
      "alignDetail": {
        "detailChecklist": "PC 端有独立督导工作台（待办与审批、本月在轮学员概览）；移动端 ?role=supervisor 未生效，回退为普通教师首页",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "PC 端顶部身份切换为「督导专家」并收敛为 4 个督导菜单；移动端无督导视角工作台。",
        "fieldDiff": "移动端为精简字段展示",
        "mockDiff": "独立演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC + 移动端均支持教学督导入口",
        "ccmtvRef": "CCMTV 手册：教学督导模块"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "督导专家在病区/教室巡查听课场景下强依赖移动端快速进入督导待办"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-1.1",
      "code": "1.1",
      "parentId": "wanglaoshi-supervisor-tree-1",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "督导工作台 - 待办与审批卡片（今日待处理督导项）",
      "moduleType": "核心卡片 / 按钮",
      "pcScreenshots": [
        {
          "label": "PC 督导专家工作台",
          "src": "wanglaoshi-supervisor/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 展示督导待办计数与快捷跳转；移动端缺失",
      "alignDetail": {
        "detailChecklist": "PC 展示督导待办计数与快捷跳转；移动端缺失",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC 端完整支持",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "移动端高频刚需，建议同步支持"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-1.2",
      "code": "1.2",
      "parentId": "wanglaoshi-supervisor-tree-1",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "督导工作台 - 身份切换（教师 ↔ 督导专家）",
      "moduleType": "顶栏交互",
      "pcScreenshots": [
        {
          "label": "PC 督导专家工作台",
          "src": "wanglaoshi-supervisor/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 支持多角色身份切换；移动端个人中心未接入督导专家身份",
      "alignDetail": {
        "detailChecklist": "PC 支持多角色身份切换；移动端个人中心未接入督导专家身份",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC 端完整支持",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "移动端高频刚需，建议同步支持"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-2",
      "code": "2",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "督导 - 教学日历（听课/活动排期查看）",
      "moduleType": "一级模块（3 视图）",
      "pcScreenshots": [
        {
          "label": "PC 教学日历（月视图）",
          "src": "wanglaoshi-supervisor/pc/03-教学日历.png"
        },
        {
          "label": "PC 教学日历（周视图）",
          "src": "wanglaoshi-supervisor/pc/05-教学日历-周视图.png"
        },
        {
          "label": "PC 教学日历（议程视图）",
          "src": "wanglaoshi-supervisor/pc/06-教学日历-议程.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教师教学日历入口",
          "src": "wanglaoshi-supervisor/mobile/02-teacher-shell-workbench.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 端支持月/周/议程三视图与全部类型筛选（课程/教学活动）；移动端仅复用普通教师个人教学日历，缺少全院/基地待督导活动筛选",
      "alignDetail": {
        "detailChecklist": "PC 端支持月/周/议程三视图与全部类型筛选（课程/教学活动）；移动端仅复用普通教师个人教学日历，缺少全院/基地待督导活动筛选",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "双端功能范围存在差异，详见截图对比",
        "fieldDiff": "移动端为精简字段展示",
        "mockDiff": "独立演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "双端支持教学活动排期查询",
        "ccmtvRef": "CCMTV 手册：教学活动日历"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "督导专家需随时在手机端查看当日可旁听/督导的教学活动时间地点"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-2.1",
      "code": "2.1",
      "parentId": "wanglaoshi-supervisor-tree-2",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "教学日历 - 月视图 / 周视图 / 议程视图切换",
      "moduleType": "页面级 Tab",
      "pcScreenshots": [
        {
          "label": "PC 周视图",
          "src": "wanglaoshi-supervisor/pc/05-教学日历-周视图.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "月视图 / 周视图 / 议程视图切换（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "月视图 / 周视图 / 议程视图切换",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC 端完整支持",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "移动端高频刚需，建议同步支持"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-2.2",
      "code": "2.2",
      "parentId": "wanglaoshi-supervisor-tree-2",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "教学日历 - 按类型筛选（全部类型 / 课程 / 教学活动）",
      "moduleType": "筛选按钮组",
      "pcScreenshots": [
        {
          "label": "PC 教学日历筛选",
          "src": "wanglaoshi-supervisor/pc/03-教学日历.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "按类型筛选（全部类型 / 课程 / 教学活动）（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "按类型筛选（全部类型 / 课程 / 教学活动）",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC 端完整支持",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "移动端高频刚需，建议同步支持"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-3",
      "code": "3",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "督导 - 督导任务（待督导 / 已完成 / 现场打分）",
      "moduleType": "一级核心模块",
      "pcScreenshots": [
        {
          "label": "PC 督导任务列表",
          "src": "wanglaoshi-supervisor/pc/07-督导任务.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 端完整提供待督导（3项）/已完成队列、分组筛选（第一组）及督导评价填报；移动端完全缺失",
      "alignDetail": {
        "detailChecklist": "PC 端完整提供待督导（3项）/已完成队列、分组筛选（第一组）及督导评价填报；移动端完全缺失",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "双端支持现场督导打分与拍照留痕",
        "ccmtvRef": "CCMTV 手册：教学督导打分"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "现场听课/查房督导时专家不可能抱着电脑，移动端督导打分是最核心刚需"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-3.1",
      "code": "3.1",
      "parentId": "wanglaoshi-supervisor-tree-3",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "督导任务 - 待督导任务列表与分组筛选",
      "moduleType": "状态 Tab + 列表",
      "pcScreenshots": [
        {
          "label": "PC 督导任务列表",
          "src": "wanglaoshi-supervisor/pc/07-督导任务.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 支持按待督导/已完成及督导组筛选；移动端缺失",
      "alignDetail": {
        "detailChecklist": "PC 支持按待督导/已完成及督导组筛选；移动端缺失",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC 端完整支持",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "移动端高频刚需，建议同步支持"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-3.2",
      "code": "3.2",
      "parentId": "wanglaoshi-supervisor-tree-3",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "督导任务 - 现场督导评分表填报与提交",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 督导任务列表",
          "src": "wanglaoshi-supervisor/pc/07-督导任务.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 支持在线填报督导评价表；移动端缺失（强烈建议补齐）",
      "alignDetail": {
        "detailChecklist": "PC 支持在线填报督导评价表；移动端缺失（强烈建议补齐）",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC 端完整支持",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "移动端高频刚需，建议同步支持"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-4",
      "code": "4",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "督导 - 住培学员档案（只读抽查）",
      "moduleType": "一级模块",
      "pcScreenshots": [
        {
          "label": "PC 住培学员档案列表",
          "src": "wanglaoshi-supervisor/pc/08-住培学员档案.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 端提供住培学员档案列表与「查看」详情抽查；移动端缺失",
      "alignDetail": {
        "detailChecklist": "PC 端提供住培学员档案列表与「查看」详情抽查；移动端缺失",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC 端为主",
        "ccmtvRef": "CCMTV 手册：学员档案查询"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "批量查阅学员完整档案以 PC 端大屏为主，移动端低频可不强求"
      }
    },
    {
      "id": "wanglaoshi-supervisor-tree-4.1",
      "code": "4.1",
      "parentId": "wanglaoshi-supervisor-tree-4",
      "role": "督导专家（王老师·督导视角）",
      "group": "partial",
      "modulePath": "住培学员档案 - 学员档案检索与「查看」详情抽屉",
      "moduleType": "操作按钮 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 住培学员档案列表",
          "src": "wanglaoshi-supervisor/pc/08-住培学员档案.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 端支持按条件检索并打开学员完整档案；移动端缺失",
      "alignDetail": {
        "detailChecklist": "PC 端支持按条件检索并打开学员完整档案；移动端缺失",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../王老师.html?role=supervisor",
        "mobileUrl": "../移动端/teacher-tdesign.html?role=supervisor"
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC 端完整支持",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "PC 端重表单/运维操作，无需移植移动端"
      }
    }
  ]
};
