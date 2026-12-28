// PC vs 移动端功能对比清单共享引擎（支持树形分级编号 1 / 1.1 / 1.1.1、默认折叠、父子 Checkbox 半选联动）
// 支持两种模式：
// - window.COMPARE_MODE = 'client'   -> 对外客户洁净版（移除竞品列、移除竞品独有行、清洗建议理由中的竞品字眼）
// - window.COMPARE_MODE = 'internal' -> 对内研判全量版（保留 CCMTV 竞品对比列与竞品独有项）
// 支持二级角色专属页：?role=<roleKey>（锁定单角色视图、按角色独立持久化勾选、导出文件名自动带角色名）
(function () {
  'use strict';

  const MODE = window.COMPARE_MODE === 'internal' ? 'internal' : 'client';
  const IS_INTERNAL = MODE === 'internal';

  let urlRoleKey = '';
  try { urlRoleKey = (new URLSearchParams(window.location.search).get('role') || '').trim(); } catch (e) {}

  const manifest = window.AUDIT_MANIFEST || { roles: [] };
  const store = window.AUDIT_ROLE_DATA || {};
  const lockedRoleData = urlRoleKey && store[urlRoleKey] ? store[urlRoleKey] : null;
  const IS_SINGLE_ROLE = !!lockedRoleData;

  const STORAGE_KEY = `fdek_audit_mobile_keep_v2_${MODE}_${urlRoleKey || 'all'}`;
  const DIRTY_KEY = `fdek_audit_mobile_keep_dirty_v2_${MODE}_${urlRoleKey || 'all'}`;

  function sanitizeClientReason(text) {
    if (!text) return '';
    return String(text)
      .replace(/[（(][^）)]*(?:竞品|CCMTV)[^）)]*[）)]/gi, '')
      .replace(/，[^，。；;]*(?:竞品|CCMTV)[^，。；;]*/gi, '')
      .replace(/(?:竞品|CCMTV)[^，。；;]*[，。；;]?/gi, '')
      .replace(/\s+/g, ' ')
      .replace(/^[，。；;]+|[，；;]+$/g, '')
      .trim() || '结合医院业务与使用场景建议';
  }

  const targetRoleKeys = IS_SINGLE_ROLE ? [urlRoleKey] : (manifest.roles || []);
  const allRows = [];
  targetRoleKeys.forEach((rk) => {
    const rd = store[rk];
    if (!rd || !Array.isArray(rd.comparisons)) return;
    rd.comparisons.forEach((item) => {
      if (!IS_INTERNAL && (
        item.alignStatus === '双端均无（竞品独有）' ||
        (item.competitor && item.competitor.relation === '竞品独有')
      )) {
        return;
      }
      const code = item.code ? String(item.code) : '';
      const depth = code ? code.split('.').length : 1;
      const parentCode = code && code.includes('.') ? code.slice(0, code.lastIndexOf('.')) : '';
      allRows.push(Object.assign({
        roleKey: rk,
        role: item.role || rd.roleName,
        group: item.group || rd.group || 'full',
        pcEntry: rd.pcEntry,
        mobileEntry: rd.mobileEntry,
        code,
        depth,
        parentCode
      }, item));
    });
  });

  // Build parent -> children index (keyed by roleKey + '::' + code)
  const hasTreeData = allRows.some((r) => !!r.code);
  const childrenMap = {};
  const rowByTreeKey = {};
  allRows.forEach((r) => {
    if (!r.code) return;
    const tk = `${r.roleKey}::${r.code}`;
    rowByTreeKey[tk] = r;
    if (r.parentCode) {
      const pk = `${r.roleKey}::${r.parentCode}`;
      if (!childrenMap[pk]) childrenMap[pk] = [];
      childrenMap[pk].push(r);
    }
  });

  function getDescendants(row) {
    if (!row.code) return [];
    const out = [];
    const stack = (childrenMap[`${row.roleKey}::${row.code}`] || []).slice();
    while (stack.length) {
      const cur = stack.shift();
      out.push(cur);
      const kids = childrenMap[`${cur.roleKey}::${cur.code}`];
      if (kids && kids.length) stack.push(...kids);
    }
    return out;
  }

  function getLeafDescendants(row) {
    const desc = getDescendants(row);
    return desc.filter((d) => !(childrenMap[`${d.roleKey}::${d.code}`] || []).length);
  }

  function hasChildren(row) {
    return !!(row.code && childrenMap[`${row.roleKey}::${row.code}`] && childrenMap[`${row.roleKey}::${row.code}`].length);
  }

  // Expanded state: default ALL collapsed (only depth === 1 visible)
  const expandedSet = new Set();

  function normalizeShots(list, single, defaultLabel) {
    if (Array.isArray(list) && list.length) {
      return list.map((x, idx) => (typeof x === 'string'
        ? { label: `${defaultLabel} ${idx + 1}`, src: x }
        : { label: x.label || `${defaultLabel} ${idx + 1}`, src: x.src || '' })).filter((x) => x.src);
    }
    return single ? [{ label: defaultLabel, src: single }] : [];
  }

  let savedDecisions = {};
  try { savedDecisions = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (e) {}
  let isDirty = localStorage.getItem(DIRTY_KEY) === '1';

  function getOwnKeepValue(row) {
    if (Object.prototype.hasOwnProperty.call(savedDecisions, row.id)) {
      return !!savedDecisions[row.id];
    }
    return !!row.defaultKeepMobile;
  }

  // For parent nodes with children, compute aggregate state (all / partial / none)
  function getKeepState(row) {
    if (!hasChildren(row)) {
      const checked = getOwnKeepValue(row);
      return { checked, indeterminate: false, keepCount: checked ? 1 : 0, totalCount: 1 };
    }
    const leaves = getLeafDescendants(row);
    if (!leaves.length) {
      const checked = getOwnKeepValue(row);
      return { checked, indeterminate: false, keepCount: checked ? 1 : 0, totalCount: 1 };
    }
    const keepCount = leaves.filter((l) => getOwnKeepValue(l)).length;
    return {
      checked: keepCount === leaves.length,
      indeterminate: keepCount > 0 && keepCount < leaves.length,
      keepCount,
      totalCount: leaves.length
    };
  }

  function isModified(row) {
    if (hasChildren(row)) {
      return getLeafDescendants(row).some((l) => isModified(l));
    }
    return Object.prototype.hasOwnProperty.call(savedDecisions, row.id) &&
      !!savedDecisions[row.id] !== !!row.defaultKeepMobile;
  }

  function saveDecisions(markDirty) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedDecisions));
    if (markDirty) {
      isDirty = true;
      localStorage.setItem(DIRTY_KEY, '1');
    }
    updateDirtyBanner();
  }

  function clearDirty() {
    isDirty = false;
    localStorage.setItem(DIRTY_KEY, '0');
    updateDirtyBanner();
  }

  const dirtyBanner = document.getElementById('dirtyBanner');
  const dirtyMsg = document.getElementById('dirtyMsg');
  function updateDirtyBanner() {
    const leafRows = allRows.filter((r) => !hasChildren(r));
    const modCount = leafRows.filter(isModified).length;
    if (isDirty) {
      dirtyBanner.classList.add('visible');
      dirtyMsg.textContent = `提醒：您已修改移动端功能保留勾选（当前相对默认值变更 ${modCount} 项），请导出清单发给设计师进行调整！`;
    } else {
      dirtyBanner.classList.remove('visible');
    }
  }

  const pageTitleEl = document.getElementById('pageTitle');
  if (IS_SINGLE_ROLE) {
    const titleText = IS_INTERNAL
      ? `【${lockedRoleData.roleName}】PC端与移动端功能对比 + 竞品研判清单（内部版）`
      : `【${lockedRoleData.roleName}】PC端与移动端功能确认清单`;
    document.title = titleText;
    if (pageTitleEl) pageTitleEl.textContent = titleText;
    const orgWrap = document.getElementById('orgSelector');
    if (orgWrap) orgWrap.style.display = 'none';
    const grpLabel = document.getElementById('wrapGroupFilter');
    const roleLabel = document.getElementById('wrapRoleFilter');
    if (grpLabel) grpLabel.style.display = 'none';
    if (roleLabel) roleLabel.style.display = 'none';
  }

  // Inject tree expand/collapse toolbar if tree data exists
  const treeBar = document.getElementById('treeControls');
  if (treeBar) {
    if (hasTreeData) {
      treeBar.innerHTML = `
        <strong>层级展开控制：</strong>
        <button type="button" id="btnExpandAll">全部展开</button>
        <button type="button" id="btnExpandL2">展开到二级（页面/Tab）</button>
        <button type="button" id="btnCollapseAll">全部折叠（仅看一级大模块）</button>
      `;
      document.getElementById('btnExpandAll').addEventListener('click', () => {
        allRows.forEach((r) => { if (hasChildren(r)) expandedSet.add(`${r.roleKey}::${r.code}`); });
        render();
      });
      document.getElementById('btnExpandL2').addEventListener('click', () => {
        expandedSet.clear();
        allRows.forEach((r) => { if (r.depth === 1 && hasChildren(r)) expandedSet.add(`${r.roleKey}::${r.code}`); });
        render();
      });
      document.getElementById('btnCollapseAll').addEventListener('click', () => {
        expandedSet.clear();
        render();
      });
    } else {
      treeBar.style.display = 'none';
    }
  }

  const elGroup = document.getElementById('fGroup');
  const elRole = document.getElementById('fRole');
  const elType = document.getElementById('fType');
  const elAlign = document.getElementById('fAlign');
  const elComp = document.getElementById('fComp');
  const elRec = document.getElementById('fRec');
  const elKeep = document.getElementById('fKeep');
  const elKw = document.getElementById('fKeyword');
  const elImgSource = document.getElementById('fImgSource');
  const tbody = document.getElementById('tbody');
  const summaryText = document.getElementById('summaryText');

  function fillSelect(sel, values) {
    if (!sel) return;
    Array.from(new Set(values.filter(Boolean))).forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      sel.appendChild(opt);
    });
  }
  fillSelect(elRole, allRows.map((r) => r.role));
  fillSelect(elType, allRows.map((r) => r.moduleType));
  if (elImgSource && location.protocol === 'https:') elImgSource.value = 'remote';

  function imgUrl(rel) {
    if (!rel) return '';
    if (/^https?:\/\//.test(rel)) return rel;
    const base = elImgSource && elImgSource.value === 'remote'
      ? (manifest.defaultRemoteScreenshotBase || '')
      : (manifest.defaultLocalScreenshotBase || '../../留痕仓库/audit-screenshots/');
    return base + rel;
  }

  function imgUrlToday(rel) {
    if (!rel) return '';
    if (/^https?:\/\//.test(rel)) return rel;
    const base = elImgSource && elImgSource.value === 'remote'
      ? (manifest.defaultRemoteScreenshotBaseToday || 'https://pakeypay.github.io/ui_revise_note/audit-screenshots-20261228/')
      : (manifest.defaultLocalScreenshotBaseToday || '../../留痕仓库/audit-screenshots-20261228/');
    return base + rel;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function rowMatchesFilter(r) {
    const grp = elGroup ? elGroup.value : '';
    const role = elRole ? elRole.value : '';
    const typ = elType ? elType.value : '';
    const align = elAlign ? elAlign.value : '';
    const comp = elComp ? elComp.value : '';
    const rec = elRec ? elRec.value : '';
    const keep = elKeep ? elKeep.value : '';
    const kw = (elKw && elKw.value ? elKw.value : '').trim().toLowerCase();
    if (grp && r.group !== grp) return false;
    if (role && r.role !== role) return false;
    if (typ && r.moduleType !== typ) return false;
    if (align && r.alignStatus !== align) return false;
    const c = r.competitor || {};
    const rc = r.recommendation || {};
    if (IS_INTERNAL && comp && c.relation !== comp) return false;
    if (rec && !(rc.dualEnd || '').includes(rec) && !(rc.needFeature || '').includes(rec)) return false;
    const ks = getKeepState(r);
    if (keep === 'keep' && !(ks.checked || ks.indeterminate)) return false;
    if (keep === 'drop' && (ks.checked || ks.indeterminate)) return false;
    if (keep === 'modified' && !isModified(r)) return false;
    if (kw) {
      const d = r.alignDetail || {};
      const reason = IS_INTERNAL ? rc.reason : sanitizeClientReason(rc.reason);
      const parts = [
        r.code, r.role, r.modulePath, r.moduleType, r.alignStatus, r.alignSummary,
        d.detailChecklist, d.subPageStatus, d.subModalStatus, d.funcDiff, d.fieldDiff, d.mockDiff,
        rc.needFeature, rc.dualEnd, reason
      ];
      if (IS_INTERNAL) parts.push(c.relation, c.ccmtvPlatform, c.ccmtvRef);
      if (!parts.join(' ').toLowerCase().includes(kw)) return false;
    }
    return true;
  }

  function hasActiveFilter() {
    return !!(
      (elType && elType.value) ||
      (elAlign && elAlign.value) ||
      (IS_INTERNAL && elComp && elComp.value) ||
      (elRec && elRec.value) ||
      (elKeep && elKeep.value) ||
      (elKw && elKw.value.trim())
    );
  }

  function isVisibleByTree(r) {
    if (!r.code || r.depth === 1) return true;
    // Check every ancestor is expanded
    let curParent = r.parentCode;
    while (curParent) {
      if (!expandedSet.has(`${r.roleKey}::${curParent}`)) return false;
      const p = rowByTreeKey[`${r.roleKey}::${curParent}`];
      curParent = p ? p.parentCode : '';
    }
    return true;
  }

  function getDisplayRows() {
    const filtering = hasActiveFilter();
    if (!filtering) {
      return allRows.filter((r) => rowMatchesFilter(r) && isVisibleByTree(r));
    }
    // When filtering, include any matching row PLUS all its ancestors so tree hierarchy stays intact
    const matchedKeys = new Set();
    allRows.forEach((r) => {
      if (!rowMatchesFilter(r)) return;
      matchedKeys.add(r.id);
      if (r.code) {
        let p = r.parentCode;
        while (p) {
          const pr = rowByTreeKey[`${r.roleKey}::${p}`];
          if (pr) matchedKeys.add(pr.id);
          p = pr ? pr.parentCode : '';
        }
      }
    });
    return allRows.filter((r) => matchedKeys.has(r.id));
  }

  function render() {
    if (!IS_SINGLE_ROLE && window.renderOrgSelector) {
      window.renderOrgSelector(document.getElementById('orgSelector'), {
        rows: allRows,
        activeRole: elRole ? elRole.value : '',
        onSelect: (roleName) => {
          if (elRole) elRole.value = roleName;
          render();
        }
      });
    }
    const rows = getDisplayRows();
    const leafCount = allRows.filter((r) => !hasChildren(r)).length;
    const modCount = allRows.filter((r) => !hasChildren(r) && isModified(r)).length;
    const roleDesc = IS_SINGLE_ROLE ? `当前角色：${lockedRoleData.roleName}` : `已加载 ${targetRoleKeys.length} 个角色`;
    summaryText.textContent = `${roleDesc}，共 ${allRows.length} 个节点（其中原子功能项 ${leafCount} 条）；当前显示 ${rows.length} 行（已修改保留状态 ${modCount} 项）。`;
    const listBadge = document.getElementById('listCountBadge');
    if (listBadge) listBadge.textContent = `${rows.length} 行`;
    updateDirtyBanner();

    if (!rows.length) {
      tbody.innerHTML = '<tr><td class="empty-cell">无匹配记录，请尝试调整筛选条件</td></tr>';
      return;
    }

    function alignPillClass(status) {
      const s = String(status || '');
      if (s === '双端都有') return 'pill pill-ok';
      if (/假Toast|复用壳|部分有/.test(s)) return 'pill pill-warn';
      if (/双端均无/.test(s)) return 'pill pill-danger';
      if (s === '仅PC有' || s === '仅移动端有') return 'pill pill-info';
      return 'pill';
    }

    function shortAlignLabel(status) {
      const s = String(status || '');
      if (s === '双端都有') return '双端都有';
      if (/假Toast/.test(s)) return '假 Toast';
      if (/复用壳/.test(s)) return '复用壳/待建';
      if (/部分有/.test(s)) return '部分有';
      if (/双端均无/.test(s)) return '双端均无';
      return s;
    }

    const filtering = hasActiveFilter();
    tbody.innerHTML = rows.map((r, idx) => {
      const pcShots = normalizeShots(r.pcScreenshots, r.pcScreenshot, 'PC主图');
      const mShots = normalizeShots(r.mobileScreenshots, r.mobileScreenshot, '移动端主图');
      const pcTodayShots = normalizeShots(r.pcScreenshotsToday, r.pcScreenshotToday, '今日PC');
      const mTodayShots = normalizeShots(r.mobileScreenshotsToday, r.mobileScreenshotToday, '今日移动');
      const pcThumb = pcShots.length
        ? `<img class="mini-thumb" src="${esc(imgUrl(pcShots[0].src))}" alt="PC旧" title="旧版PC (12-20) · 共 ${pcShots.length} 张" data-caption="旧版PC (12-20) · ${esc(pcShots[0].label)} · ${esc(r.modulePath)}">`
        : `<span class="mini-thumb-empty" title="无旧版 PC 截图">PC</span>`;
      const mThumb = mShots.length
        ? `<img class="mini-thumb" src="${esc(imgUrl(mShots[0].src))}" alt="H5旧" title="旧版移动端 (12-20) · 共 ${mShots.length} 张" data-caption="旧版移动端 (12-20) · ${esc(mShots[0].label)} · ${esc(r.modulePath)}">`
        : `<span class="mini-thumb-empty" title="无旧版移动端截图">H5</span>`;
      const pcTodayThumb = pcTodayShots.length
        ? `<img class="mini-thumb is-today" src="${esc(imgUrlToday(pcTodayShots[0].src))}" alt="今日PC" title="今日PC (12-28) · 点击放大" data-caption="今日PC (12-28) · ${esc(pcTodayShots[0].label)} · ${esc(r.modulePath)}">`
        : `<span class="mini-thumb-empty" title="无今日 PC 截图">—</span>`;
      const mTodayThumb = mTodayShots.length
        ? `<img class="mini-thumb is-today" src="${esc(imgUrlToday(mTodayShots[0].src))}" alt="今日H5" title="今日移动端 (12-28) · 点击放大" data-caption="今日移动端 (12-28) · ${esc(mTodayShots[0].label)} · ${esc(r.modulePath)}">`
        : `<span class="mini-thumb-empty" title="无今日移动端截图">—</span>`;

      const ks = getKeepState(r);
      const modTag = isModified(r) ? '<em class="mod-tag">改</em>' : '';
      const keepLabel = hasChildren(r)
        ? `${ks.keepCount}/${ks.totalCount}`
        : (ks.checked ? '保留' : '不保留');

      const c = r.competitor || {};
      const rc = r.recommendation || {};

      const tk = `${r.roleKey}::${r.code}`;
      const isParent = hasChildren(r);
      const isExpanded = filtering || expandedSet.has(tk);
      const indentPx = r.code ? (r.depth - 1) * 20 : 0;
      const toggleBtn = isParent
        ? `<button type="button" class="tree-toggle" data-tk="${esc(tk)}" aria-expanded="${isExpanded}" aria-label="${isExpanded ? '折叠' : '展开'}">${isExpanded ? '▾' : '▸'}</button>`
        : (r.code ? '<span class="tree-spacer"></span>' : '');
      const childCountBadge = isParent ? `<span class="child-count-tag">${getLeafDescendants(r).length} 项</span>` : '';
      const rowCls = r.depth === 1 && isParent ? 'row-depth-1' : (r.depth === 2 && isParent ? 'row-depth-2' : '');
      const guideCls = r.depth > 1 ? ' issue-tree-guide' : '';

      const compSlot = IS_INTERNAL
        ? `<div class="issue-comp-slot">${c.relation
            ? `<span class="${c.relation === '竞品独有' ? 'pill pill-danger' : (c.relation === '我方独有' ? 'pill pill-info' : 'pill')}" title="${esc((c.ccmtvPlatform || '') + (c.ccmtvRef ? ' · ' + c.ccmtvRef : ''))}">${esc(c.relation)}</span>`
            : '<small style="color:var(--ink-tertiary);">—</small>'}</div>`
        : '';

      const recSlot = `<div class="issue-rec-slot" title="${esc((rc.needFeature || '') + ' · ' + (rc.dualEnd || ''))}">
        <span class="issue-rec-primary">${esc(rc.needFeature || '—')}</span>
        <span class="issue-rec-sub">${esc(rc.dualEnd || '—')}</span>
      </div>`;

      return `<tr class="${rowCls}" data-id="${esc(r.id)}">
        <td>
          <div class="issue-row">
            <div class="issue-main${guideCls}" style="padding-left:${indentPx}px;">
              ${toggleBtn}
              <div class="issue-content">
                <div class="issue-title-line">
                  <span class="cell-code">${esc(r.code || (idx + 1))}</span>
                  <span class="issue-title" title="${esc(r.modulePath)}">${esc(r.modulePath)}</span>
                  ${childCountBadge}
                  <span class="issue-type-tag">${esc(r.moduleType)}</span>
                </div>
                <div class="issue-subline">
                  <span class="issue-sub-role">${esc(r.role)}</span>
                  ${r.alignSummary ? `<span class="issue-sub-sep">·</span><span class="issue-sub-desc" title="${esc(r.alignSummary)}">${esc(r.alignSummary)}</span>` : ''}
                </div>
              </div>
            </div>
            <div class="issue-meta">
              <div class="issue-shots">${pcThumb}${mThumb}</div>
              <div class="issue-shot-single">${pcTodayThumb}</div>
              <div class="issue-shot-single">${mTodayThumb}</div>
              <div class="issue-status-slot"><span class="${alignPillClass(r.alignStatus)}" title="${esc(r.alignStatus)}">${esc(shortAlignLabel(r.alignStatus))}</span></div>
              ${compSlot}
              ${recSlot}
              <div class="issue-keep-slot">
                <label class="keep-label" title="${ks.indeterminate ? '部分保留' : (ks.checked ? '保留' : '不保留')}">
                  <input type="checkbox" class="keep-cb" data-id="${esc(r.id)}" data-indeterminate="${ks.indeterminate ? '1' : '0'}" ${ks.checked ? 'checked' : ''}>
                  <span>${keepLabel}${modTag}</span>
                </label>
              </div>
              <span class="issue-chevron" aria-hidden="true" title="查看完整详情与多图对比">›</span>
            </div>
          </div>
        </td>
      </tr>`;
    }).join('');

    // Apply DOM indeterminate property for parent checkboxes
    tbody.querySelectorAll('input.keep-cb[data-indeterminate="1"]').forEach((cb) => {
      cb.indeterminate = true;
    });
  }

  tbody.addEventListener('change', (e) => {
    if (e.target && e.target.classList.contains('keep-cb')) {
      const id = e.target.getAttribute('data-id');
      const row = allRows.find((r) => r.id === id);
      if (!row) return;
      const val = !!e.target.checked;
      savedDecisions[row.id] = val;
      if (hasChildren(row)) {
        getDescendants(row).forEach((child) => {
          savedDecisions[child.id] = val;
        });
      }
      saveDecisions(true);
      render();
    }
  });

  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerBody = document.getElementById('drawerBody');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbCap.textContent = caption || '';
    lb.classList.add('open');
  }

  function renderShotList(shots, side, useToday) {
    if (!shots.length) return `<p style="color:var(--ink-tertiary);font-size:13px;">（无 ${side} 截图）</p>`;
    const resolver = useToday ? imgUrlToday : imgUrl;
    return shots.map((s, i) => `
      <div class="shot-card">
        <div class="shot-card-title">${i + 1}. ${esc(s.label)}</div>
        <img class="drawer-img" src="${esc(resolver(s.src))}" alt="${esc(s.label)}" data-caption="${esc(side + ' · ' + s.label)}">
      </div>
    `).join('');
  }

  function openDrawer(row) {
    const d = row.alignDetail || {};
    const c = row.competitor || {};
    const rc = row.recommendation || {};
    const ks = getKeepState(row);
    const reasonText = IS_INTERNAL ? (rc.reason || '—') : (sanitizeClientReason(rc.reason) || '—');
    const pcShots = normalizeShots(row.pcScreenshots, row.pcScreenshot, 'PC主图');
    const mShots = normalizeShots(row.mobileScreenshots, row.mobileScreenshot, '移动端主图');
    const pcTodayShots = normalizeShots(row.pcScreenshotsToday, row.pcScreenshotToday, '今日PC');
    const mTodayShots = normalizeShots(row.mobileScreenshotsToday, row.mobileScreenshotToday, '今日移动');
    const todaySection = (pcTodayShots.length || mTodayShots.length) ? `
      <div class="drawer-section-title"><span>今日实机对比截图</span><span class="pill-today">2026-12-28 @ ab576bd5</span></div>
      <div class="compare-shots">
        <div>
          <h3>今日 PC 端（共 ${pcTodayShots.length} 张）</h3>
          ${renderShotList(pcTodayShots, '今日PC', true)}
        </div>
        <div>
          <h3>今日移动端（共 ${mTodayShots.length} 张）</h3>
          ${renderShotList(mTodayShots, '今日移动端', true)}
        </div>
      </div>` : '';
    drawerTitle.textContent = `${row.code ? '[' + row.code + '] ' : ''}${row.role} · ${row.modulePath}`;
    drawerBody.innerHTML = `
      <div class="drawer-meta-bar">
        <span class="pill">${esc(row.moduleType)}</span>
        <span class="pill pill-info">${esc(row.alignStatus)}</span>
        <span class="pill ${ks.checked ? 'pill-ok' : (ks.indeterminate ? 'pill-warn' : '')}">移动端保留：${ks.indeterminate ? `部分保留 (${ks.keepCount}/${ks.totalCount})` : (ks.checked ? '是' : '否')}</span>
      </div>
      ${row.alignSummary ? `<p class="drawer-summary">${esc(row.alignSummary)}</p>` : ''}
      <ul class="drawer-list">
        <li><strong>详细功能清单：</strong>${esc(d.detailChecklist || '见功能对比')}</li>
        <li><strong>子页面（有/无与差异）：</strong>${esc(d.subPageStatus || '无')}</li>
        <li><strong>子弹窗/抽屉（有/无与差异）：</strong>${esc(d.subModalStatus || '无')}</li>
        <li><strong>功能差异明细：</strong>${esc(d.funcDiff || '无')}</li>
        <li><strong>字段对比：</strong>${esc(d.fieldDiff || '无')}</li>
        <li><strong>Mock / SSOT 数据对比：</strong>${esc(d.mockDiff || '无')}</li>
        ${IS_INTERNAL ? `<li><strong>竞品对比（CCMTV V1.1）：</strong>${esc(c.relation || '—')} ｜ 竞品端：${esc(c.ccmtvPlatform || '—')} ｜ 出处：${esc(c.ccmtvRef || '—')}</li>` : ''}
        <li><strong>建议是否双端：</strong>功能：${esc(rc.needFeature || '—')} ｜ 双端：${esc(rc.dualEnd || '—')} ｜ 说明：${esc(reasonText)}</li>
      </ul>
      ${(d.pcUrl || d.mobileUrl) ? `<div class="drawer-links">
        ${d.pcUrl ? `<a href="${esc(d.pcUrl)}" target="_blank" rel="noopener">打开 PC 页面 ↗</a>` : ''}
        ${d.mobileUrl ? `<a href="${esc(d.mobileUrl)}" target="_blank" rel="noopener">打开移动端页面 ↗</a>` : ''}
      </div>` : ''}
      ${todaySection}
      <div class="drawer-section-title" style="margin-top:24px;"><span>历史基线截图（2026-12-20 / 21）</span></div>
      <div class="compare-shots">
        <div>
          <h3>旧版 PC 端截图（共 ${pcShots.length} 张）</h3>
          ${renderShotList(pcShots, '旧版PC', false)}
        </div>
        <div>
          <h3>旧版移动端截图（共 ${mShots.length} 张）</h3>
          ${renderShotList(mShots, '旧版移动端', false)}
        </div>
      </div>
    `;
    drawerBackdrop.classList.add('open');
  }

  tbody.addEventListener('click', (e) => {
    if (e.target && e.target.closest('.tree-toggle')) {
      e.stopPropagation();
      const tk = e.target.closest('.tree-toggle').getAttribute('data-tk');
      if (expandedSet.has(tk)) expandedSet.delete(tk);
      else expandedSet.add(tk);
      render();
    } else if (e.target && (e.target.classList.contains('mini-thumb') || e.target.classList.contains('thumb'))) {
      e.stopPropagation();
      openLightbox(e.target.src, e.target.getAttribute('data-caption'));
    } else if (e.target && e.target.closest('label.keep-label, input.keep-cb, a')) {
      // let checkbox toggle or link work without opening drawer
      return;
    } else {
      const tr = e.target.closest('tr[data-id]');
      if (tr) {
        const id = tr.getAttribute('data-id');
        const row = allRows.find((r) => r.id === id);
        if (row) openDrawer(row);
      }
    }
  });

  drawerBody.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('drawer-img')) {
      openLightbox(e.target.src, e.target.getAttribute('data-caption'));
    }
  });

  document.getElementById('drawerClose').addEventListener('click', () => drawerBackdrop.classList.remove('open'));
  drawerBackdrop.addEventListener('click', (e) => { if (e.target === drawerBackdrop) drawerBackdrop.classList.remove('open'); });
  document.getElementById('lightboxClose').addEventListener('click', () => lb.classList.remove('open'));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lb.classList.contains('open')) lb.classList.remove('open');
      else drawerBackdrop.classList.remove('open');
    }
  });

  const filePrefix = IS_SINGLE_ROLE
    ? `${lockedRoleData.roleName}_${IS_INTERNAL ? '内部研判' : '移动端保留决策'}清单`
    : `${IS_INTERNAL ? '全部角色_内部含竞品研判' : '全部角色_移动端保留决策'}清单`;

  function exportCsv() {
    const header = [
      '分级编号', '分组', '角色', '功能模块分级路径', '模块类型', '对齐状态', '是否在移动端保留', '相对默认是否修改',
      '对齐结论', '详细功能清单', '子页面', '子弹窗/抽屉', '功能差异', '字段差异', 'Mock数据差异'
    ];
    if (IS_INTERNAL) header.push('CCMTV对比关系', 'CCMTV端分布', 'CCMTV手册章节');
    header.push('建议是否需要该功能', '建议是否双端有', '建议说明', '旧版PC截图数', '旧版移动端截图数', '今日PC截图数', '今日移动端截图数');

    const lines = [header.map((c) => '"' + c + '"').join(',')];
    allRows.forEach((r, i) => {
      const d = r.alignDetail || {};
      const c = r.competitor || {};
      const rc = r.recommendation || {};
      const ks = getKeepState(r);
      const pcShots = normalizeShots(r.pcScreenshots, r.pcScreenshot, 'PC主图');
      const mShots = normalizeShots(r.mobileScreenshots, r.mobileScreenshot, '移动端主图');
      const pcTodayShots = normalizeShots(r.pcScreenshotsToday, r.pcScreenshotToday, '今日PC');
      const mTodayShots = normalizeShots(r.mobileScreenshotsToday, r.mobileScreenshotToday, '今日移动');
      const keepText = hasChildren(r)
        ? (ks.indeterminate ? `部分保留(${ks.keepCount}/${ks.totalCount})` : (ks.checked ? '全部保留' : '不保留'))
        : (ks.checked ? '保留' : '不保留');
      const cols = [
        r.code || (i + 1),
        r.group === 'full' ? '完全功能角色' : '不完全功能角色',
        r.role,
        r.modulePath,
        r.moduleType,
        r.alignStatus,
        keepText,
        isModified(r) ? '是' : '否',
        r.alignSummary || '',
        d.detailChecklist || '',
        d.subPageStatus || '',
        d.subModalStatus || '',
        d.funcDiff || '',
        d.fieldDiff || '',
        d.mockDiff || ''
      ];
      if (IS_INTERNAL) cols.push(c.relation || '', c.ccmtvPlatform || '', c.ccmtvRef || '');
      cols.push(
        rc.needFeature || '',
        rc.dualEnd || '',
        IS_INTERNAL ? (rc.reason || '') : sanitizeClientReason(rc.reason),
        pcShots.length,
        mShots.length,
        pcTodayShots.length,
        mTodayShots.length
      );
      lines.push(cols.map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(','));
    });
    const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${filePrefix}_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    clearDirty();
  }

  function exportJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      mode: MODE,
      roleKey: urlRoleKey || 'all',
      decisions: allRows.map((r) => {
        const ks = getKeepState(r);
        const row = {
          id: r.id,
          code: r.code || '',
          role: r.role,
          modulePath: r.modulePath,
          alignStatus: r.alignStatus,
          keepMobile: ks.indeterminate ? 'partial' : ks.checked,
          modified: isModified(r)
        };
        if (IS_INTERNAL) row.competitor = r.competitor || null;
        return row;
      }),
      rawMap: savedDecisions
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${filePrefix}_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    clearDirty();
  }

  document.getElementById('btnExportCsv').addEventListener('click', exportCsv);
  document.getElementById('btnBannerExportCsv').addEventListener('click', exportCsv);
  document.getElementById('btnExportJson').addEventListener('click', exportJson);
  document.getElementById('btnBannerExportJson').addEventListener('click', exportJson);

  const fileInput = document.getElementById('fileImportJson');
  document.getElementById('btnImportJson').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (parsed.rawMap && typeof parsed.rawMap === 'object') {
          savedDecisions = parsed.rawMap;
        } else if (Array.isArray(parsed.decisions)) {
          savedDecisions = {};
          parsed.decisions.forEach((d) => { if (d && d.id && typeof d.keepMobile === 'boolean') savedDecisions[d.id] = d.keepMobile; });
        }
        saveDecisions(false);
        render();
        alert('导入成功！');
      } catch (err) {
        alert('JSON 格式错误：' + err.message);
      }
    };
    reader.readAsText(file);
    fileInput.value = '';
  });

  document.getElementById('btnReset').addEventListener('click', () => {
    if (!confirm('确认恢复当前清单所有移动端保留勾选为默认值？')) return;
    savedDecisions = {};
    saveDecisions(true);
    render();
  });

  window.addEventListener('beforeunload', (e) => {
    if (isDirty) {
      e.preventDefault();
      e.returnValue = '您修改了移动端保留配置但尚未导出清单，确定离开？';
    }
  });

  [elGroup, elRole, elType, elAlign, elComp, elRec, elKeep, elImgSource].filter(Boolean).forEach((el) => el.addEventListener('change', render));
  if (elKw) elKw.addEventListener('input', render);
  render();
})();
