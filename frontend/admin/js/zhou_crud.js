/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 后台通用 CRUD 引擎：列表、搜索、分页、新增、编辑、删除
 */

function zhou_initCrud(zhou_cfg) {
  if (!zhou_adminGuard()) return;
  document.getElementById('zhou_layout').innerHTML = zhou_adminSide(zhou_cfg.key) + `
    <main class="zhou_admin_main">
      ${zhou_adminHead(zhou_cfg.title)}
      <div class="zhou_admin_panel">
        <div class="zhou_admin_toolbar">
          <input id="zhou_kw" placeholder="输入关键词搜索" onkeydown="if(event.key==='Enter')zhou_cfg_load(1)">
          <button onclick="zhou_cfg_load(1)">搜索</button>
          <button class="zhou_ghost" onclick="document.getElementById('zhou_kw').value='';zhou_cfg_load(1)">重置</button>
          <button onclick="zhou_cfg_openAdd()">+ 新增</button>
        </div>
        <table class="zhou_table"><thead><tr>${zhou_cfg.columns.map(c => `<th>${c.label}</th>`).join('')}<th>操作</th></tr></thead>
        <tbody id="zhou_tbody"></tbody></table>
        <div class="zhou_admin_pager" id="zhou_pager"></div>
      </div>
    </main>
    <div class="zhou_modal_mask" id="zhou_modal_mask"><div class="zhou_modal">
      <h3 id="zhou_modal_title">新增</h3>
      <div id="zhou_modal_fields"></div>
      <div class="zhou_modal_btns"><button class="zhou_cancel" onclick="zhou_showModal(false)">取消</button>
      <button class="zhou_save" onclick="zhou_cfg_save()">保存</button></div>
    </div></div>`;

  window.zhou_cfg = zhou_cfg;
  window.zhou_cfg_page = 1;
  window.zhou_cfg_load = zhou_load;
  window.zhou_cfg_openAdd = () => zhou_openForm(null);
  window.zhou_cfg_save = zhou_save;
  zhou_load(1);
}

async function zhou_load(zhou_page) {
  window.zhou_cfg_page = zhou_page;
  const zhou_kw = document.getElementById('zhou_kw').value.trim();
  const zhou_url = `${zhou_cfg.api}?page=${zhou_page}&size=10${zhou_kw ? '&kw=' + encodeURIComponent(zhou_kw) : ''}`;
  const zhou_res = await zhou_get(zhou_url);
  if (zhou_res.code !== 0) { alert(zhou_res.message); return; }
  const { list, total } = zhou_res.data;
  document.getElementById('zhou_tbody').innerHTML = list.map(row =>
    '<tr>' + zhou_cfg.columns.map(c => `<td>${c.render ? c.render(row) : (row[c.field] ?? '')}</td>`).join('') +
    `<td><span class="zhou_op" onclick='zhou_openForm(${JSON.stringify(row).replace(/'/g, "&#39;")})'>编辑</span>
         <span class="zhou_op zhou_del" onclick="zhou_delete(${row.zhou_id})">删除</span></td></tr>`).join('')
    || `<tr><td colspan="${zhou_cfg.columns.length + 1}" style="text-align:center;color:#999">暂无数据</td></tr>`;

  const zhou_pages = Math.ceil(total / 10) || 1;
  let zhou_html = `<button ${zhou_page <= 1 ? 'disabled' : ''} onclick="zhou_cfg_load(${zhou_page - 1})">上一页</button>`;
  for (let i = 1; i <= zhou_pages; i++) zhou_html += `<button class="${i === zhou_page ? 'zhou_active' : ''}" onclick="zhou_cfg_load(${i})">${i}</button>`;
  zhou_html += `<button ${zhou_page >= zhou_pages ? 'disabled' : ''} onclick="zhou_cfg_load(${zhou_page + 1})">下一页</button><span>共 ${total} 条</span>`;
  document.getElementById('zhou_pager').innerHTML = zhou_html;
}

function zhou_openForm(zhou_row) {
  window.zhou_editing = zhou_row ? zhou_row.zhou_id : null;
  document.getElementById('zhou_modal_title').textContent = zhou_row ? '编辑' : '新增';
  document.getElementById('zhou_modal_fields').innerHTML = zhou_cfg.fields.map(f => {
    const zhou_val = zhou_row ? (zhou_row[f.name] ?? '') : (f.default ?? '');
    if (f.type === 'textarea') return `<div class="zhou_form_row"><label>${f.label}</label><textarea id="zhou_f_${f.name}">${zhou_val}</textarea></div>`;
    if (f.type === 'select') return `<div class="zhou_form_row"><label>${f.label}</label><select id="zhou_f_${f.name}">${f.options.map(o => `<option value="${o.value}" ${String(zhou_val) === String(o.value) ? 'selected' : ''}>${o.label}</option>`).join('')}</select></div>`;
    return `<div class="zhou_form_row"><label>${f.label}</label><input id="zhou_f_${f.name}" value="${String(zhou_val).replace(/"/g, '&quot;')}" type="${f.type || 'text'}"></div>`;
  }).join('');
  zhou_showModal(true);
}

async function zhou_save() {
  const zhou_body = {};
  zhou_cfg.fields.forEach(f => {
    zhou_body[f.name] = document.getElementById('zhou_f_' + f.name).value;
  });
  const zhou_url = zhou_editing ? `${zhou_cfg.api.replace('/list', '')}/${zhou_editing}` : zhou_cfg.api.replace('/list', '/add');
  const zhou_res = zhou_editing ? await zhou_put(zhou_url, zhou_body) : await zhou_post(zhou_url, zhou_body);
  alert(zhou_res.message);
  if (zhou_res.code === 0) { zhou_showModal(false); zhou_load(zhou_cfg_page); }
}

async function zhou_delete(zhou_id) {
  if (!confirm('确定删除这条记录吗？')) return;
  const zhou_res = await zhou_del(`${zhou_cfg.api.replace('/list', '')}/${zhou_id}`);
  alert(zhou_res.message);
  if (zhou_res.code === 0) zhou_load(zhou_cfg_page);
}
