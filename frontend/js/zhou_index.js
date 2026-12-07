/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 首页脚本：全屏沉浸轮播（自动+手动）、分类入口、tab 过滤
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

  // 沉浸式大图轮播
  document.getElementById('zhou_hero_items').innerHTML = banner.map((v, i) =>
    `<div class="zhou_hero_item ${i === 0 ? 'zhou_active' : ''}" data-i="${i}"><img src="${v.zhou_cover}" alt="${v.zhou_title}"></div>`).join('');
  document.getElementById('zhou_hero_dots').innerHTML = banner.map((_, i) =>
    `<button class="zhou_hero_dot ${i === 0 ? 'zhou_active' : ''}" data-i="${i}" onclick="zhou_heroGo(${i})"></button>`).join('');
  zhou_renderHeroInfo(0);
  zhou_heroAuto();

  // 分类入口（横向文字条）
  const zhou_cateIcons = ['★','V','▣','◉','♥','✦','▤','◐'];
  document.getElementById('zhou_cates').innerHTML = categories.map((c, i) =>
    `<div class="zhou_cate ${i === 0 ? 'zhou_active' : ''}" onclick="location.href='/list.html?cate=${c.zhou_id}'"><i>${zhou_cateIcons[i % zhou_cateIcons.length]}</i>${c.zhou_name}</div>`).join('');

  // Tab 过滤
  const zhou_cateNames = ['全部', ...categories.slice(0, 5).map(c => c.zhou_name)];
  document.getElementById('zhou_tabs').innerHTML = zhou_cateNames.map((n, i) =>
    `<button class="zhou_tab ${i === 0 ? 'zhou_active' : ''}" data-cate="${i === 0 ? 0 : categories[i-1].zhou_id}" onclick="zhou_filterTab(this)">${n}</button>`).join('');
  zhou_renderRecommend(recommend);
}

function zhou_renderHeroInfo(i) {
  const v = zhou_bannerList[i];
  if (!v) return;
  document.getElementById('zhou_hero_info').innerHTML = `
    <h1>${v.zhou_title}</h1>
    <div class="zhou_hero_badges">
      <span class="zhou_hero_badge">${v.zhou_type}</span>
      <span class="zhou_hero_badge">${v.zhou_year}</span>
      <span class="zhou_hero_badge">评分 ${v.zhou_score}</span>
      ${v.zhou_is_vip ? '<span class="zhou_hero_badge zhou_vip">VIP</span>' : ''}
    </div>
    <p class="zhou_hero_desc">${v.zhou_desc}</p>
    <div class="zhou_hero_btns">
      <button class="zhou_hero_play" onclick="location.href='/detail.html?id=${v.zhou_id}'">▶ 立即播放</button>
      <button class="zhou_hero_detail" onclick="location.href='/detail.html?id=${v.zhou_id}'">查看详情</button>
    </div>`;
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

function zhou_heroGo(zhou_i) {
  zhou_bannerIndex = zhou_i;
  document.querySelectorAll('.zhou_hero_item').forEach((el, i) => el.classList.toggle('zhou_active', i === zhou_i));
  document.querySelectorAll('.zhou_hero_dot').forEach((el, i) => el.classList.toggle('zhou_active', i === zhou_i));
  zhou_renderHeroInfo(zhou_i);
}
function zhou_heroNext() { zhou_heroGo((zhou_bannerIndex + 1) % zhou_bannerList.length); }
function zhou_heroPrev() { zhou_heroGo((zhou_bannerIndex - 1 + zhou_bannerList.length) % zhou_bannerList.length); }
function zhou_heroAuto() {
  clearInterval(zhou_bannerTimer);
  zhou_bannerTimer = setInterval(() => { if (zhou_bannerList.length > 1) zhou_heroNext(); }, 5000);
}

zhou_loadHome();
