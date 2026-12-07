/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 公共组件：页头、页脚、返回顶部、canvas 粒子背景、toast
 */

const zhou_nav_items = [
  { name: '首页', href: '/index.html' },
  { name: '电视剧', href: '/list.html?cate=1' },
  { name: '电影', href: '/list.html?cate=2' },
  { name: '综艺', href: '/list.html?cate=3' },
  { name: '动漫', href: '/list.html?cate=4' },
  { name: '搜索', href: '/search.html' },
  { name: '关于', href: '/about.html' }
];

function zhou_renderHeader() {
  const zhou_user = zhou_getUser();
  const zhou_active = location.pathname.split('/').pop() || 'index.html';
  const zhou_navHtml = zhou_nav_items.map(n => {
    const zhou_isActive = (n.href.includes(zhou_active) && zhou_active !== 'index.html') || (zhou_active === 'index.html' && n.href === '/index.html');
    return `<a href="${n.href}" class="${zhou_isActive ? 'zhou_active' : ''}">${n.name}</a>`;
  }).join('');
  const zhou_right = zhou_user
    ? `<a href="/profile.html" class="zhou_avatar" title="${zhou_user.nickname}">${zhou_user.nickname.charAt(0)}</a>
       <button class="zhou_btn_ghost" onclick="zhou_logout()">退出</button>`
    : `<a href="/login.html" class="zhou_btn_ghost">登录</a>
       <a href="/register.html" class="zhou_btn">注册</a>`;
  return `<header class="zhou_header"><div class="zhou_header_inner">
    <a href="/index.html" class="zhou_logo"><i class="iconfont icon-sousuo"></i>腾讯视频</a>
    <nav class="zhou_nav">${zhou_navHtml}</nav>
    <div class="zhou_header_right">
      <div class="zhou_search"><i class="iconfont icon-sousuo"></i>
        <input id="zhou_header_kw" type="text" placeholder="搜索你感兴趣的影片" onkeydown="if(event.key==='Enter')zhou_doSearch()"></div>
      ${zhou_right}
    </div></div></header>`;
}

function zhou_renderFooter() {
  return `<footer class="zhou_footer"><div class="zhou_footer_inner">
    <p>腾讯视频的模仿与制作 · 《高级网页设计 I》三级项目</p>
    <p>周浩 · 24001010105 · 计科24001 · 前端原生 HTML/CSS/JavaScript + Node.js + MySQL</p>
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

// 公共卡片渲染
function zhou_cardHtml(v) {
  return `<div class="zhou_card" onclick="location.href='/detail.html?id=${v.zhou_id}'">
    <div class="zhou_card_cover">
      <img src="${v.zhou_cover}" alt="${v.zhou_title}" loading="lazy">
      ${v.zhou_is_vip ? '<span class="zhou_card_vip">VIP</span>' : ''}
      <span class="zhou_card_score">${v.zhou_score}</span>
      <div class="zhou_card_play"><i class="iconfont icon-zuijinbofang"></i></div>
    </div>
    <div class="zhou_card_body">
      <div class="zhou_card_title">${v.zhou_title}</div>
      <div class="zhou_card_meta"><span>${v.zhou_type}</span><span>${v.zhou_year}</span></div>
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
