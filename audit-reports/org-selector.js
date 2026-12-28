// 单张精简组织架构图选择器（2026-12-28 仅保留 6 个核心验收角色）
(function () {
  'use strict';

  const ORG_TREE = [
    {
      tier: '院级与横向职能',
      groups: [
        {
          name: '院级统筹',
          roles: [
            { key: 'admin-chaiyiming', name: '住培管理员（柴毅明）', short: '住培管理员 · 柴毅明' }
          ]
        },
        {
          name: '技能中心',
          roles: [
            { key: 'skill-mgr-tan', name: '技能中心管理员 · 排课（谭老师）', short: '技能中心 · 谭老师(排课)' },
            { key: 'skill-mgr-shen', name: '技能中心管理员 · 空间物资（沈老师）', short: '技能中心 · 沈老师(物资)' }
          ]
        }
      ]
    },
    {
      tier: '一线人员层（完全功能角色）',
      groups: [
        {
          name: '住培一线（师资 / 住院医师）',
          roles: [
            { key: 'wanglaoshi-teacher', name: '教师（王老师）', short: '教师 · 王老师' },
            { key: 'zhangmingxuan', name: '住培学员 · 儿科（张明轩）', short: '住培学员 · 张明轩(儿科)' },
            { key: 'wangtongxue', name: '住培学员 · 儿外科（王同学）', short: '住培学员 · 王同学(儿外科)' }
          ]
        }
      ]
    }
  ];

  window.renderOrgSelector = function (containerEl, options) {
    if (!containerEl) return;
    const rows = options.rows || [];
    const activeRole = options.activeRole || '';
    const onSelect = options.onSelect || function () {};

    const countByRole = {};
    rows.forEach((r) => {
      const k = r.role || '';
      countByRole[k] = (countByRole[k] || 0) + 1;
    });

    const esc = (s) => String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const tiersHtml = ORG_TREE.map((t) => {
      const groupsHtml = t.groups.map((g) => {
        const btns = g.roles.map((role) => {
          const cnt = countByRole[role.name] || 0;
          const isActive = activeRole === role.name;
          const cls = `org-role-btn${isActive ? ' is-active' : ''}${cnt === 0 ? ' is-empty' : ''}`;
          const status = cnt > 0 ? `${cnt}` : '待走查';
          return `<button type="button" class="${cls}" data-role="${esc(role.name)}">${esc(role.short)} <span class="org-role-count">${esc(status)}</span></button>`;
        }).join('');
        return `<div class="org-group"><span class="org-group-name">${esc(g.name)}</span>${btns}</div>`;
      }).join('');
      return `<tr><th>${esc(t.tier)}</th><td>${groupsHtml}</td></tr>`;
    }).join('');

    const allCls = `org-role-btn${!activeRole ? ' is-active' : ''}`;
    containerEl.innerHTML = `
      <div class="org-fieldset" role="region" aria-label="组织架构角色切换">
        <div class="org-fieldset-head">
          <div>
            <span class="org-fieldset-title">核心角色切换</span>
            <span class="org-fieldset-sub">仅展示当前验收范围的 6 个核心角色（更新于 2026-12-28）</span>
          </div>
          <button type="button" class="${allCls}" data-role="">全部角色 <span class="org-role-count">${rows.length}</span></button>
        </div>
        <table class="org-table">
          <tbody>${tiersHtml}</tbody>
        </table>
      </div>
    `;

    containerEl.querySelectorAll('.org-role-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSelect(btn.getAttribute('data-role') || '');
      });
    });
  };
})();
