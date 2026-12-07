/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 搜索页：调用搜索接口、本地存储搜索历史
 */
const zhou_urlParams = new URLSearchParams(location.search);
let zhou_kw = zhou_urlParams.get('kw') || '';

function zhou_getHistory() { try { return JSON.parse(localStorage.getItem('zhou_search_history') || '[]'); } catch (e) { return []; } }
function zhou_saveHistory(kw) {
  let zhou_list = zhou_getHistory().filter(h => h !== kw);
  zhou_list.unshift(kw);
  localStorage.setItem('zhou_search_history', JSON.stringify(zhou_list.slice(0, 8)));
  zhou_renderHistory();
}
function zhou_renderHistory() {
  const zhou_list = zhou_getHistory();
  const zhou_box = document.getElementById('zhou_history_box');
  zhou_box.innerHTML = zhou_list.length
    ? '<span>搜索历史：</span>' + zhou_list.map(h => `<span class="zhou_history_tag" onclick="location.href='/search.html?kw=${encodeURIComponent(h)}'">${h}</span>`).join('') + '<span class="zhou_clear_history" onclick="zhou_clearHistory()">清空</span>'
    : '';
}
function zhou_clearHistory() { localStorage.removeItem('zhou_search_history'); zhou_renderHistory(); }

async function zhou_runSearch() {
  if (!zhou_kw) { document.getElementById('zhou_search_result').innerHTML = '<div class="zhou_empty">请输入关键词</div>'; return; }
  document.getElementById('zhou_search_input').value = zhou_kw;
  document.getElementById('zhou_search_title').textContent = `「${zhou_kw}」的搜索结果`;
  const zhou_res = await zhou_get(`/api/video/search?kw=${encodeURIComponent(zhou_kw)}&page=1`);
  if (zhou_res.code !== 0) { zhou_toast(zhou_res.message); return; }
  const zhou_list = zhou_res.data.list;
  document.getElementById('zhou_search_result').innerHTML = zhou_list.length
    ? zhou_list.map(zhou_cardHtml).join('')
    : '<div class="zhou_empty"><i class="iconfont icon-sousuo"></i>没有找到相关影片</div>';
}
function zhou_doSearchPage() {
  const zhou_val = document.getElementById('zhou_search_input').value.trim();
  if (!zhou_val) { zhou_toast('请输入关键词'); return; }
  zhou_saveHistory(zhou_val);
  location.href = '/search.html?kw=' + encodeURIComponent(zhou_val);
}

zhou_renderHistory();
if (zhou_kw) zhou_runSearch();
