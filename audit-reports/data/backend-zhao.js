// 角色原子级树形走查数据：后台管理员（赵老师）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["backend-zhao"] = {
  "roleKey": "backend-zhao",
  "roleName": "后台管理员（赵老师）",
  "group": "partial",
  "pcEntry": "赵老师.html",
  "mobileEntry": "",
  "updatedAt": "2026-12-20",
  "placeholders": [
    {
      "id": "zhao-ph-01",
      "platform": "PC端",
      "role": "后台管理员（赵老师）",
      "tab": "AI 配置 - 模型配置",
      "level": "一级页面（占位）",
      "feature": "「模型配置」页面为静态占位页，无真实大模型 API Key / 路由配置功能",
      "status": "✅ 已修复｜原：占位页面",
      "detail": "【已修复】实测点击左侧「AI 配置 -> 模型配置」进入后明确显示占位说明，无实际模型参数保存逻辑。",
      "codeRef": "赵老师.html / shared/js/nav-render.js",
      "screenshot": "backend-zhao/pc/12-模型配置.png",
      "jumpUrl": "../赵老师.html"
    },
    {
      "id": "zhao-ph-02",
      "platform": "PC端",
      "role": "后台管理员（赵老师）",
      "tab": "系统运维 - 备份与恢复",
      "level": "一级页面（占位）",
      "feature": "「备份与恢复」页面为静态占位页，无真实数据库快照/恢复任务能力",
      "status": "✅ 已修复｜原：占位页面",
      "detail": "【已修复】实测点击左侧「系统运维 -> 备份与恢复」进入后明确显示占位说明，无备份策略配置与还原操作。",
      "codeRef": "赵老师.html / shared/js/nav-render.js",
      "screenshot": "backend-zhao/pc/14-备份与恢复.png",
      "jumpUrl": "../赵老师.html"
    },
    {
      "id": "zhao-ph-03",
      "platform": "移动端",
      "role": "后台管理员（赵老师）",
      "tab": "全角色入口",
      "level": "整端缺失（不建议做移动端）",
      "feature": "后台管理员无移动端入口（纯 PC 运维角色，正常现象）",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：按设计仅PC端",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：用户权限、官网 CMS、系统参数、备份恢复等均属高危/重表单后台运维，仅保留 PC 端即可。",
      "codeRef": "nav.html",
      "screenshot": "backend-zhao/pc/02-工作台.png",
      "jumpUrl": "../赵老师.html"
    }
  ],
  "comparisons": [
    {
      "id": "backend-zhao-tree-1",
      "code": "1",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "菜单 - 工作台（后台运维总览）",
      "moduleType": "一级大模块",
      "pcScreenshots": [
        {
          "label": "PC 后台管理员工作台",
          "src": "backend-zhao/pc/02-工作台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 端提供后台运维快捷入口与全局搜索；移动端无（系统运维不建议做移动端）",
      "alignDetail": {
        "detailChecklist": "PC 端提供后台运维快捷入口与全局搜索；移动端无（系统运维不建议做移动端）",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "仅 PC 端",
        "ccmtvRef": "CCMTV 手册：系统管理后台"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "系统后台运维属桌面端专职工作，无需移动端"
      }
    },
    {
      "id": "backend-zhao-tree-2",
      "code": "2",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "用户与权限 - 用户管理（4 类人员与用户组）",
      "moduleType": "一级大模块（4 子Tab）",
      "pcScreenshots": [
        {
          "label": "PC 用户管理（院内人员 235）",
          "src": "backend-zhao/pc/03-用户管理.png"
        },
        {
          "label": "PC 外院/国际师资（14）",
          "src": "backend-zhao/pc/04-用户管理-外院-国际师资-14.png"
        },
        {
          "label": "PC 外部学员（8）",
          "src": "backend-zhao/pc/05-用户管理-外部学员-8.png"
        },
        {
          "label": "PC 用户组（34）",
          "src": "backend-zhao/pc/06-用户管理-用户组-34.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 端完整支持院内人员、外院/国际师资、外部学员、用户组四维台账管理；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 端完整支持院内人员、外院/国际师资、外部学员、用户组四维台账管理；移动端无",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "仅 PC 端",
        "ccmtvRef": "CCMTV 手册：人员与权限管理"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "批量账号导入与角色赋权属重表格桌面操作，仅 PC 即可"
      }
    },
    {
      "id": "backend-zhao-tree-2.1",
      "code": "2.1",
      "parentId": "backend-zhao-tree-2",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "用户管理 - 院内人员（235 人）台账与导入",
      "moduleType": "页面级 Tab",
      "pcScreenshots": [
        {
          "label": "PC 院内人员",
          "src": "backend-zhao/pc/03-用户管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "院内人员（235 人）台账与导入（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "院内人员（235 人）台账与导入",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-2.2",
      "code": "2.2",
      "parentId": "backend-zhao-tree-2",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "用户管理 - 外院/国际师资（14 人）台账",
      "moduleType": "页面级 Tab",
      "pcScreenshots": [
        {
          "label": "PC 外院/国际师资",
          "src": "backend-zhao/pc/04-用户管理-外院-国际师资-14.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "外院/国际师资（14 人）台账（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "外院/国际师资（14 人）台账",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-2.3",
      "code": "2.3",
      "parentId": "backend-zhao-tree-2",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "用户管理 - 外部学员（8 人）台账",
      "moduleType": "页面级 Tab",
      "pcScreenshots": [
        {
          "label": "PC 外部学员",
          "src": "backend-zhao/pc/05-用户管理-外部学员-8.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "外部学员（8 人）台账（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "外部学员（8 人）台账",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-2.4",
      "code": "2.4",
      "parentId": "backend-zhao-tree-2",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "用户管理 - 用户组（34 组）与权限分组",
      "moduleType": "页面级 Tab",
      "pcScreenshots": [
        {
          "label": "PC 用户组",
          "src": "backend-zhao/pc/06-用户管理-用户组-34.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "用户组（34 组）与权限分组（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "用户组（34 组）与权限分组",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-3",
      "code": "3",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "网站与内容（官网内容 / 卡片台 / 发布 / 公告 / 讨论区）",
      "moduleType": "一级大模块（5 子菜单）",
      "pcScreenshots": [
        {
          "label": "PC 官网内容管理",
          "src": "backend-zhao/pc/07-官网内容管理.png"
        },
        {
          "label": "PC 官网内容卡片台",
          "src": "backend-zhao/pc/08-官网内容卡片台.png"
        },
        {
          "label": "PC 内容发布",
          "src": "backend-zhao/pc/09-内容发布.png"
        },
        {
          "label": "PC 公告配置",
          "src": "backend-zhao/pc/10-公告配置.png"
        },
        {
          "label": "PC 讨论区管理",
          "src": "backend-zhao/pc/11-讨论区管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 端覆盖官网 CMS、卡片排布、内容发布、公告与角色权限配置、讨论区治理 5 个子页面；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 端覆盖官网 CMS、卡片排布、内容发布、公告与角色权限配置、讨论区治理 5 个子页面；移动端无",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无独立医院教学官网 CMS",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "官网富文本编辑与门户卡片配置仅适合 PC 端"
      }
    },
    {
      "id": "backend-zhao-tree-3.1",
      "code": "3.1",
      "parentId": "backend-zhao-tree-3",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "网站与内容 - 官网内容管理",
      "moduleType": "二级菜单页",
      "pcScreenshots": [
        {
          "label": "PC 官网内容管理",
          "src": "backend-zhao/pc/07-官网内容管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "官网内容管理（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "官网内容管理",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-3.2",
      "code": "3.2",
      "parentId": "backend-zhao-tree-3",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "网站与内容 - 官网内容卡片台",
      "moduleType": "二级菜单页",
      "pcScreenshots": [
        {
          "label": "PC 官网内容卡片台",
          "src": "backend-zhao/pc/08-官网内容卡片台.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "官网内容卡片台（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "官网内容卡片台",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-3.3",
      "code": "3.3",
      "parentId": "backend-zhao-tree-3",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "网站与内容 - 内容发布",
      "moduleType": "二级菜单页",
      "pcScreenshots": [
        {
          "label": "PC 内容发布",
          "src": "backend-zhao/pc/09-内容发布.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "内容发布（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "内容发布",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-3.4",
      "code": "3.4",
      "parentId": "backend-zhao-tree-3",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "网站与内容 - 公告配置（含 9 大体系角色与菜单权限面板）",
      "moduleType": "二级菜单页",
      "pcScreenshots": [
        {
          "label": "PC 公告配置",
          "src": "backend-zhao/pc/10-公告配置.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "公告配置（含 9 大体系角色与菜单权限面板）（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "公告配置（含 9 大体系角色与菜单权限面板）",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-3.5",
      "code": "3.5",
      "parentId": "backend-zhao-tree-3",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "网站与内容 - 讨论区管理（贴文审核/置顶/删除）",
      "moduleType": "二级菜单页",
      "pcScreenshots": [
        {
          "label": "PC 讨论区管理",
          "src": "backend-zhao/pc/11-讨论区管理.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "讨论区管理（贴文审核/置顶/删除）（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "讨论区管理（贴文审核/置顶/删除）",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-4",
      "code": "4",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "AI 配置 - 模型配置（当前 PC 占位）",
      "moduleType": "一级模块（占位）",
      "pcScreenshots": [
        {
          "label": "PC 模型配置（占位页）",
          "src": "backend-zhao/pc/12-模型配置.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 端目前为占位页（无真实模型接入配置）；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 端目前为占位页（无真实模型接入配置）；移动端无",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方前瞻规划",
        "ccmtvPlatform": "无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "模型密钥与调用路由配置属于后台运维，仅 PC 端实现即可"
      }
    },
    {
      "id": "backend-zhao-tree-5",
      "code": "5",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "系统运维（系统设置 / 备份与恢复）",
      "moduleType": "一级大模块（2 子菜单）",
      "pcScreenshots": [
        {
          "label": "PC 系统设置",
          "src": "backend-zhao/pc/13-系统设置.png"
        },
        {
          "label": "PC 备份与恢复（占位页）",
          "src": "backend-zhao/pc/14-备份与恢复.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "PC 端「系统设置」已具备参数配置表单，「备份与恢复」当前为占位页；移动端无",
      "alignDetail": {
        "detailChecklist": "PC 端「系统设置」已具备参数配置表单，「备份与恢复」当前为占位页；移动端无",
        "subPageStatus": "PC 端具备完整页面，含子 Tab 与操作区",
        "subModalStatus": "详情/操作抽屉或弹窗",
        "funcDiff": "仅 PC 端实现，移动端未覆盖",
        "fieldDiff": "移动端无对应页面",
        "mockDiff": "独立演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "双方均有",
        "ccmtvPlatform": "仅 PC 端",
        "ccmtvRef": "CCMTV 手册：系统参数设置"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "仅PC即可",
        "reason": "高危运维与备份恢复仅限 PC 端"
      }
    },
    {
      "id": "backend-zhao-tree-5.1",
      "code": "5.1",
      "parentId": "backend-zhao-tree-5",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "系统运维 - 系统设置（基础参数/安全策略）",
      "moduleType": "二级菜单页",
      "pcScreenshots": [
        {
          "label": "PC 系统设置",
          "src": "backend-zhao/pc/13-系统设置.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "系统设置（基础参数/安全策略）（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "系统设置（基础参数/安全策略）",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
    },
    {
      "id": "backend-zhao-tree-5.2",
      "code": "5.2",
      "parentId": "backend-zhao-tree-5",
      "role": "后台管理员（赵老师）",
      "group": "partial",
      "modulePath": "系统运维 - 备份与恢复（当前 PC 占位）",
      "moduleType": "二级菜单页（占位）",
      "pcScreenshots": [
        {
          "label": "PC 备份与恢复",
          "src": "backend-zhao/pc/14-备份与恢复.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "备份与恢复（当前 PC 占位）（仅 PC 端实现）",
      "alignDetail": {
        "detailChecklist": "备份与恢复（当前 PC 占位）",
        "subPageStatus": "PC 二级页面/子 Tab",
        "subModalStatus": "配套操作弹窗/详情抽屉",
        "funcDiff": "移动端未实现",
        "fieldDiff": "无移动端页面",
        "mockDiff": "与主页面共享演示数据",
        "pcUrl": "../赵老师.html",
        "mobileUrl": ""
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
