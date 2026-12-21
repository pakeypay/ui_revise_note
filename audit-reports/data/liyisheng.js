// 角色原子级树形走查数据：进修学员（李医生）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["liyisheng"] = {
  "roleKey": "liyisheng",
  "roleName": "进修学员（李医生）",
  "group": "full",
  "pcEntry": "李医生.html",
  "mobileEntry": "",
  "updatedAt": "2026-12-20",
  "placeholders": [
    {
      "id": "li-ph-01",
      "platform": "移动端",
      "role": "进修学员（李医生）",
      "tab": "全角色入口",
      "level": "整端缺失",
      "feature": "进修学员（李医生）移动端入口与页面 100% 缺失",
      "status": "⏸️ 待客户勾选后再建（C类·待明天复核）｜原：功能缺失",
      "detail": "【⏸️ 待客户勾选后再建（C类·待明天复核）】按约定 C 类缺失移动端入口/视角待客户在对比清单勾选后再统一开发。原说明：移动端 m-nav.html 与 mobile-role-registry.js 均未配置进修学员（trainee）角色，进修医生无法在手机端看线上课、查技能课课前安排、填评估反馈或下载证书。",
      "codeRef": "nav.html; 移动端/shared/mobile-role-registry.js",
      "screenshot": "liyisheng/pc/01-landing.png",
      "jumpUrl": "../李医生.html"
    }
  ],
  "comparisons": [
    {
      "id": "liyisheng-tree-1",
      "code": "1",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "菜单 - 工作台（进修学员首页）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 李医生进修工作台",
          "src": "liyisheng/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 端提供进修学员专属工作台（待办与审批、快捷入口、全局搜索）；移动端整体缺失",
      "alignDetail": {
        "detailChecklist": "PC 端提供进修学员专属工作台（待办与审批、快捷入口、全局搜索）；移动端整体缺失",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "PC + 移动端均覆盖进修学员首页",
        "ccmtvRef": "CCMTV 手册：进修生学习端"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "进修医生在院期间主要使用手机查看学习待办与课表，建议复用住培学员端壳快速补齐"
      }
    },
    {
      "id": "liyisheng-tree-1.1",
      "code": "1.1",
      "parentId": "liyisheng-tree-1",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "进修工作台 - 待办与审批卡片（今日待处理 1 项）",
      "moduleType": "核心卡片",
      "pcScreenshots": [
        {
          "label": "PC 李医生进修工作台",
          "src": "liyisheng/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "待办与审批卡片（今日待处理 1 项）（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "待办与审批卡片（今日待处理 1 项）",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
      "id": "liyisheng-tree-1.2",
      "code": "1.2",
      "parentId": "liyisheng-tree-1",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "进修工作台 - 全局搜索与消息通知",
      "moduleType": "顶栏交互",
      "pcScreenshots": [
        {
          "label": "PC 李医生进修工作台",
          "src": "liyisheng/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "全局搜索与消息通知（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "全局搜索与消息通知",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
      "id": "liyisheng-tree-2",
      "code": "2",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "我的学习 - 线上课程（分科室选学）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 线上课程列表",
          "src": "liyisheng/pc/03-线上课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 端提供全部科室/儿科/儿外科/护理专区筛选与在线视频学习；移动端缺失",
      "alignDetail": {
        "detailChecklist": "PC 端提供全部科室/儿科/儿外科/护理专区筛选与在线视频学习；移动端缺失",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "双端完整支持线上视频学习",
        "ccmtvRef": "CCMTV 手册：在线课程学习"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "碎片化时间手机看线上课是进修学员最高频场景，强烈建议双端"
      }
    },
    {
      "id": "liyisheng-tree-2.1",
      "code": "2.1",
      "parentId": "liyisheng-tree-2",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "线上课程 - 科室分类筛选（全部科室 / 儿科 / 儿外科 / 护理专区）",
      "moduleType": "筛选按钮组",
      "pcScreenshots": [
        {
          "label": "PC 线上课程列表",
          "src": "liyisheng/pc/03-线上课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "科室分类筛选（全部科室 / 儿科 / 儿外科 / 护理专区）（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "科室分类筛选（全部科室 / 儿科 / 儿外科 / 护理专区）",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
      "id": "liyisheng-tree-2.2",
      "code": "2.2",
      "parentId": "liyisheng-tree-2",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "线上课程 - 课程详情与视频播放/进度记录",
      "moduleType": "二级页面",
      "pcScreenshots": [
        {
          "label": "PC 线上课程列表",
          "src": "liyisheng/pc/03-线上课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "课程详情与视频播放/进度记录（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "课程详情与视频播放/进度记录",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
      "id": "liyisheng-tree-3",
      "code": "3",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "我的学习 - 技能中心课程（报名/课前安排/成绩）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程",
          "src": "liyisheng/pc/04-技能中心课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 端支持「进入课程」「查看结果」「查看课前安排」三类核心操作；移动端缺失",
      "alignDetail": {
        "detailChecklist": "PC 端支持「进入课程」「查看结果」「查看课前安排」三类核心操作；移动端缺失",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方优势扩展",
        "ccmtvPlatform": "竞品仅基础实训报名",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "进修生到技能中心上课前需手机查看教室、课前预习与现场签到"
      }
    },
    {
      "id": "liyisheng-tree-3.1",
      "code": "3.1",
      "parentId": "liyisheng-tree-3",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "技能中心课程 - 「查看课前安排」弹窗/详情",
      "moduleType": "核心按钮 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程",
          "src": "liyisheng/pc/04-技能中心课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "「查看课前安排」弹窗/详情（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "「查看课前安排」弹窗/详情",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
      "id": "liyisheng-tree-3.2",
      "code": "3.2",
      "parentId": "liyisheng-tree-3",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "技能中心课程 - 「进入课程」与「查看结果」成绩反馈",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程",
          "src": "liyisheng/pc/04-技能中心课程.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "「进入课程」与「查看结果」成绩反馈（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "「进入课程」与「查看结果」成绩反馈",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
      "id": "liyisheng-tree-4",
      "code": "4",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "评价与反馈（待我评估 / 待他人评估）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 评价与反馈",
          "src": "liyisheng/pc/05-评价与反馈.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 端包含「待我评估」与「待他人评估（8项）」双队列及表单填报；移动端缺失",
      "alignDetail": {
        "detailChecklist": "PC 端包含「待我评估」与「待他人评估（8项）」双队列及表单填报；移动端缺失",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "双端支持师生互评与课后问卷",
        "ccmtvRef": "CCMTV 手册：教学评价"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "课后扫码/手机填写教学反馈完成率远高于 PC，建议双端"
      }
    },
    {
      "id": "liyisheng-tree-4.1",
      "code": "4.1",
      "parentId": "liyisheng-tree-4",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "评价与反馈 - 「待我评估」队列与问卷填报",
      "moduleType": "Tab + 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 评价与反馈",
          "src": "liyisheng/pc/05-评价与反馈.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "「待我评估」队列与问卷填报（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "「待我评估」队列与问卷填报",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
      "id": "liyisheng-tree-4.2",
      "code": "4.2",
      "parentId": "liyisheng-tree-4",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "评价与反馈 - 「待他人评估」进度查看",
      "moduleType": "Tab",
      "pcScreenshots": [
        {
          "label": "PC 评价与反馈",
          "src": "liyisheng/pc/05-评价与反馈.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "「待他人评估」进度查看（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "「待他人评估」进度查看",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
      "id": "liyisheng-tree-5",
      "code": "5",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "我的成果 - 我的证书（进修结业/专项技能证书）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 我的证书",
          "src": "liyisheng/pc/06-我的证书.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "PC 端提供已获证书展示与下载打印；移动端缺失（住培学员端已有现成「我的证书」组件可直接复用）",
      "alignDetail": {
        "detailChecklist": "PC 端提供已获证书展示与下载打印；移动端缺失（住培学员端已有现成「我的证书」组件可直接复用）",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "双端支持电子证书亮证下载",
        "ccmtvRef": "CCMTV 手册：结业证书"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "进修生高频在手机端展示/保存电子证书，直接复用住培学员端证书组件即可"
      }
    },
    {
      "id": "liyisheng-tree-5.1",
      "code": "5.1",
      "parentId": "liyisheng-tree-5",
      "role": "进修学员（李医生）",
      "group": "full",
      "modulePath": "我的证书 - 电子证书预览与保存下载",
      "moduleType": "弹窗 / 按钮",
      "pcScreenshots": [
        {
          "label": "PC 我的证书",
          "src": "liyisheng/pc/06-我的证书.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": true,
      "alignSummary": "电子证书预览与保存下载（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "电子证书预览与保存下载",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../李医生.html",
        "mobileUrl": ""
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
    }
  ]
};
