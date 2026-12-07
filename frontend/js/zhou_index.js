/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 首页脚本：轮播图（自动+手动）、分类入口、tab 过滤
 */
let zhou_bannerList = [];
let zhou_bannerIndex = 0;
let zhou_bannerTimer = null;
let zhou_allVideos = [];

async function zhou_loadHome() {
  const zhou_res = await zhou_get('/api/home');
  if (zhou_res.code !== 0) { zhou_toast(zhou_res.message); return; }
  const { categories, banner, recommend } = zhou_res.data;
  zhou_bannerList = banner;
  zhou_allVideos = recommend;

  // 轮播 DOM
  const zhou_banner = document.getElementById('zhou_banner');
  const zhou_itemsHtml = banner.map((v, i) => `<div class="zhou_banner_item ${i === 0 ? 'zhou_active' : ''}" data-i="${i}">
    <img src="${v.zhou_cover}" alt="${v.zhou_title}">
    <div class="zhou_banner_mask"></div>
    <div class="zhou_banner_info">
      <h2>${v.zhou_title}</h2>
      <div class="zhou_banner_tags"><span class="zhou_banner_tag">${v.zhou_type}</span><span class="zhou_banner_tag">${v.zhou_year}</span><span class="zhou_banner_tag">评分 ${v.zhou_score}</span></div>
      <p>${v.zhou_desc}</p>
      <button class="zhou_btn" onclick="location.href='/detail.html?id=${v.zhou_id}'">立即观看 →</button>
    </div></div>`).join('');
  zhou_banner.insertAdjacentHTML('afterbegin', zhou_itemsHtml);
  document.getElementById('zhou_banner_dots').innerHTML = banner.map((_, i) =>
    `<button class="zhou_banner_dot ${i === 0 ? 'zhou_active' : ''}" data-i="${i}" onclick="zhou_bannerGo(${i})"></button>`).join('');
  zhou_bannerAuto();

  // 分类入口
  const zhou_cateIcons = ['icon-zuijinbofang','icon-xinjian','icon-yooxi','icon-zhuangban','icon-daoru','icon-yingyongguanli','icon-wodexiaoxi','icon-shangcheng'];
  document.getElementById('zhou_cates').innerHTML = categories.map((c, i) =>
    `<div class="zhou_cate" onclick="location.href='/list.html?cate=${c.zhou_id}'"><i class="iconfont ${zhou_cateIcons[i % zhou_cateIcons.length]}"></i><span>${c.zhou_name}</span></div>`).join('');

  // Tab 过滤
  const zhou_cateNames = ['全部', ...categories.slice(0, 5).map(c => c.zhou_name)];
  document.getElementById('zhou_tabs').innerHTML = zhou_cateNames.map((n, i) =>
    `<button class="zhou_tab ${i === 0 ? 'zhou_active' : ''}" data-cate="${i === 0 ? 0 : categories[i-1].zhou_id}" onclick="zhou_filterTab(this)">${n}</button>`).join('');
  zhou_renderRecommend(recommend);
}

function zhou_renderRecommend(list) {
  document.getElementById('zhou_recommend').innerHTML = list.length ? list.map(zhou_cardHtml).join('') : '<div class="zhou_empty">暂无内容</div>';
}

function zhou_filterTab(zhou_btn) {
  document.querySelectorAll('.zhou_tab').forEach(b => b.classList.remove('zhou_active'));
  zhou_btn.classList.add('zhou_active');
  const zhou_cate = Number(zhou_btn.dataset.cate);
  zhou_renderRecommend(zhou_cate ? zhou_allVideos.filter(v => v.zhou_category_id === zhou_cate) : zhou_allVideos);
}

function zhou_bannerGo(zhou_i) {
  zhou_bannerIndex = zhou_i;
  document.querySelectorAll('.zhou_banner_item').forEach((el, i) => el.classList.toggle('zhou_active', i === zhou_i));
  document.querySelectorAll('.zhou_banner_dot').forEach((el, i) => el.classList.toggle('zhou_active', i === zhou_i));
}
function zhou_bannerNext() { zhou_bannerGo((zhou_bannerIndex + 1) % zhou_bannerList.length); }
function zhou_bannerPrev() { zhou_bannerGo((zhou_bannerIndex - 1 + zhou_bannerList.length) % zhou_bannerList.length); }
function zhou_bannerAuto() {
  clearInterval(zhou_bannerTimer);
  zhou_bannerTimer = setInterval(() => { if (zhou_bannerList.length > 1) zhou_bannerNext(); }, 4000);
}

zhou_loadHome();
