/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 列表页：栏目 tab、关键词过滤、分页（JS 效果）
 */
const zhou_params = new URLSearchParams(location.search);
let zhou_cate = parseInt(zhou_params.get('cate')) || 0;
let zhou_page = 1;
const zhou_size = 12;
let zhou_categories = [];

async function zhou_initList() {
  const zhou_catRes = await zhou_get('/api/category/list');
  if (zhou_catRes.code === 0) {
    zhou_categories = zhou_catRes.data.list;
    document.getElementById('zhou_cate_tabs').innerHTML =
      [{ zhou_id: 0, zhou_name: '全部' }, ...zhou_categories].map(c =>
        `<button class="zhou_tab ${c.zhou_id === zhou_cate ? 'zhou_active' : ''}" data-cate="${c.zhou_id}" onclick="zhou_switchCate(${c.zhou_id})">${c.zhou_name}</button>`).join('');
    const zhou_cur = zhou_categories.find(c => c.zhou_id === zhou_cate);
    document.getElementById('zhou_title').textContent = zhou_cur ? zhou_cur.zhou_name : '全部视频';
  }
  zhou_loadList();
}

async function zhou_loadList() {
  const zhou_kw = document.getElementById('zhou_list_kw').value.trim();
  const zhou_url = `/api/video/list?page=${zhou_page}&size=${zhou_size}&cate=${zhou_cate}${zhou_kw ? '&kw=' + encodeURIComponent(zhou_kw) : ''}`;
  const zhou_res = await zhou_get(zhou_url);
  if (zhou_res.code !== 0) { zhou_toast(zhou_res.message); return; }
  const { list, total } = zhou_res.data;
  document.getElementById('zhou_list').innerHTML = list.length ? list.map(zhou_cardHtml).join('') : '<div class="zhou_empty"><i class="iconfont icon-sousuo"></i>没有找到相关视频</div>';

  const zhou_pages = Math.ceil(total / zhou_size) || 1;
  let zhou_pagHtml = `<button class="zhou_page_btn" ${zhou_page <= 1 ? 'disabled' : ''} onclick="zhou_goPage(${zhou_page - 1})">上一页</button>`;
  for (let i = 1; i <= zhou_pages; i++) {
    zhou_pagHtml += `<button class="zhou_page_btn ${i === zhou_page ? 'zhou_active' : ''}" onclick="zhou_goPage(${i})">${i}</button>`;
  }
  zhou_pagHtml += `<button class="zhou_page_btn" ${zhou_page >= zhou_pages ? 'disabled' : ''} onclick="zhou_goPage(${zhou_page + 1})">下一页</button>`;
  zhou_pagHtml += `<span class="zhou_page_info">共 ${total} 条 · 第 ${zhou_page}/${zhou_pages} 页</span>`;
  document.getElementById('zhou_pagination').innerHTML = zhou_pagHtml;
}

function zhou_switchCate(zhou_id) {
  zhou_cate = zhou_id;
  zhou_page = 1;
  document.querySelectorAll('.zhou_tab').forEach(b => b.classList.toggle('zhou_active', Number(b.dataset.cate) === zhou_id));
  const zhou_cur = zhou_categories.find(c => c.zhou_id === zhou_id);
  document.getElementById('zhou_title').textContent = zhou_cur ? zhou_cur.zhou_name : '全部视频';
  zhou_loadList();
}
function zhou_goPage(zhou_p) { zhou_page = zhou_p; zhou_loadList(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function zhou_searchInList() { zhou_page = 1; zhou_loadList(); }

zhou_initList();
