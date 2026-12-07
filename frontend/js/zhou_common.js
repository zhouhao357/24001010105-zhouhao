/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 公共组件：页头、页脚、返回顶部、canvas 粒子背景、toast
 */

// 左侧竖排导航（仿腾讯视频）
const zhou_nav_items = [
  { name: '首页', href: '/index.html', icon: '★', key: 'index' },
  { name: 'VIP会员', href: '/list.html?cate=1', icon: 'V', key: 'cate1' },
  { name: '电视剧', href: '/list.html?cate=1', icon: '▣', key: 'cate1' },
  { name: '电影', href: '/list.html?cate=2', icon: '◉', key: 'cate2' },
  { name: '综艺', href: '/list.html?cate=3', icon: '♥', key: 'cate3' },
  { name: '动漫', href: '/list.html?cate=4', icon: '✦', key: 'cate4' },
  { name: '纪录片', href: '/list.html?cate=5', icon: '▤', key: 'cate5' },
  { name: '体育', href: '/list.html?cate=6', icon: '◐', key: 'cate6' },
  { name: '搜索', href: '/search.html', icon: '⌕', key: 'search' },
  { name: '关于', href: '/about.html', icon: 'ⓘ', key: 'about' }
];

function zhou_renderHeader() {
  const zhou_user = zhou_getUser();
  const zhou_page = location.pathname.split('/').pop() || 'index.html';
  const zhou_cate = new URLSearchParams(location.search).get('cate');
  const zhou_key = zhou_page === 'index.html' ? 'index' : zhou_cate ? 'cate' + zhou_cate : zhou_page.replace('.html', '');
  const zhou_navHtml = zhou_nav_items.map(n =>
    `<a href="${n.href}" class="${n.key === zhou_key ? 'zhou_active' : ''}"><span class="zhou_nav_icon">${n.icon}</span><span>${n.name}</span></a>`
  ).join('');
  const zhou_right = zhou_user
    ? `<a href="/profile.html" class="zhou_user_chip" title="${zhou_user.nickname}">${zhou_user.nickname.charAt(0)}</a>`
    : `<a href="/login.html" class="zhou_login_btn">登录</a>`;
  // 左侧竖排导航
  const zhou_sidebar = `<aside class="zhou_sidebar">
    <a href="/index.html" class="zhou_logo">
      <img src="/images/logo.svg" class="zhou_logo_img" alt="腾讯视频">
      <span class="zhou_logo_text">腾讯视频</span>
    </a>
    <nav class="zhou_side_nav">${zhou_navHtml}</nav>
    <div class="zhou_side_foot">周浩 · 24001010105<br>高级网页设计 I</div>
  </aside>`;
  // 顶部栏：中间大搜索框 + 右侧会员/历史/客户端/更多/登录
  const zhou_topbar = `<header class="zhou_topbar">
    <div class="zhou_top_search"><i class="iconfont icon-sousuo"></i>
      <input id="zhou_header_kw" type="text" placeholder="此刻的生活" onkeydown="if(event.key==='Enter')zhou_doSearch()">
    </div>
    <div class="zhou_top_actions">
      <a href="/profile.html" class="zhou_top_vip"><span>V</span>会员专区</a>
      <a href="/profile.html" class="zhou_top_item"><i>◷</i>历史</a>
      <a href="/about.html" class="zhou_top_item"><i>▣</i>客户端</a>
      <a href="/about.html" class="zhou_top_item"><i>⊞</i>更多</a>
      ${zhou_right}
    </div>
  </header>`;
  return zhou_sidebar + zhou_topbar;
}

function zhou_renderFooter() {
  return `<footer class="zhou_footer"><div class="zhou_footer_inner">
    <p class="zhou_footer_brand"><img src="/images/logo.svg" alt="腾讯视频"> 腾讯视频的模仿与制作</p>
    <p>《高级网页设计 I》三级项目 · 周浩 · 24001010105 · 计科24001</p>
    <p>前端原生 HTML/CSS/JavaScript + Node.js + Express + MySQL 8.4</p>
  </div></footer>`;
}

function zhou_doSearch() {
  const zhou_kw = document.getElementById('zhou_header_kw').value.trim();
  if (zhou_kw) location.href = '/search.html?kw=' + encodeURIComponent(zhou_kw);
}

function zhou_logout() {
  zhou_clearToken();
  localStorage.removeItem('zhou_user');
  location.href = '/index.html';
}

function zhou_toast(zhou_msg) {
  document.querySelectorAll('.zhou_toast').forEach(el => el.remove());
  const zhou_el = document.createElement('div');
  zhou_el.className = 'zhou_toast';
  zhou_el.textContent = zhou_msg;
  document.body.appendChild(zhou_el);
  setTimeout(() => zhou_el.remove(), 2200);
}

// JS 效果：滚动监听 - 返回顶部按钮
function zhou_initBacktop() {
  const zhou_btn = document.createElement('button');
  zhou_btn.className = 'zhou_backtop';
  zhou_btn.innerHTML = '↑';
  zhou_btn.title = '返回顶部';
  zhou_btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(zhou_btn);
  window.addEventListener('scroll', () => {
    zhou_btn.classList.toggle('zhou_show', window.scrollY > 400);
  });
}

// 动画：canvas 背景粒子
function zhou_initCanvas() {
  const zhou_canvas = document.createElement('canvas');
  zhou_canvas.id = 'zhou_canvas';
  document.body.insertBefore(zhou_canvas, document.body.firstChild);
  const zhou_ctx = zhou_canvas.getContext('2d');
  let zhou_w, zhou_h, zhou_particles;
  const zhou_resize = () => {
    zhou_w = zhou_canvas.width = innerWidth;
    zhou_h = zhou_canvas.height = innerHeight;
    zhou_particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * zhou_w, y: Math.random() * zhou_h,
      r: Math.random() * 1.6 + .4, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4
    }));
  };
  zhou_resize();
  window.addEventListener('resize', zhou_resize);
  const zhou_draw = () => {
    zhou_ctx.clearRect(0, 0, zhou_w, zhou_h);
    zhou_particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > zhou_w) p.vx *= -1;
      if (p.y < 0 || p.y > zhou_h) p.vy *= -1;
      zhou_ctx.beginPath();
      zhou_ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      zhou_ctx.fillStyle = 'rgba(255,105,0,.55)';
      zhou_ctx.fill();
    });
    requestAnimationFrame(zhou_draw);
  };
  zhou_draw();
}

// 公共卡片渲染（仿真实腾讯视频：16:9 封面 + 时长 + 追 + 标题 + 标签 + 推荐语）
function zhou_cardHtml(v) {
  const zhou_tags = (v.zhou_type || '').split('/').filter(Boolean).slice(0, 2).join(' ');
  const zhou_dur = v.zhou_duration || '';
  const zhou_score = v.zhou_score === undefined || v.zhou_score === null ? '' : v.zhou_score;
  return `<div class="zhou_card" onclick="location.href='/detail.html?id=${v.zhou_id}'">
    <div class="zhou_card_cover">
      <img src="${v.zhou_cover}" alt="${v.zhou_title}" loading="lazy">
      ${v.zhou_is_vip ? '<span class="zhou_card_vip">VIP</span>' : ''}
      ${zhou_score !== '' ? `<span class="zhou_card_score">${zhou_score}</span>` : ''}
      ${zhou_dur ? `<span class="zhou_card_dur">${zhou_dur}</span>` : ''}
      <div class="zhou_card_play"><i class="iconfont icon-zuijinbofang"></i></div>
    </div>
    <div class="zhou_card_body">
      <div class="zhou_card_title">${v.zhou_title}</div>
      <div class="zhou_card_tags">${zhou_tags}</div>
      <div class="zhou_card_desc">${(v.zhou_desc || '').slice(0, 22)}</div>
    </div></div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const zhou_header = document.getElementById('zhou_header');
  const zhou_footer = document.getElementById('zhou_footer');
  if (zhou_header) zhou_header.outerHTML = zhou_renderHeader();
  if (zhou_footer) zhou_footer.outerHTML = zhou_renderFooter();
  zhou_initBacktop();
  if (document.getElementById('zhou_canvas_enable')) zhou_initCanvas();
});
