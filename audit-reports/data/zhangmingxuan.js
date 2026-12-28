// 角色原子级树形走查数据：住培学员 · 儿科（张明轩）（2026-12-28 复核更新 @ ab576bd5）
window.AUDIT_ROLE_DATA = window.AUDIT_ROLE_DATA || {};
window.AUDIT_ROLE_DATA["zhangmingxuan"] = {
  "roleKey": "zhangmingxuan",
  "roleName": "住培学员 · 儿科（张明轩）",
  "group": "full",
  "pcEntry": "张明轩.html",
  "mobileEntry": "移动端/学员-儿科示例.html",
  "updatedAt": "2026-12-28",
  "placeholders": [
    {
      "id": "zmx-pc-ph-01",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "菜单 - 工作台（常用功能 & 全部功能卡片）",
      "level": "一级页面（首页功能卡片）",
      "feature": "首页卡片「我的轮转」点击无效（静默弹回工作台）",
      "status": "✅ 已修复｜原：死链 / 无效跳转",
      "detail": "【已修复】实测点击 PC 首页「常用功能」和「全部功能」第一张卡片「我的轮转」后，页面静默停留在「角色工作台」未跳转。根因：nav-data.js 的 composeRole 已将菜单改名为「轮转手册」并清空旧 moduleEntrances，而 account-hub.js:330 卡片 target 仍写「我的轮转」，被 init() 校验失败重置回工作台。",
      "codeRef": "shared/js/account-hub.js:330; shared/js/nav-data.js:725-738",
      "screenshot": "zhangmingxuan/pc/01-workbench.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-pc-ph-02",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "菜单 - 工作台（顶部 KPI 卡片区）",
      "level": "一级页面（首页 KPI 卡片）",
      "feature": "顶部 KPI 卡片目标路由为教师/管理员页（课程审核/轮转工作台/科室教学日历/题库管理）",
      "status": "✅ 已修复｜原：死链 / 角色错配",
      "detail": "【已修复】角色工作台 KPI 卡片点击目标写死为教师/管理员页面，学员张明轩点击后全部被 isValidPageForRole 拦截并静默弹回工作台首页。",
      "codeRef": "pages/角色工作台/page.js; shared/js/nav-render.js",
      "screenshot": "zhangmingxuan/pc/01-workbench.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-pc-ph-03",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "菜单 - 工作台（统一待办收件箱）",
      "level": "一级页面（待办面板）",
      "feature": "统一待办收件箱种子消息未绑定张明轩（全绑 wang_student）",
      "status": "✅ 已修复｜原：字段/数据占位",
      "detail": "【已修复】account-hub.js:1218-1225 的 inboxSeed / messageAccounts 中全部学生种子消息只分配给 [\"wang_student\"]，张明轩（zhang_student）默认无种子待办消息。",
      "codeRef": "shared/js/account-hub.js:1218-1225",
      "screenshot": "zhangmingxuan/pc/27-message-drawer.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-pc-ph-04",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "我的成果 - 师资申请（及首页快捷师资申请抽屉）",
      "level": "二级页面 & 抽屉",
      "feature": "住培学员暴露师资申请，且表单只读区硬编码「王老师 · EK1005」",
      "status": "✅ 已修复｜原：角色越权 + 字段占位",
      "detail": "【已修复】在张明轩 PC 首页和「我的成果」均可见「师资申请」，点开申请表单抽屉后，申请人只读信息硬编码展示「王老师 · EK1005」，未读取张明轩 T2503。",
      "codeRef": "pages/师资申请/page.js (.fa-readonly)",
      "screenshot": "zhangmingxuan/pc/deep-31-faculty-apply-drawer.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-pc-ph-05",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "我的学习 - 自适应学习",
      "level": "二级页面",
      "feature": "学员身份回退 T2548 王同学（儿外科基地）",
      "status": "✅ 已修复｜原：字段/数据占位（身份未隔离）",
      "detail": "【已修复】pages/我的自适应学习/page.js 的 demoStudent() 默认回退 PaperSSOT.DEMO_STUDENT（T2548 王同学 / 儿外科），未按 T2503 张明轩（儿科）切换。",
      "codeRef": "pages/我的自适应学习/page.js",
      "screenshot": "zhangmingxuan/pc/09-adaptive.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-pc-ph-06",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "我的成果 - 新学员画像 AT1 / AT2 / AT3",
      "level": "一级页面（3 个专题页）",
      "feature": "三版新学员画像全部硬编码其他学员（王同学 / 李子丰）",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：字段/数据占位（演示硬编码）",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：AT 版本与 AT2 固定绑定 T2548 王同学（儿外科基地）；AT3 全部使用页内 LI_ZIFENG_MOCK 固定展示 T2416 李子丰，均未跟随当前登录学员张明轩。",
      "codeRef": "pages/新学员画像AT版本/page.js; AT2/page.js; AT3/page.js",
      "screenshot": "zhangmingxuan/pc/24-portrait-at1.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-pc-ph-07",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "菜单 - 学习日历",
      "level": "一级页面",
      "feature": "学生身份兜底文案硬编码「王同学 · 儿童呼吸科」",
      "status": "✅ 已修复｜原：字段/数据占位",
      "detail": "【已修复】clinical-calendar.js:2775 在 roleKey === \"student\" 时的兜底文案写死「住院医师 (王同学 · 儿童呼吸科)」。",
      "codeRef": "shared/js/clinical-calendar.js:2775",
      "screenshot": "zhangmingxuan/pc/02-calendar.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-pc-ph-08",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "我的学习 - 选课报名 / 我的成果 - 我的证书",
      "level": "二级页面",
      "feature": "学员 ID 硬编码为演示账号 stu-demo-001",
      "status": "✅ 已修复｜原：字段/数据占位",
      "detail": "【已修复】enroll-renderer-v2.js 的 DEMO_STUDENT 与我的证书接口路径均硬编码 stu-demo-001，未读取张明轩 T2503。",
      "codeRef": "shared/js/enroll-renderer-v2.js; pages/我的证书/page.js",
      "screenshot": "zhangmingxuan/pc/04-enroll.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-pc-ph-09",
      "platform": "PC端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "菜单 - 工作台（内嵌空间物资申请弹窗）",
      "level": "弹窗模板",
      "feature": "空间物资弹窗学生申请人硬编码「王同学」",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：字段/数据占位",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：dashboard-applications.js 中 USERS.student 硬编码 { name: \"王同学\", phone: \"13800000006\" }。",
      "codeRef": "shared/js/dashboard-applications.js",
      "screenshot": "zhangmingxuan/pc/01-workbench.png",
      "jumpUrl": "../张明轩.html"
    },
    {
      "id": "zmx-ph-01",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（快捷操作 / 今日待办）",
      "level": "二级页面（Overlay）",
      "feature": "扫码签到",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：仅Toast提示 / 模拟功能",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：无真实摄像头扫码能力，点击确认仅调 submitStudentScanCode() 弹出「模拟扫码成功：已完成儿科急诊技能工作坊现场签到！」并关闭，不写入真实签到记录。",
      "codeRef": "移动端/shared/tdesign-app.js:11060-11075, 44873-44883",
      "screenshot": "zhangmingxuan/mobile/15-scan-signin.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-02",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（消息通知 / 搜索）",
      "level": "二级页面（Overlay）",
      "feature": "课程满意度评价 / 评价反馈",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：字段/数据占位 + 仅Toast提示",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：课程名「儿童导尿术（男性）」与教师「刘国强 · 410」均为静态硬编码；提交仅 Toast 提示，无持久化。",
      "codeRef": "移动端/shared/tdesign-app.js:11078-11124, 44884-44890",
      "screenshot": "zhangmingxuan/mobile/33-ph-course-feedback.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-03",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "学习 / 首页全部功能",
      "level": "二级 Tab & 二级页面",
      "feature": "临床思维课程 - 跳转外部平台 / 病例卡片",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：仅Toast提示 + 模拟跳转Bug",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：主按钮打开虚构域名 example.com；点击病例卡片将 ct.caseId（如 \"CT-001\"）直接传给 window.open(\"CT-001\") 导致无效相对路径 404。",
      "codeRef": "移动端/shared/tdesign-app.js:2387-2391, 10143-10146, 41396-41401",
      "screenshot": "zhangmingxuan/mobile/34-ph-clinical-overlay.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-04",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（常用功能 / 全部功能）",
      "level": "二级页面（Overlay）",
      "feature": "理论考试 - 阶段考/出科大考/闭卷统考",
      "status": "⏸️ 无需修改（按原设计保留·待明天复核）｜原：引导回PC",
      "detail": "【⏸️ 无需修改（按原设计保留·待明天复核）】按约定保留原设计/历史文件名或内部账号 ID 兼容（教研室/进修管理员 RoleNav 已核实具备独立菜单定义）。原说明：顶部横幅明确提示「阶段性理论考试、出科大考与闭卷统考，请登录 PC 端教学系统完成答卷与人脸验证」。",
      "codeRef": "移动端/shared/tdesign-app.js:760, 9885-9888",
      "screenshot": "zhangmingxuan/mobile/23-theory-exam.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-05",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（全部功能宫格）",
      "level": "二级页面（Overlay）",
      "feature": "我的证书（宫格入口旧版视图）",
      "status": "✅ 已修复｜原：数据占位/分裂 + 仅Toast提示",
      "detail": "【已修复】从首页全部功能进「我的证书」落入旧写死数组 myCertList（含「住培师资证」），下载 PDF / 重新培训全为纯 Toast；与「我的」Tab 的 SSOT 证书页严重分裂。",
      "codeRef": "移动端/shared/tdesign-app.js:10108-10134, 25124-25129",
      "screenshot": "zhangmingxuan/mobile/31-ph-certs-grid-old.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-06",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（全部功能 - 考核与成长）",
      "level": "二级页面（Overlay）",
      "feature": "师资申请",
      "status": "✅ 已修复｜原：角色越权/错配 + 模拟占位",
      "detail": "【已修复】住院医师可见并自动校验「住院医师 · 符合要求」；上传证明 pickFacultyProof() 仅 Toast「已添加证明材料（演示）」。",
      "codeRef": "移动端/shared/tdesign-app.js:750, 4872-4910, 36738",
      "screenshot": "zhangmingxuan/mobile/32-ph-faculty-apply.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-07",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（全部功能 - 其他功能）",
      "level": "二级页面 & 弹窗",
      "feature": "空间和物资申请 - 预约科室与自助拍照归还",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：字段/数据占位 + 模拟功能",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：房间预约弹窗科室硬编码「PICU」；自助归还「点击模拟拍照归还」仅将计数置 1，无真实拍照上传。",
      "codeRef": "移动端/shared/tdesign-app.js:14062, 14680, 36608-36610",
      "screenshot": "zhangmingxuan/mobile/26-space-material.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-08",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（消息通知 - 提醒）",
      "level": "二级页面（通用兜底 Overlay）",
      "feature": "消息跳转「轮转科室变动」→ target:\"轮转\"",
      "status": "✅ 已修复｜原：占位页面 + 仅Toast提示",
      "detail": "【已修复】openFeature 未拦截 \"轮转\"，跌入通用 v-else 占位模板，底部按钮全部写死 @click=\"showToast(act + '成功')\"。",
      "codeRef": "移动端/shared/tdesign-app.js:1121, 11939-11958",
      "screenshot": "zhangmingxuan/mobile/35-ph-msg-rotation-fallback.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-09",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（消息通知 - 互动）",
      "level": "二级页面（通用兜底 Overlay）",
      "feature": "消息跳转「变更确认」",
      "status": "✅ 已修复｜原：串页占位 + 仅Toast提示",
      "detail": "【已修复】消息正文写「501 训练场地」，点进后错读教师端 detailCopy[\"变更确认\"] 硬编码「示教室 A -> 示教室 B」，底部按钮仅 Toast。",
      "codeRef": "移动端/shared/tdesign-app.js:1124, 1633, 11939-11958",
      "screenshot": "zhangmingxuan/mobile/36-ph-msg-change-confirm.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-10",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（日历弹窗 / 消息 / 搜索）",
      "level": "二级页面（旧版静态详情）",
      "feature": "旧版课程/活动详情（儿童导尿术、坏消息告知、PICU教学查房等）",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：占位页面 + 仅Toast提示",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：日历或消息点击旧版静态映射课程/活动进入静态详情卡，底部所有按钮均写死 @click=\"showToast(act + '成功')\"。",
      "codeRef": "移动端/shared/tdesign-app.js:5731-5870, 5813, 5866",
      "screenshot": "zhangmingxuan/mobile/37-ph-old-course-detail.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-11",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（顶部消息铃铛）",
      "level": "一级页面（角标）",
      "feature": "消息未读数角标",
      "status": "✅ 已修复｜原：字段/数据占位",
      "detail": "【已修复】configs.student.messageCount 硬编码为 0，与 messages.student 实际 7 条消息不符。",
      "codeRef": "移动端/shared/tdesign-app.js:707, 1112-1126",
      "screenshot": "zhangmingxuan/mobile/10-messages.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-12",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "学习（线上课程）",
      "level": "三级页面（直播节点）",
      "feature": "进入腾讯会议 / 线上直播间",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：仅Toast提示",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：openMobileLiveRoom 触发 Toast 提示跳转，未配置外链时无实际直播流。",
      "codeRef": "移动端/shared/tdesign-app.js:7206, 7458, 33644-33650",
      "screenshot": "zhangmingxuan/mobile/deep-10-online-detail.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-13",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "轮转（轮转手册）",
      "level": "弹窗（书写大病历）",
      "feature": "大病历拍照识别 OCR 自动填充",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：模拟功能 + 字段/数据占位",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：选图后用 Math.random() 随机生成诊断、固定写死患者姓名「刘某某」，仅模拟 OCR 填充提示。",
      "codeRef": "移动端/shared/tdesign-app.js:20784-20815, 21167",
      "screenshot": "zhangmingxuan/mobile/07-tab-rotation-handbook.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-14",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "我的（我的档案 / 我的画像）",
      "level": "二级页面（个人页）",
      "feature": "能力画像数据绑定（T2503 张明轩）",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：字段/数据占位（身份未隔离）",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：portrait-mobile.js:1001 仅对 ST202401 读真实能力数据，张明轩回退王建军兜底数据；mobile-personal-snapshot.js:122 硬编码「L3 · 16/21 达标」。",
      "codeRef": "移动端/shared/data/mobile-personal-snapshot.js:122; portrait-mobile.js:1001-1018",
      "screenshot": "zhangmingxuan/mobile/28-mine-portrait.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-15",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "我的（成果申报）",
      "level": "弹窗（新建/上传成果）",
      "feature": "上传附件自动 OCR 提取字段",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：模拟功能",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：mockOcrExtract(filename) 仅按文件名关键字正则伪造识别建议与置信度。",
      "codeRef": "移动端/shared/tdesign-app.js:41173, 41180-41205",
      "screenshot": "zhangmingxuan/mobile/42-popup-achievement-upload.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-16",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（选课报名）",
      "level": "弹窗（退课弹窗 showDropCoursePopup）",
      "feature": "旧版退课提交（submitDropCourse）",
      "status": "✅ 已修复｜原：仅Toast提示",
      "detail": "【已修复】本轮深查新增发现：submitDropCourse 提交退课原因后仅弹出 Toast 提示，不改变报名列表状态（与真实 cancelMobileEnrollment 分裂）。",
      "codeRef": "移动端/shared/tdesign-app.js (submitDropCourse)",
      "screenshot": "zhangmingxuan/mobile/deep-14-enroll-mine.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-17",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "评估 / 成绩记录（遗留申诉弹窗）",
      "level": "弹窗（submitEvalAppeal）",
      "feature": "评估申诉提交（submitEvalAppeal）",
      "status": "✅ 已修复｜原：仅Toast提示",
      "detail": "【已修复】本轮深查新增发现：旧版 submitEvalAppeal 仅弹 Toast 无状态持久化。",
      "codeRef": "移动端/shared/tdesign-app.js (submitEvalAppeal)",
      "screenshot": "zhangmingxuan/mobile/deep-22-eval-detail-popup.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-18",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "首页（全局搜索）",
      "level": "二级页面（搜索结果）",
      "feature": "搜索出的旧版评估项评估人硬编码「王同学(本人)」",
      "status": "✅ 已修复｜原：字段/数据占位",
      "detail": "【已修复】configs.student.assessments 中 PICU 出科自评与阶段理论综合考试评估的评估人写死「王同学(本人)」。",
      "codeRef": "移动端/shared/tdesign-app.js:2063, 2088",
      "screenshot": "zhangmingxuan/mobile/11-search.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    },
    {
      "id": "zmx-ph-19",
      "platform": "移动端",
      "role": "住培学员 · 儿科（张明轩）",
      "tab": "遗留隐藏入口（menuGroups）",
      "level": "二级页面（孤立 Overlay）",
      "feature": "学习状态 / 基本信息 / 设置（含假清缓存 12.4MB 与假登出）",
      "status": "⏸️ 硬件/原型边界（待明天复核）｜原：字段/数据占位 + 仅Toast提示",
      "detail": "【⏸️ 硬件/原型边界（待明天复核）】涉及硬件/OCR/第三方平台或旧版演示样例数据，留待明天统一确认是否需要进一步改造或清理。原说明：学习状态混入教师带教数据；基本信息硬编码 FDEK-S2025321/FDEK-T2018321；设置页「清除缓存」写死 Toast 12.4 MB、「退出登录」仅 Toast。",
      "codeRef": "移动端/shared/tdesign-app.js:782-791, 6590-6641, 10915-10945",
      "screenshot": "zhangmingxuan/mobile/40-ph-settings.png",
      "jumpUrl": "../移动端/学员-儿科示例.html"
    }
  ],
  "comparisons": [
    {
      "id": "zmx-cmp-01a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "菜单 - 工作台（首页主视图、常用功能与全部应用）",
      "moduleType": "一级页面",
      "pcScreenshots": [
        {
          "label": "PC 工作台首页",
          "src": "zhangmingxuan/pc/01-workbench.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端首页",
          "src": "zhangmingxuan/mobile/01-tab-home.png"
        },
        {
          "label": "移动端全部功能（服务大厅20项）",
          "src": "zhangmingxuan/mobile/13-all-apps.png"
        },
        {
          "label": "移动端切换身份弹窗",
          "src": "zhangmingxuan/mobile/14-role-switcher.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致（PC死链与种子已修；移动端升级7+1/双视图服务大厅） + 字段不一致 + Mock数据部分不一致",
      "alignDetail": {
        "detailChecklist": "不一致：PC 含 KPI 条（4张错绑死链）+ 常用服务（「我的轮转」死链）+ 4组应用胶囊 + 自定义弹窗；移动端含 Hero 3快捷入口（含扫码签到）+ 今日待办 + 可编辑8宫格 + 20项服务大厅（多出空间/物资申请）。",
        "subPageStatus": "有差异：移动端有独立「全部功能服务大厅」二级页；PC 全量应用直接平铺在首页。",
        "subModalStatus": "有差异：PC 有自定义常用服务弹窗与快捷师资申请抽屉；移动端有切换身份弹窗与首页宫格内联编辑态。",
        "funcDiff": "PC「我的轮转」卡片(shared/js/account-hub.js:330,338)已修复指向「轮转手册」；移动端configs.student.apps(tdesign-app.js:738-757)已移除师资申请并升级为18项服务大厅(7+1可编辑宫格/双视图)，仍保留空间预约/物资借用/我的申请。",
        "fieldDiff": "PC 展示 KPI 指标与统一收件箱；移动端多出扫码签到入口与可编辑宫格。",
        "mockDiff": "PC inboxSeed(account-hub.js:1216-1223)已绑定zhang_student；移动端configs.student.messageCount已修复为7(tdesign-app.js:712)，今日待办仍为静态3条。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "5.5 学习任务 / 6 学习统计"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "学员日常待办与快捷入口核心页，需修复PC死链与移动端冗余项"
      },
      "pcScreenshotsToday": [
        {
          "label": "工作台首页",
          "src": "zhangmingxuan/pc/01-home.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "工作台首页",
          "src": "zhangmingxuan/mobile/01-home.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-01b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "全局顶栏 - 消息中心",
      "moduleType": "抽屉 / 二级页面",
      "pcScreenshots": [
        {
          "label": "PC 消息中心抽屉",
          "src": "zhangmingxuan/pc/27-message-drawer.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端消息通知（通知/提醒/互动）",
          "src": "zhangmingxuan/mobile/10-messages.png"
        },
        {
          "label": "移动端点击「轮转」消息跌入占位页",
          "src": "zhangmingxuan/mobile/35-ph-msg-rotation-fallback.png"
        },
        {
          "label": "移动端点击「变更确认」串到教师文案",
          "src": "zhangmingxuan/mobile/36-ph-msg-change-confirm.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致（移动端已补已读状态/全部已读与精准路由） + 字段基本一致 + Mock数据不一致",
      "alignDetail": {
        "detailChecklist": "已大幅改善：移动端升级.mf-group-card/未读红点/localStorage已读持久化(fdek.mobile.readMessages.v1)与「本页全部已读」按钮；轮转变动改跳「轮转手册」，协调换场改跳「预约训练」，我的报名直达records Tab，变更确认改跳教学日历。",
        "subPageStatus": "移动端为独立全屏消息二级页；PC 为右侧抽屉。",
        "subModalStatus": "无额外子弹窗。",
        "funcDiff": "原占位兜底页与教师文案串页已修复；双端容器形态不同（移动端独立页 vs PC右侧抽屉）。",
        "fieldDiff": "移动端按 3 类消息分 Tab；PC 单列表。",
        "mockDiff": "双端消息池完全独立。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "4.4 审核管理-APP端/微信端"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "消息提醒是双端触达核心，需修复移动端跳转占位"
      },
      "mobileScreenshotsToday": [
        {
          "label": "消息中心",
          "src": "zhangmingxuan/mobile/02-messages.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-02",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "菜单 - 学习日历（月/周/议程视图与日程详情）",
      "moduleType": "一级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学习日历完整页",
          "src": "zhangmingxuan/pc/02-calendar.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端日历弹窗",
          "src": "zhangmingxuan/mobile/12-calendar-popup.png"
        },
        {
          "label": "移动端点击日历日程进旧版静态页",
          "src": "zhangmingxuan/mobile/37-ph-old-course-detail.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致（移动端已升100dvh独立子系统，补月/周/议程与PC同源3组筛选抽屉） + 字段一致 + Mock数据基本一致",
      "alignDetail": {
        "detailChecklist": "移动端由简化弹窗升级为100dvh独立学习日历子系统，顶部支持月/周/议程三视图切换，新增calFilterDrawerVisible(z-index:12000)对齐PC三大筛选分组(对象/个人-科室-全院图层/8科室范围)。",
        "subPageStatus": "双端均为完整一级/全屏子系统视图（移动端100dvh mf-p0-page-popup）。",
        "subModalStatus": "移动端日历本身即弹窗（showCalendarPopup）；点击事件进入旧静态 Overlay。",
        "funcDiff": "移动端缺失周视图、议程表、类型胶囊筛选与真实课程详情联动。",
        "fieldDiff": "PC 展示完整日程类型与时间区间；移动端仅展示当日标题列表。",
        "mockDiff": "PC clinical-calendar.js:2778-2779已动态读取acc.name/dept，兜底改为「张明轩 · 儿科基地」。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无独立日历页",
        "ccmtvRef": "12.5 教学列表（学员端）"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "日程聚合体验优于纯列表，移动端宜补周/日程视图"
      },
      "pcScreenshotsToday": [
        {
          "label": "教学/学习日历",
          "src": "zhangmingxuan/pc/02-calendar.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "教学/学习日历",
          "src": "zhangmingxuan/mobile/03-calendar.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-03a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "教学资源库 - 资源库导航与文件夹下钻（最近访问/学科/课程）",
      "moduleType": "一级页面 / 二级目录",
      "pcScreenshots": [
        {
          "label": "PC 教学资源库首页",
          "src": "zhangmingxuan/pc/12-resource-lib.png"
        },
        {
          "label": "PC 学科资源库列表",
          "src": "zhangmingxuan/pc/deep-03-resource-dept.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端教学资源库首页",
          "src": "zhangmingxuan/mobile/24-resource-lib.png"
        },
        {
          "label": "移动端文件夹/资源下钻",
          "src": "zhangmingxuan/mobile/deep-01-resource-folder.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致 + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "基本一致：双端均向学员开放最近访问、学科资源库、课程资源库并支持文件夹层级浏览；PC 具备左侧云盘树与面包屑。",
        "subPageStatus": "双端均有文件夹下钻视图。",
        "subModalStatus": "本行仅涉及列表与目录浏览，弹窗见后续行。",
        "funcDiff": "PC 支持跨模块错题一键带入搜索词（sessionStorage）；移动端为基础搜索与浏览。",
        "fieldDiff": "资源名称、格式图标、所属科室/课程、更新时间一致。",
        "mockDiff": "同源 resource-library-seed.js / resource-library-store.js。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "8.4 本院资源（所有用户）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "高频查资料场景，双端浏览刚需"
      },
      "pcScreenshotsToday": [
        {
          "label": "教学资源库",
          "src": "zhangmingxuan/pc/15-resources.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "教学资源库",
          "src": "zhangmingxuan/mobile/16-resources.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-03b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "教学资源库 - 格式筛选、排序与多选批量操作",
      "moduleType": "页内操作 / 工具栏",
      "pcScreenshots": [
        {
          "label": "PC 多选与批量操作态",
          "src": "zhangmingxuan/pc/deep-05-resource-multiselect.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端资源库列表（无多选/无批量工具栏）",
          "src": "zhangmingxuan/mobile/24-resource-lib.png"
        }
      ],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅PC有（移动端无多选复选框、无批量下载工具栏与高级排序）",
      "alignDetail": {
        "detailChecklist": "不一致：PC 支持文件格式筛选（视频/PDF/PPT等）、排序切换（时间/热度/名称）与勾选多选批量操作栏；移动端无多选与批量操作能力。",
        "subPageStatus": "无独立子页面。",
        "subModalStatus": "PC 多选后可触发批量下载确认弹窗；移动端无。",
        "funcDiff": "移动端无 Checkbox 多选、无批量下载、格式筛选较精简。",
        "fieldDiff": "PC 多出选中计数、批量操作按钮、排序字段。",
        "mockDiff": "同源资源列表。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品仅PC有基础筛选",
        "ccmtvRef": "8.1 本院资源"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "仅PC即可",
        "reason": "多选批量操作属桌面重交互，移动端保留搜索与轻量筛选即可"
      }
    },
    {
      "id": "zmx-cmp-03c",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "教学资源库 - 具体资源详情与在线预览",
      "moduleType": "抽屉 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 学科资源列表入口",
          "src": "zhangmingxuan/pc/deep-03-resource-dept.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端具体资源详情弹窗",
          "src": "zhangmingxuan/mobile/deep-02-resource-detail-popup.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致 + 字段基本一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "基本一致：双端均可点开具体资源查看元信息与预览内容；PC 为宽幅右侧预览抽屉（含视频/文档预览与示范课视频弹窗），移动端为底部资源详情弹窗（只读查看）。",
        "subPageStatus": "无独立子页（均以抽屉/弹窗承载）。",
        "subModalStatus": "双端均有详情预览弹窗/抽屉；PC 额外有示范课程包视频播放弹窗。",
        "funcDiff": "PC 预览抽屉直接衔接下载/申请下载；移动端偏元信息查看。",
        "fieldDiff": "标题、格式、大小、上传人、所属科室一致。",
        "mockDiff": "同源 ResourceLibraryStore。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "8.4 本院资源 / 9.2-9.4 视频文档音频"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "移动端随时点看课件/视频刚需"
      }
    },
    {
      "id": "zmx-cmp-03d",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "教学资源库 - 申请下载与下载确认弹窗",
      "moduleType": "弹窗",
      "pcScreenshots": [
        {
          "label": "PC 下载/申请下载弹窗",
          "src": "zhangmingxuan/pc/deep-07-resource-download-modal.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅PC有（完整下载用途申请与确认弹窗，移动端暂未开放完整下载审批流）",
      "alignDetail": {
        "detailChecklist": "仅 PC 有：支持单文件/批量下载确认弹窗、填写申请用途说明与下载结果反馈弹窗；移动端学员仅只读查看。",
        "subPageStatus": "无独立子页。",
        "subModalStatus": "PC 有 downloadApplyVisible / downloadConfirmVisible / downloadResultVisible 三个弹窗；移动端无。",
        "funcDiff": "移动端无完整下载申请与批量下载弹窗。",
        "fieldDiff": "仅 PC 含申请用途、说明文本、下载确认项。",
        "mockDiff": "仅 PC 本地记录。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无下载审批流",
        "ccmtvRef": "8.4 本院资源"
      },
      "recommendation": {
        "needFeature": "可选",
        "dualEnd": "仅PC即可",
        "reason": "下载审批与批量导出在 PC 端完成更合适"
      }
    },
    {
      "id": "zmx-cmp-04a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 技能中心课程（课程列表与详情 4 Tab）",
      "moduleType": "一级Tab / 二级详情页",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程列表",
          "src": "zhangmingxuan/pc/05-skill-course.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端技能中心课程列表",
          "src": "zhangmingxuan/mobile/02-tab-teaching-skill.png"
        },
        {
          "label": "移动端详情-学习阶段Tab",
          "src": "zhangmingxuan/mobile/deep-03-skill-detail-stages.png"
        },
        {
          "label": "移动端详情-课程简介Tab",
          "src": "zhangmingxuan/mobile/deep-04-skill-detail-info.png"
        },
        {
          "label": "移动端详情-学习记录Tab",
          "src": "zhangmingxuan/mobile/deep-05-skill-detail-stats.png"
        },
        {
          "label": "移动端详情-结业证书Tab",
          "src": "zhangmingxuan/mobile/deep-06-skill-detail-cert.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "一致：双端均具备课程列表、状态筛选及详情 4 个子 Tab（阶段任务/课程简介/学习记录/结业证书）。",
        "subPageStatus": "双端均有完整二级课程详情页及 4 子 Tab。",
        "subModalStatus": "详情内操作弹窗见下一行。",
        "funcDiff": "核心浏览与学习进度展示双端对齐。",
        "fieldDiff": "课程名、讲师、学时、状态、任务进度完全一致。",
        "mockDiff": "同源 CoursesData / CourseSessionTasks / CourseTaskSSOT。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无技能中心课程体系",
        "ccmtvRef": "12.4 我的培训（学员端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "复旦儿科技能中心核心特色，双端对齐度高"
      },
      "pcScreenshotsToday": [
        {
          "label": "技能中心课程",
          "src": "zhangmingxuan/pc/04-skill-course.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "技能中心课程",
          "src": "zhangmingxuan/mobile/05-skill-course.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-04b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 技能中心课程（课堂签到 / 讨论区 / 测验 / 作业 / 评价弹窗）",
      "moduleType": "弹窗 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 技能中心课程入口",
          "src": "zhangmingxuan/pc/05-skill-course.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端课堂签到弹窗",
          "src": "zhangmingxuan/mobile/deep-07-skill-signin-popup.png"
        },
        {
          "label": "移动端讨论区列表弹窗",
          "src": "zhangmingxuan/mobile/deep-08-skill-discussion-popup.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "一致：双端均完整实现课堂签到、课前信、随堂测验作答、课后作业提交、导师评价查看、同伴互评、AI 学习推荐与课程讨论发帖。",
        "subPageStatus": "移动端随堂测验为独立 Overlay 子页；PC 为右侧抽屉。",
        "subModalStatus": "双端均有签到、讨论、测验、作业、评价等全套子弹窗/抽屉。",
        "funcDiff": "交互容器适配端形态（PC 抽屉 / 移动端底部 Popup），业务能力一致。",
        "fieldDiff": "测验题干、作业提交项、Rubric 与评价维度一致。",
        "mockDiff": "同源 CourseTaskSSOT / CourseDiscussion。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品仅活动签到/评价",
        "ccmtvRef": "12.4 我的培训 / 14.1 考勤签到"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "课堂签到/随堂测/互评/讨论高度适配手机课堂现场"
      }
    },
    {
      "id": "zmx-cmp-05a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 线上课程（课程目录、科室分桶与筛选弹窗）",
      "moduleType": "一级Tab / 筛选弹窗",
      "pcScreenshots": [
        {
          "label": "PC 线上课程列表",
          "src": "zhangmingxuan/pc/07-online-course.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端线上课程列表",
          "src": "zhangmingxuan/mobile/03-tab-teaching-online.png"
        },
        {
          "label": "移动端线上课程筛选弹窗",
          "src": "zhangmingxuan/mobile/deep-09-online-filter-popup.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致 + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "基本一致：双端均支持线上课程浏览与搜索；移动端额外提供科室分桶（儿科/儿外科/护理专区）、筛选弹窗（showOnlineFilterPopup）及课程专栏解锁包弹窗。",
        "subPageStatus": "详情页见下一行。",
        "subModalStatus": "移动端有独立筛选弹窗、专栏详情与解锁包弹窗；PC 为页内顶栏筛选。",
        "funcDiff": "移动端筛选项收口至弹窗，更适合小屏。",
        "fieldDiff": "课程标题、讲师、学习进度、学时字段一致。",
        "mockDiff": "同源 online-course-demo.js / online-course-mobile-ssot.js。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "8.2 视频资源 / 9.1 CCMTV视频"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "碎片化移动学习核心入口"
      },
      "pcScreenshotsToday": [
        {
          "label": "线上课程",
          "src": "zhangmingxuan/pc/05-online-course.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "线上课程",
          "src": "zhangmingxuan/mobile/06-online-course.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-05b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 线上课程（课程详情、病种图谱、视频播放/弹题与讨论）",
      "moduleType": "二级详情页 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 线上课程入口",
          "src": "zhangmingxuan/pc/07-online-course.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端线上课程详情页",
          "src": "zhangmingxuan/mobile/deep-10-online-detail.png"
        },
        {
          "label": "移动端病种图谱Tab",
          "src": "zhangmingxuan/mobile/deep-11-online-detail-graph.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致（移动端直播仅Toast） + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "基本一致：双端均有详情 4 Tab（课程简介/病种图谱/讨论区/结业证书）、视频播放与弹题、教师简介、发起讨论；但移动端直播节点点击仅 Toast 提示。",
        "subPageStatus": "双端均有独立课程详情页及 4 子 Tab。",
        "subModalStatus": "PC 有全屏播放器弹窗、视频弹题弹窗、教师简介抽屉、发起讨论弹窗；移动端有内嵌播放器、讨论发帖弹窗、教师简介弹窗。",
        "funcDiff": "移动端直播间无实际流播放（仅 Toast）。",
        "fieldDiff": "章节目录、病种节点、弹题与证书一致。",
        "mockDiff": "同源 OnlineCourseDemo / VideoQuestionRuntime。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "9.1-9.4 视频/文档/音频"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "视频播放与弹题双端刚需，移动端需接真实直播外链"
      }
    },
    {
      "id": "zmx-cmp-06a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 教学活动（我的活动 / 公开观摩列表与多维筛选）",
      "moduleType": "一级Tab / 二级分栏",
      "pcScreenshots": [
        {
          "label": "PC 我的活动",
          "src": "zhangmingxuan/pc/06-teaching-activity.png"
        },
        {
          "label": "PC 公开观摩Tab",
          "src": "zhangmingxuan/pc/deep-16-activity-public.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端我的活动",
          "src": "zhangmingxuan/mobile/05-tab-teaching-activity.png"
        },
        {
          "label": "移动端公开观摩分栏",
          "src": "zhangmingxuan/mobile/deep-12-activity-public.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "一致：双端均支持「我的活动 / 公开观摩」双分栏、状态筛选及科室/类型筛选；移动端额外提供「导出考勤」按钮。",
        "subPageStatus": "双端均有分栏视图，详情页见下一行。",
        "subModalStatus": "本行为列表与筛选。",
        "funcDiff": "完全对齐。",
        "fieldDiff": "活动名称、时间、主讲人、科室、类型、考勤状态一致。",
        "mockDiff": "同源 cta-store.js / cta-policy.js。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "12.5 教学列表 / 12.8 院级活动"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "临床教学查房/病例讨论高频场景"
      },
      "pcScreenshotsToday": [
        {
          "label": "教学活动",
          "src": "zhangmingxuan/pc/06-activity.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "教学活动",
          "src": "zhangmingxuan/mobile/07-activity.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-06b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 教学活动（活动详情、活动资料预览与签入/签出弹窗）",
      "moduleType": "二级详情页 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 签入/签出弹窗",
          "src": "zhangmingxuan/pc/deep-18-activity-signin.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端活动详情页",
          "src": "zhangmingxuan/mobile/deep-13-activity-detail.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "一致：双端均支持查看活动资料在线预览、6 位码签入/签出、随堂测验与主讲人凭证上传。",
        "subPageStatus": "移动端为独立活动详情 Overlay；PC 在列表行操作打开抽屉/弹窗。",
        "subModalStatus": "PC 有活动资料抽屉、文件预览弹窗、签入/签出弹窗、随堂测验弹窗；移动端有资料预览弹窗与随堂测验 Overlay。",
        "funcDiff": "业务能力对齐。",
        "fieldDiff": "签到码、资料列表、测验得分一致。",
        "mockDiff": "同源 cta-store.js / activity-signin.js。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "12.4 我的培训 / 14.1 考勤签到"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "现场签入签出与资料查看属移动端强场景"
      }
    },
    {
      "id": "zmx-cmp-07a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 选课报名（可选课程 / 我的报名 / 大纲与退课）",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 选课报名",
          "src": "zhangmingxuan/pc/04-enroll.png"
        },
        {
          "label": "PC 我的报名Tab",
          "src": "zhangmingxuan/pc/deep-19-enroll-mine.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端选课报名",
          "src": "zhangmingxuan/mobile/16-enroll.png"
        },
        {
          "label": "移动端我的报名Tab",
          "src": "zhangmingxuan/mobile/deep-14-enroll-mine.png"
        },
        {
          "label": "移动端课程大纲与课前信弹窗",
          "src": "zhangmingxuan/mobile/deep-15-enroll-syllabus-popup.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致（移动端选课跳转与退选持久化已修复） + 字段一致 + Mock数据基本一致",
      "alignDetail": {
        "detailChecklist": "基本一致：双端均有「选课报名 / 我的报名」双 Tab 与报名/退课；移动端多出大纲/课前信弹窗，但旧版 submitDropCourse 仅 Toast 无状态变更。",
        "subPageStatus": "双端均有双 Tab 视图。",
        "subModalStatus": "移动端有课程大纲弹窗与退课弹窗；PC 有必修课程目录抽屉（见下行）。",
        "funcDiff": "submitDropCourse(tdesign-app.js:42286-42301)已更新enrolled=false/status=\"退选审核中\"并写入localStorage(fdek_mobile_dropped_courses)；PC enroll-renderer-v2.js已无stu-demo-001硬编码。",
        "fieldDiff": "课程名、时间地点、名额、报名状态一致。",
        "mockDiff": "PC DEMO_STUDENT 硬编码 stu-demo-001。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "12.10 约课报名（所有用户）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "选课抢课与退课手机端刚需，需修旧退课假Toast"
      },
      "pcScreenshotsToday": [
        {
          "label": "选课报名",
          "src": "zhangmingxuan/pc/07-enroll.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "选课报名",
          "src": "zhangmingxuan/mobile/08-enroll.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-07b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 选课报名 - 住培必修课程目录抽屉",
      "moduleType": "抽屉",
      "pcScreenshots": [
        {
          "label": "PC 选课报名入口（含必修目录按钮）",
          "src": "zhangmingxuan/pc/04-enroll.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅PC有（移动端未提供独立住培必修课程目录抽屉）",
      "alignDetail": {
        "detailChecklist": "仅 PC 有 catalogVisible 抽屉展示培养阶段必修课全集。",
        "subPageStatus": "无独立子页。",
        "subModalStatus": "仅 PC 有抽屉。",
        "funcDiff": "移动端无对应抽屉。",
        "fieldDiff": "培养阶段、必修课清单、完成状态。",
        "mockDiff": "PC 本地课程目录数据。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "仅PC即可",
        "reason": "全量必修目录偏大表检索，PC 端展示更清晰"
      }
    },
    {
      "id": "zmx-cmp-08a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 年度课程计划（计划清单、学年/类型筛选与规范查看）",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 年度课程计划主表",
          "src": "zhangmingxuan/pc/03-annual-plan.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端年度课程计划",
          "src": "zhangmingxuan/mobile/17-annual-plan.png"
        },
        {
          "label": "移动端阶段细目与考核规范弹窗",
          "src": "zhangmingxuan/mobile/deep-16-annual-plan-detail.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致（已升独立子系统并同步PC存储键fdek.annual-plan.v2） + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "已升级为独立子系统（合并紧凑学时卡、去达标率与重复基地字样），支持课程行点击直达(openAnnualPlanCourse)并与PC端共享fdek.annual-plan.v2。",
        "subPageStatus": "无独立子页。",
        "subModalStatus": "移动端有只读规范弹窗（showYearPlanDetailPopup）；PC 的加课与 F1-F5 弹窗见下行。",
        "funcDiff": "浏览与筛选对齐。",
        "fieldDiff": "学年、类别、必修/选修、学时进度一致。",
        "mockDiff": "同源年度课程池。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "5.5 学习任务（所有用户）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "查看年度必修学时进度双端刚需"
      },
      "pcScreenshotsToday": [
        {
          "label": "年度课程计划",
          "src": "zhangmingxuan/pc/03-annual-plan.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "年度课程计划",
          "src": "zhangmingxuan/mobile/04-annual-plan.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-08b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 年度课程计划 - 自主添加选修抽屉 & F1-F5 实训/证明弹窗",
      "moduleType": "抽屉 / 弹窗群",
      "pcScreenshots": [
        {
          "label": "PC 年度课程计划（含加课与实训入口）",
          "src": "zhangmingxuan/pc/03-annual-plan.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能部分一致（移动端已补「自主添加选修课程」并同步PC；F1-F5弹窗待核） + 字段基本一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "状态变更（仅PC有→双端都有）：移动端已在年度课程计划顶部工具栏新增「自主添加」入口(tdesign-app.js:4474)及选修添加弹窗(L20908-20940)，支持添加/移除并写入fdek.annual-plan.v2与PC同步。",
        "subPageStatus": "无独立子页。",
        "subModalStatus": "仅 PC 存在 1 抽屉 + 5 弹窗。",
        "funcDiff": "移动端为纯查看态。",
        "fieldDiff": "选修课勾选池、F1-F5 实训步骤与学分证明字段。",
        "mockDiff": "PC 本地进度状态。",
        "pcUrl": "../张明轩.html",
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
        "reason": "自主加选修与 F1-F5 重交互推演留在 PC 即可"
      },
      "pcScreenshotsToday": [
        {
          "label": "自主添加选修",
          "src": "zhangmingxuan/pc/03-annual-plan.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "自主添加选修",
          "src": "zhangmingxuan/mobile/04-annual-plan.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-09",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 临床思维课程（外部平台 SSO 跳转）",
      "moduleType": "一级Tab / 二级页面",
      "pcScreenshots": [
        {
          "label": "PC 临床思维课程（2张项目卡）",
          "src": "zhangmingxuan/pc/08-clinical-thinking.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端学习Tab-临床思维课程",
          "src": "zhangmingxuan/mobile/04-tab-teaching-clinical.png"
        },
        {
          "label": "移动端临床思维Overlay（病例卡点击404 Bug）",
          "src": "zhangmingxuan/mobile/34-ph-clinical-overlay.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能不一致（移动端跳转Bug未修：caseId直传window.open） + 字段不一致 + Mock数据不一致",
      "alignDetail": {
        "detailChecklist": "不一致：PC 展示 2 张项目级 SSO 卡；移动端展示病例级卡片但点击传 caseId 给 window.open 导致 404，主按钮跳虚构域名。",
        "subPageStatus": "无内部子页（均为外跳）。",
        "subModalStatus": "无弹窗。",
        "funcDiff": "Bug仍在：tdesign-app.js:7455调用openStudentClinicalExternal(ct.caseId)，L48068-48073将caseId当作URL传入window.open(url||\"https://ext-clinical-thinking.example.com/\")。",
        "fieldDiff": "PC 为项目级字段；移动端为病例级字段。",
        "mockDiff": "PC 读 ClinicalThinkingTraining.getStudentProjects()；移动端读本地 clinicalThinkingCases。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无虚拟病例推演",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "外部平台跳转即可，需立即修复移动端 CT-001 404 Bug"
      }
    },
    {
      "id": "zmx-cmp-10",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的学习 - 自适应学习（科室自测 / 学习路径 / 规则与申诉弹窗）",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 自适应学习",
          "src": "zhangmingxuan/pc/09-adaptive.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端自适应学习-科室自测",
          "src": "zhangmingxuan/mobile/22-adaptive.png"
        },
        {
          "label": "移动端自适应学习-我的学习路径Tab",
          "src": "zhangmingxuan/mobile/deep-19-adaptive-path.png"
        },
        {
          "label": "移动端掌握度判定规则弹窗",
          "src": "zhangmingxuan/mobile/deep-20-adaptive-rules-popup.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据基本一致（PC已按T2503/张明轩隔离）",
      "alignDetail": {
        "detailChecklist": "一致：双端均完整具备「科室自测 / 我的学习路径」双 Tab、在线刷题、判定规则弹窗、题目疑义申诉与我的复核记录。",
        "subPageStatus": "双端均有双 Tab + 答题视图。",
        "subModalStatus": "双端均有规则弹窗、申诉弹窗、我的复核记录弹窗/抽屉。",
        "funcDiff": "功能完全对齐。",
        "fieldDiff": "病种掌握度、题量、正确率、申诉字段一致。",
        "mockDiff": "PC pages/我的自适应学习/page.js:33-41已修复为按账号返回T2503张明轩或T2548王同学；移动端修复了疑问弹窗截断，但myExamMe(L30870)仍默认回退DEMO_STUDENT||T2548。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "7.3 试题练习（学员端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "碎片化刷题与错题攻关是移动端王牌场景"
      }
    },
    {
      "id": "zmx-cmp-11",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的轮转 - 轮转手册（8 类登记表单、历史切换与出科考核）",
      "moduleType": "一级Tab / 多弹窗",
      "pcScreenshots": [
        {
          "label": "PC 轮转手册",
          "src": "zhangmingxuan/pc/10-handbook.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端轮转手册主视图",
          "src": "zhangmingxuan/mobile/07-tab-rotation-handbook.png"
        },
        {
          "label": "移动端下一站轮转预告弹窗",
          "src": "zhangmingxuan/mobile/deep-23-rotation-next-popup.png"
        },
        {
          "label": "移动端历史轮转科室切换弹窗",
          "src": "zhangmingxuan/mobile/deep-24-rotation-history-popup.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致（已对齐PC schema：按月门急诊/多图/管床推算/手术角色/500字锁定/考官细项量表） + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "已深度对齐PC schema并清理死弹窗rotationRecordForm：门急诊按月+dailyAvg+最多6张图上传；管床推算日均；手术角色胶囊单选；出科小结500字限制且提交锁定；考官评估展示逐项只读量表。",
        "subPageStatus": "双端均按科室动态切换手册内容。",
        "subModalStatus": "PC 为动态表单登记抽屉；移动端有 9 个细分录入/查看弹窗（大病历/病种/技能/手术/抢救/活动/小结/评语/出科成绩）。",
        "funcDiff": "移动端大病历 OCR 为随机假数据占位，需明确是否接入真 OCR 或改为纯手工录入。",
        "fieldDiff": "同源 handbook-schemas.js 动态字段。",
        "mockDiff": "同源 rotations.js / handbook-program-v2.js。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.10 轮转手册 / 10.12 大病历上传"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "住培核心主线，床旁随时登记病种/技能刚需"
      },
      "pcScreenshotsToday": [
        {
          "label": "轮转手册",
          "src": "zhangmingxuan/pc/08-rotation-handbook.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "轮转手册",
          "src": "zhangmingxuan/mobile/09-rotation-handbook.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-12",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的轮转 - 我的导师（责任导师双选 / 指导医师 / 面谈与协议）",
      "moduleType": "一级Tab / 二级页 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 我的责任导师",
          "src": "zhangmingxuan/pc/11-mentor.png"
        },
        {
          "label": "PC 我的指导医师Tab",
          "src": "zhangmingxuan/pc/deep-23-mentor-advisor.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端轮转Tab-导师",
          "src": "zhangmingxuan/mobile/08-tab-rotation-mentor.png"
        },
        {
          "label": "移动端我的责任导师独立页",
          "src": "zhangmingxuan/mobile/25-mentor-overlay.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致（已补齐导师协议书A4预览/打印与志愿顺位进度） + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "mentor-mobile.js新增openAgreement/agreementClauses/printAgreement（可打印A4导师协议书）及第1~3志愿顺位展示。",
        "subPageStatus": "PC 为双 Tab（责任导师/指导医师）；移动端为轮转-导师子页 + 独立责任导师 Overlay（含我的导师/报名双 Tab）。",
        "subModalStatus": "双端均有导师详情、协议/提交预览、转导师、面谈记录等弹窗/抽屉。",
        "funcDiff": "完全对齐。",
        "fieldDiff": "导师职称、带教年限、双选状态、面谈内容一致。",
        "mockDiff": "同源 rotations.js / mentor-demo.js / doctors-info.js。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "17.4 我的导师 / 17.5 导师更换申请"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "双选/面谈/转导师双端均需流畅支持"
      },
      "pcScreenshotsToday": [
        {
          "label": "我的导师",
          "src": "zhangmingxuan/pc/09-mentor.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "我的导师",
          "src": "zhangmingxuan/mobile/10-mentor.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-13",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "训练与考试 - 理论考试（出科考/年度考/随堂测/补考/错题本）",
      "moduleType": "二级页面 / 答题流",
      "pcScreenshots": [
        {
          "label": "PC 理论考试（4来源×5状态）",
          "src": "zhangmingxuan/pc/13-theory-exam.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端理论考试（含大考回PC提示）",
          "src": "zhangmingxuan/mobile/23-theory-exam.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能不一致（大考引导回PC） + 字段基本一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "不一致：PC 支持全部正式大考在线答题、成绩解析与错题一键跳资源库；移动端明确拦截阶段考/出科大考/闭卷统考引导回 PC，仅支持轻练习与错题查看。",
        "subPageStatus": "双端均有列表/答题/成绩/错题视图。",
        "subModalStatus": "移动端有答题卡弹窗（myExamQuestionSheet）。",
        "funcDiff": "正式大考按产品口径收口 PC（需人脸验证与防切屏）。",
        "fieldDiff": "试卷名、分值、考试时间、状态一致。",
        "mockDiff": "同源 PaperSSOT / QuestionSSOT / AnnualMakeup。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "7.2 我的考试（学员端）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "正式大考/闭卷考保留 PC 防作弊，移动端保留成绩与错题本"
      }
    },
    {
      "id": "zmx-cmp-14a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "训练与考试 - 预约训练（训练室日历、预约表单与同伴选择）",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 预约训练（训练室+月历）",
          "src": "zhangmingxuan/pc/14-book-training.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端预约训练-场地预约",
          "src": "zhangmingxuan/mobile/20-book-training.png"
        },
        {
          "label": "移动端预约训练-预约记录Tab",
          "src": "zhangmingxuan/mobile/deep-17-book-training-records.png"
        },
        {
          "label": "移动端房间预订表单弹窗",
          "src": "zhangmingxuan/mobile/deep-18-book-training-popup.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能基本一致 + 字段基本一致 + Mock数据部分不一致",
      "alignDetail": {
        "detailChecklist": "基本一致：PC 含月历占用视图 + 预约抽屉 + 独立添加同行学员弹窗；移动端为「场地预约/预约记录」双 Tab + 预订弹窗，同伴选择精简。",
        "subPageStatus": "移动端自带「预约记录」子 Tab。",
        "subModalStatus": "PC 有预约抽屉、同伴弹窗、占用时段弹窗；移动端有房间预订弹窗。",
        "funcDiff": "移动端无独立同伴选择器弹窗。",
        "fieldDiff": "日期、时段、房间、训练项目一致。",
        "mockDiff": "PC 存 localStorage[\"fdek_student_training_records\"]；移动端独立数据。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无技能室自主预约",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "技能中心核心预约场景，手机预约体验更佳"
      }
    },
    {
      "id": "zmx-cmp-14b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "训练与考试 - 我的训练（预约记录、详情抽屉与取消预约）",
      "moduleType": "二级页面 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 我的训练列表",
          "src": "zhangmingxuan/pc/15-my-training.png"
        },
        {
          "label": "PC 训练预约详情抽屉",
          "src": "zhangmingxuan/pc/deep-26-my-training-drawer.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端我的训练",
          "src": "zhangmingxuan/mobile/21-my-training.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据部分不一致",
      "alignDetail": {
        "detailChecklist": "一致：双端均支持按状态筛选、查看详情、取消预约与跳转新建；PC 顶部多 4 张统计 KPI 卡。",
        "subPageStatus": "无独立子页。",
        "subModalStatus": "PC 有详情抽屉与取消原因弹窗；移动端为卡片展开与取消确认。",
        "funcDiff": "对齐度高。",
        "fieldDiff": "训练室、时段、器材、状态一致。",
        "mockDiff": "PC 与预约训练共用 localStorage；移动端独立维护。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "随时查看/取消个人实训预约刚需"
      }
    },
    {
      "id": "zmx-cmp-15a",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的评估 - 评估任务（待我评估 / 待他人评估 / 填写与结果详情）",
      "moduleType": "一级Tab / 弹窗抽屉",
      "pcScreenshots": [
        {
          "label": "PC 待我评估",
          "src": "zhangmingxuan/pc/16-eval-tasks.png"
        },
        {
          "label": "PC 待他人评估Tab",
          "src": "zhangmingxuan/pc/deep-27-eval-others.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端评估Tab-待我评估",
          "src": "zhangmingxuan/mobile/06-tab-assessment.png"
        },
        {
          "label": "移动端评估Tab-待他人评估",
          "src": "zhangmingxuan/mobile/deep-21-eval-others.png"
        },
        {
          "label": "移动端评估详情弹窗",
          "src": "zhangmingxuan/mobile/deep-22-eval-detail-popup.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致（Tab文案对齐待我处理/他人评我，去硬编码，申诉已持久化） + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "评估任务Tab对齐PC为「待我处理/他人评我」，筛选升.mf-p1-strip，打分弹窗升100dvh；mStudentEval去除硬编码(90/优秀/刘国强)；submitEvalAppeal已写入fdek_mobile_eval_appeals并更新状态。",
        "subPageStatus": "双端均有双 Tab 视图。",
        "subModalStatus": "PC 有大病历/DOPS/Mini-CEX/OSCE/出科技能抽屉与弹窗；移动端有表单填写弹窗、详情弹窗与复核弹窗。",
        "funcDiff": "移动端遗留旧版 submitEvalAppeal 仅 Toast，其余主流程对齐。",
        "fieldDiff": "评估类型、科室、量表项、复核意见一致。",
        "mockDiff": "同源 EvalTasks / EvalSummative / OsceStore。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.15 过程考核 / 11.5 360评估"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "床旁互评与评价反馈是移动端高频场景"
      },
      "pcScreenshotsToday": [
        {
          "label": "评估任务",
          "src": "zhangmingxuan/pc/10-assessment.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "评估任务",
          "src": "zhangmingxuan/mobile/11-assessment.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-15b",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的评估 - 评估任务 - 学员主动发起评估（Mini-CEX / DOPS / 360°）",
      "moduleType": "抽屉 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 发起评估抽屉",
          "src": "zhangmingxuan/pc/deep-28-eval-launch-drawer.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端悬浮FAB-发起评估弹窗",
          "src": "zhangmingxuan/mobile/41-popup-stu-eval-launch.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "一致：双端均允许学员向当前轮转指导医师主动发起评估。",
        "subPageStatus": "无独立子页。",
        "subModalStatus": "PC 为发起评估抽屉；移动端为右下角悬浮 FAB 触发底部弹窗。",
        "funcDiff": "完全对齐。",
        "fieldDiff": "评估工具类型、被邀教师、轮转科室、备注一致。",
        "mockDiff": "同源 EvalTasks / Rotations。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.18 形成性评价"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "学员临床操作后当场扫码/手机发起 Mini-CEX/DOPS 刚需"
      }
    },
    {
      "id": "zmx-cmp-16",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的评估 - 成绩与评估记录（5 阶段筛选与明细抽屉）",
      "moduleType": "二级页面 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 成绩与评估记录列表",
          "src": "zhangmingxuan/pc/17-eval-records.png"
        },
        {
          "label": "PC 成绩详情抽屉",
          "src": "zhangmingxuan/pc/deep-29-eval-record-drawer.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端成绩与评估记录",
          "src": "zhangmingxuan/mobile/18-eval-records.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致（已补3栏概览条、PC 3项筛选抽屉与范围下拉） + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "成绩与评估记录升级3栏KPI概览条、「含待开展/仅已出结果」范围下拉与stuRecordFilterDrawerOpen底部3项筛选抽屉。",
        "subPageStatus": "无独立子页。",
        "subModalStatus": "PC 为右侧详情抽屉（含出科 3 子 Tab）；移动端为详情弹窗。",
        "funcDiff": "对齐度高。",
        "fieldDiff": "阶段分类、得分/等级、时间一致。",
        "mockDiff": "同源 EvalTasks / EvalSummative / OsceStore / AnnualMakeup。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.15 过程考核 / 10.14 出科考核"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "随时查成绩与阶段评估记录刚需"
      },
      "pcScreenshotsToday": [
        {
          "label": "成绩与评估记录",
          "src": "zhangmingxuan/pc/11-grade-records.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "成绩与评估记录",
          "src": "zhangmingxuan/mobile/12-grade-records.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-17",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的评估 - 年度谈话（R2C2 年度谈话与学习计划）",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 年度谈话时间线",
          "src": "zhangmingxuan/pc/18-annual-talk.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端年度谈话（fdek-r2c2-student）",
          "src": "zhangmingxuan/mobile/19-annual-talk.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致（已升独立子系统，补历史学年完整详情与最多5附件证据上传） + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "升级独立子系统(顶部‹返回+紧凑头卡)；r2c2-mobile.js新增selectedArchiveKey历史学年完整详情查看与evFiles/onEvFiles证据文件上传(最多5份)。",
        "subPageStatus": "无独立子页。",
        "subModalStatus": "双端均有证据提交弹窗与等级标准说明；PC 额外挂接申诉弹窗。",
        "funcDiff": "核心业务完全对齐。",
        "fieldDiff": "R2C2 四阶段谈话与计划字段一致。",
        "mockDiff": "同源 EvalSummative / MilestoneWorkflow。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无R2C2谈话体系",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "儿科住培胜任力特色，移动端组件已完备"
      },
      "pcScreenshotsToday": [
        {
          "label": "年度谈话",
          "src": "zhangmingxuan/pc/12-r2c2.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "年度谈话",
          "src": "zhangmingxuan/mobile/13-r2c2.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-18",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的成果 - 成果申报（列表、详情与新建/上传弹窗）",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 成果申报列表",
          "src": "zhangmingxuan/pc/19-achievement.png"
        },
        {
          "label": "PC 新建申报弹窗",
          "src": "zhangmingxuan/pc/deep-30-achievement-modal.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端成果申报列表",
          "src": "zhangmingxuan/mobile/30-mine-achievements.png"
        },
        {
          "label": "移动端新建申报弹窗（含模拟OCR）",
          "src": "zhangmingxuan/mobile/42-popup-achievement-upload.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致（新建表单升01/02/03白卡，详情收敛mf-form-card） + 字段一致 + Mock数据一致",
      "alignDetail": {
        "detailChecklist": "新建成果申报表单重构为「01 证明材料 / 02 成果信息 / 03 时间与备注」三段白卡(.mf-form-card)，详情页收敛统一；OCR提取仍为模拟边界。",
        "subPageStatus": "移动端有独立成果详情 Overlay。",
        "subModalStatus": "双端均有新建申报弹窗；移动端多放弃编辑确认弹窗。",
        "funcDiff": "移动端模拟 OCR 需评估保留或替换。",
        "fieldDiff": "论文/课题/获奖/专利字段与审核状态一致。",
        "mockDiff": "同源 ResultTypes / StudentResultRecords。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无独立成果申报",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "手机拍照上传证书/论文方便，需明确模拟OCR替换策略"
      },
      "pcScreenshotsToday": [
        {
          "label": "成果申报",
          "src": "zhangmingxuan/pc/13-achievements.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "成果申报",
          "src": "zhangmingxuan/mobile/14-achievements.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-19",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的成果 - 师资申请（列表与申请抽屉）",
      "moduleType": "二级页面 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 师资申请列表",
          "src": "zhangmingxuan/pc/20-faculty-apply.png"
        },
        {
          "label": "PC 师资申请抽屉（硬编码王老师）",
          "src": "zhangmingxuan/pc/deep-31-faculty-apply-drawer.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端师资申请（越权/模拟）",
          "src": "zhangmingxuan/mobile/32-ph-faculty-apply.png"
        }
      ],
      "alignStatus": "双端均无（已按权限移除·仅教师端有）",
      "defaultKeepMobile": false,
      "alignSummary": "已修复权限越权：PC与移动端学员端菜单/服务大厅均已移除「师资申请」（仅保留在教师端）",
      "alignDetail": {
        "detailChecklist": "不一致且均越权：住培学员不应具备师资申请权限；PC 申请抽屉硬编码王老师 EK1005；移动端自动判定符合要求且传材料仅 Toast。",
        "subPageStatus": "移动端有 list/form/detail 三态。",
        "subModalStatus": "PC 有申请抽屉与详情弹窗。",
        "funcDiff": "shared/js/nav-data.js:727-740(roles.student)与移动端configs.student.apps(tdesign-app.js:738-757)均已不再包含「师资申请」；仅在roles.teacher(nav-data.js:762)暴露。",
        "fieldDiff": "PC 申请人字段错误写死王老师。",
        "mockDiff": "双端数据独立。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "不建议",
        "dualEnd": "不建议",
        "reason": "住培学员不应具备师资申请权限，建议双端隐藏"
      }
    },
    {
      "id": "zmx-cmp-20",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的成果 - 我的证书（证书画廊与高清预览/打印）",
      "moduleType": "二级页面 / 弹窗",
      "pcScreenshots": [
        {
          "label": "PC 我的证书画廊",
          "src": "zhangmingxuan/pc/21-certificates.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端「我的」Tab-证书（SSOT版）",
          "src": "zhangmingxuan/mobile/29-mine-certs-ssot.png"
        },
        {
          "label": "移动端首页宫格-证书（旧静态分裂版）",
          "src": "zhangmingxuan/mobile/31-ph-certs-grid-old.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致（移动端旧分裂列表已清理，证书预览弹窗统一改t-popup） + 字段一致 + Mock数据基本一致",
      "alignDetail": {
        "detailChecklist": "已清理旧myCertList分裂入口，PC pages/我的证书/page.js已去除stu-demo-001硬编码；移动端证书预览由原生<dialog>统一替换为t-popup(certDialogVisible)。注：遗留detailCopy[\"我的证书\"]静态文案(L1686)仍含\"住培师资证\"。",
        "subPageStatus": "移动端存在两套互不相通的证书子页。",
        "subModalStatus": "PC 与移动端「我的」Tab 均有证书预览打印弹窗。",
        "funcDiff": "必须将移动端首页宫格入口统一重定向到「我的」Tab SSOT 证书页。",
        "fieldDiff": "SSOT 版字段对齐；旧宫格版数据错误。",
        "mockDiff": "PC API 硬编码 stu-demo-001。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无电子证书画廊",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "电子证书随时出示刚需，需统一移动端双入口分裂"
      },
      "pcScreenshotsToday": [
        {
          "label": "我的证书",
          "src": "zhangmingxuan/pc/14-certificates.jpg"
        }
      ],
      "mobileScreenshotsToday": [
        {
          "label": "我的证书",
          "src": "zhangmingxuan/mobile/15-certificates.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-21",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的成果 - 我的档案（7 大分区全量档案与子分区下钻）",
      "moduleType": "二级页面 / 三级子页",
      "pcScreenshots": [
        {
          "label": "PC 我的档案（7锚点长卷）",
          "src": "zhangmingxuan/pc/22-dossier.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端我的档案总览",
          "src": "zhangmingxuan/mobile/27-mine-dossier.png"
        },
        {
          "label": "移动端轮转历程子分区页",
          "src": "zhangmingxuan/mobile/deep-26-dossier-subsec.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据基本一致",
      "alignDetail": {
        "detailChecklist": "一致：双端均完整呈现 7 大档案分区（基本信息/身份沿革/能力画像/轮转历程/学习记录/训练考核/资质成果）。",
        "subPageStatus": "移动端将 7 大分区拆为可点击下钻的三级子页；PC 为左侧锚点长卷。",
        "subModalStatus": "PC 有轮转手册抽屉与证书 dialog。",
        "funcDiff": "信息架构按端适配合理，内容对齐。",
        "fieldDiff": "7 大分区字段完全对应。",
        "mockDiff": "同源 DossierProvider（移动端概览角标非 ST202401 时硬编码 L3·16/21）。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "2.6 个人资料（住院医师）"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "建议双端",
        "reason": "全周期成长档案双端对齐良好"
      }
    },
    {
      "id": "zmx-cmp-22",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的成果 - 我的画像（胜任力画像 / 学习行为画像 / 证据抽屉）",
      "moduleType": "二级页面 / 抽屉",
      "pcScreenshots": [
        {
          "label": "PC 胜任力画像Tab",
          "src": "zhangmingxuan/pc/23-portrait.png"
        },
        {
          "label": "PC 学习行为画像Tab",
          "src": "zhangmingxuan/pc/deep-33-portrait-behavior.png"
        }
      ],
      "mobileScreenshots": [
        {
          "label": "移动端胜任力画像Tab",
          "src": "zhangmingxuan/mobile/28-mine-portrait.png"
        },
        {
          "label": "移动端学习行为画像Tab",
          "src": "zhangmingxuan/mobile/deep-25-portrait-behavior.png"
        }
      ],
      "alignStatus": "双端都有",
      "defaultKeepMobile": true,
      "alignSummary": "功能一致 + 字段一致 + Mock数据部分不一致（PC新画像已参数化；移动端T2503能力画像仍受ST202401限制）",
      "alignDetail": {
        "detailChecklist": "一致：双端均具备「胜任力画像 / 学习行为画像」双 Tab、证据下钻抽屉与里程碑等级标准弹窗。",
        "subPageStatus": "双端均有双 Tab 切换。",
        "subModalStatus": "PC 有行为下钻抽屉、证据弹窗、分数来源弹窗、等级说明；移动端有 evidenceSub / detail / rulesVisible 抽屉弹窗。",
        "funcDiff": "功能结构一致。",
        "fieldDiff": "六大核心胜任力与行为指标一致。",
        "mockDiff": "PC pages/我的画像新/page.js:20-24已动态传递studentId/accountId/base；移动端portrait-mobile.js:875-876已映射zhang_student→T2503，但L1001仍限定dp.id===\"ST202401\"才读能力数据；按指示#H1暂不动。",
        "pcUrl": "../张明轩.html",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无胜任力与行为画像",
        "ccmtvRef": "6 学习统计"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "我方核心差异化亮点，需修复移动端 T2503 回退王建军 Bug"
      },
      "pcScreenshotsToday": [
        {
          "label": "我的画像（新）",
          "src": "zhangmingxuan/pc/16-portrait.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-23",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "我的成果 - 新学员画像 AT1 / AT2 / AT3（三版专题汇报画像）",
      "moduleType": "一级页面（3 个专题页）",
      "pcScreenshots": [
        {
          "label": "PC 新学员画像 AT 版本",
          "src": "zhangmingxuan/pc/24-portrait-at1.png"
        },
        {
          "label": "PC 新学员画像 AT2",
          "src": "zhangmingxuan/pc/25-portrait-at2.png"
        },
        {
          "label": "PC 新学员画像 AT3",
          "src": "zhangmingxuan/pc/26-portrait-at3.png"
        }
      ],
      "mobileScreenshots": [],
      "alignStatus": "仅PC有",
      "defaultKeepMobile": false,
      "alignSummary": "仅PC有（横竖版/主题切换与导出专题页，且均硬编码王同学/李子丰）",
      "alignDetail": {
        "detailChecklist": "仅 PC 有 3 个汇报型画像专题页及下钻弹窗与 PDF/PNG/Excel 导出。",
        "subPageStatus": "仅 PC 存在。",
        "subModalStatus": "PC 各版均有下钻明细弹窗。",
        "funcDiff": "移动端无，且定位偏大屏汇报。",
        "fieldDiff": "仅 PC 存在。",
        "mockDiff": "AT1/AT2 硬编码 T2548 王同学，AT3 硬编码 T2416 李子丰。",
        "pcUrl": "../张明轩.html",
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
        "reason": "大屏汇报/导出 PDF 专题页，无需搬到手机端"
      }
    },
    {
      "id": "zmx-cmp-24",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "首页快捷操作 - 扫码签到",
      "moduleType": "二级页面（移动端专属）",
      "pcScreenshots": [],
      "mobileScreenshots": [
        {
          "label": "移动端扫码签到（当前为模拟Toast）",
          "src": "zhangmingxuan/mobile/15-scan-signin.png"
        }
      ],
      "alignStatus": "仅移动端有",
      "defaultKeepMobile": true,
      "alignSummary": "仅移动端有（手机现场核心场景，但当前仅为模拟 Toast 占位）",
      "alignDetail": {
        "detailChecklist": "仅移动端有；当前无摄像头扫码、未写入真实签到状态。",
        "subPageStatus": "独立 Overlay。",
        "subModalStatus": "无。",
        "funcDiff": "移动端专属场景，建议保留并接入真实扫码与签到写库。",
        "fieldDiff": "仅移动端存在。",
        "mockDiff": "硬编码儿科急诊技能工作坊提示。",
        "pcUrl": "",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "双家都有",
        "ccmtvPlatform": "竞品仅移动端有",
        "ccmtvRef": "14.1 考勤签到"
      },
      "recommendation": {
        "needFeature": "必须有",
        "dualEnd": "移动端专属",
        "reason": "手机现场扫码签到核心刚需，需替换模拟Toast接真实写库"
      }
    },
    {
      "id": "zmx-cmp-25",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "首页全部功能 - 空间预约 / 物资借用 / 我的申请",
      "moduleType": "二级页面（移动端多出）",
      "pcScreenshots": [],
      "mobileScreenshots": [
        {
          "label": "移动端空间和物资申请",
          "src": "zhangmingxuan/mobile/26-space-material.png"
        }
      ],
      "alignStatus": "仅移动端有",
      "defaultKeepMobile": false,
      "alignSummary": "仅移动端有（已拆分为空间预约/物资借用2个独立子系统与二级表单页，6态分组卡；PC学员端仍无入口）",
      "alignDetail": {
        "detailChecklist": "移动端已重构为「空间预约」「物资借用」两个独立子系统壳，重表单升二级导航页并统一.mf-group-card六态记录卡；原房间预约硬编码dept:\"PICU\"已修复，但「点击模拟拍照归还」仍在L16416。PC学员端仍未开放。",
        "subPageStatus": "含空间预约/物资借用/我的申请 3 Tab。",
        "subModalStatus": "含空间预约表单弹窗、自助拍照归还模拟弹窗。",
        "funcDiff": "请客户决策住培学员移动端是否保留，默认建议不保留（与 PC 学员端一致）。",
        "fieldDiff": "科室硬编码 PICU。",
        "mockDiff": "仅移动端本地数组。",
        "pcUrl": "",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "不建议",
        "dualEnd": "不建议",
        "reason": "PC学员端已移除，空间/物资借用非住培学员常规权限"
      },
      "mobileScreenshotsToday": [
        {
          "label": "空间预约子系统",
          "src": "zhangmingxuan/mobile/17-space.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-26",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "首页顶栏 - 全局搜索",
      "moduleType": "二级页面（移动端专属）",
      "pcScreenshots": [],
      "mobileScreenshots": [
        {
          "label": "移动端全局搜索",
          "src": "zhangmingxuan/mobile/11-search.png"
        }
      ],
      "alignStatus": "仅移动端有",
      "defaultKeepMobile": true,
      "alignSummary": "仅移动端有（已重构为飞书顶栏+分类范围+历史+SSOT全覆盖；旧评估项仍残留王同学文案）",
      "alignDetail": {
        "detailChecklist": "已重构为gs-header飞书顶栏、gsScope分类筛选、gsHistory本地历史与gsGroupedResults分组结果，覆盖应用/Courses.all()/mobileAllResources/场地/物资。注：tdesign-app.js:2087仍残留Mini-CEX评估人「王同学(本人)」。",
        "subPageStatus": "独立搜索 Overlay。",
        "subModalStatus": "无。",
        "funcDiff": "适合移动端快速直达功能，建议保留并清理旧评估静态项。",
        "fieldDiff": "仅移动端存在。",
        "mockDiff": "聚合 config.apps / sharedCourses / config.assessments。",
        "pcUrl": "",
        "mobileUrl": "../移动端/学员-儿科示例.html"
      },
      "competitor": {
        "relation": "我方独有",
        "ccmtvPlatform": "竞品无全局聚合搜索",
        "ccmtvRef": "—"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "移动端专属",
        "reason": "手机端快速直达功能好用，需清理旧评估硬编码"
      },
      "mobileScreenshotsToday": [
        {
          "label": "全局搜索",
          "src": "zhangmingxuan/mobile/19-search.jpg"
        }
      ]
    },
    {
      "id": "zmx-cmp-ccmtv-01",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "考勤管理 - 我的考勤（日常打卡与考勤记录）",
      "moduleType": "一级/二级页面（竞品独有）",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": true,
      "alignSummary": "我方双端均无；CCMTV 学员端具备完整考勤打卡与个人考勤统计",
      "alignDetail": {
        "detailChecklist": "我方目前仅有课程/教学活动单次签到，无日常轮转上下班考勤打卡与月度考勤记录。",
        "subPageStatus": "我方双端均无。",
        "subModalStatus": "我方双端均无。",
        "funcDiff": "CCMTV 支持定位/二维码日常考勤签到及个人考勤汇总。",
        "fieldDiff": "考勤日期、班次、打卡时间、迟到/缺勤状态。",
        "mockDiff": "无。",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "14.1 考勤签到 / 14.3 我的考勤（学员端）"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "若医院需要住培日常考勤联动绩效/出科，建议补齐且移动端为主力"
      }
    },
    {
      "id": "zmx-cmp-ccmtv-02",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "考勤管理 - 我的请假（在线请假申请与审批进度）",
      "moduleType": "二级页面（竞品独有）",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": true,
      "alignSummary": "我方双端均无；CCMTV 支持学员提交请假并由科室/基地审批",
      "alignDetail": {
        "detailChecklist": "我方双端均无请假申请模块。",
        "subPageStatus": "我方双端均无。",
        "subModalStatus": "我方双端均无。",
        "funcDiff": "CCMTV 支持事假/病假/年假申请、附件证明上传及多级审批流。",
        "fieldDiff": "请假类型、起止时间、天数、审批人、审批状态。",
        "mockDiff": "无。",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "14.5 我的请假（学员端）"
      },
      "recommendation": {
        "needFeature": "建议有",
        "dualEnd": "建议双端",
        "reason": "住培轮转缺勤天数直接影响出科/结业资格，手机请假为高频刚需"
      }
    },
    {
      "id": "zmx-cmp-ccmtv-03",
      "role": "住培学员 · 儿科（张明轩）",
      "group": "full",
      "modulePath": "过程考核 - 入院教育 / 结业申请（学员端）",
      "moduleType": "二级页面（竞品独有）",
      "pcScreenshots": [],
      "mobileScreenshots": [],
      "alignStatus": "双端均无（竞品独有）",
      "defaultKeepMobile": false,
      "alignSummary": "我方学员端无独立入院教育与结业申请入口（仅管理端有结业办理）",
      "alignDetail": {
        "detailChecklist": "CCMTV 学员端提供独立「入院教育」任务页与「结业申请」提交页。",
        "subPageStatus": "我方学员端双端均无。",
        "subModalStatus": "无。",
        "funcDiff": "我方结业办理目前仅在管理端；入院教育可由年度课程计划承载。",
        "fieldDiff": "入院教育完成度、结业资格自检项、申请状态。",
        "mockDiff": "无。",
        "pcUrl": "",
        "mobileUrl": ""
      },
      "competitor": {
        "relation": "竞品独有",
        "ccmtvPlatform": "竞品双端都有",
        "ccmtvRef": "10.2 入院教育 / 10.17 结业申请（学员端）"
      },
      "recommendation": {
        "needFeature": "可选",
        "dualEnd": "PC全量+移动端轻量",
        "reason": "结业申请属低频重要节点，PC 端补齐+移动端可查进度即可"
      }
    }
  ]
};
