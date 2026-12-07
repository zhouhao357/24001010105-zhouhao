/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 后台公共：登录守卫、侧边栏、模态框
 */

function zhou_adminGuard() {
  const zhou_user = zhou_getUser();
  if (!zhou_getToken() || !zhou_user || zhou_user.role !== 'admin') {
    location.href = '/admin/login.html';
    return false;
  }
  return true;
}

function zhou_adminSide(zhou_active) {
  const zhou_items = [
    { name: '仪表盘', href: '/admin/index.html', key: 'index' },
    { name: '视频管理', href: '/admin/video.html', key: 'video' },
    { name: '分类管理', href: '/admin/category.html', key: 'category' },
    { name: '用户管理', href: '/admin/user.html', key: 'user' },
    { name: '返回前台', href: '/index.html', key: 'front' }
  ];
  return `<aside class="zhou_admin_side">
    <div class="zhou_admin_logo"><img src="/images/logo.svg" alt="腾讯视频"> 腾讯视频 · 管理后台</div>
    <nav class="zhou_admin_nav">${zhou_items.map(i =>
      `<a href="${i.href}" class="${i.key === zhou_active ? 'zhou_active' : ''}">${i.name}</a>`).join('')}</nav>
    <div class="zhou_admin_sidefoot">周浩 · 24001010105<br>高级网页设计 I 三级项目</div>
  </aside>`;
}

function zhou_adminHead(title) {
  const zhou_user = zhou_getUser();
  return `<div class="zhou_admin_head"><h1>${title}</h1>
    <div>管理员：${zhou_user ? zhou_user.nickname : ''}　<button class="zhou_btn_ghost" onclick="zhou_clearToken();localStorage.removeItem('zhou_user');location.href='/admin/login.html'">退出登录</button></div>
  </div>`;
}

function zhou_showModal(zhou_show) {
  document.getElementById('zhou_modal_mask').classList.toggle('zhou_show', zhou_show);
}
