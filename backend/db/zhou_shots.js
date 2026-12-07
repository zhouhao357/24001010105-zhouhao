/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 采集项目报告 2.2 节所需佐证截图（Edge 浏览器）
 */
const { chromium } = require('C:/Users/zhoua/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const fs = require('fs');
const path = require('path');

const BASE = 'http://127.0.0.1:8105';
const OUT = path.join(__dirname, '..', '..', 'docs', 'screenshots');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  // 登录，拿到 token 用于个人中心
  const login = await page.request.post(BASE + '/api/user/login', {
    data: { username: 'zhou01', password: '123456' }
  });
  const loginJson = await login.json();
  const token = loginJson.data.token;
  console.log('LOGIN_OK role=' + loginJson.data.user.role);

  await page.addInitScript((t) => {
    localStorage.setItem('zhou_token', t);
    localStorage.setItem('zhou_user', JSON.stringify({ id: 2, username: 'zhou01', nickname: '追剧小能手', role: 'user' }));
  }, token);

  // 1. 个人中心（我的）
  await page.goto(BASE + '/profile.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(OUT, '10-profile.png'), fullPage: true });
  console.log('shot 10-profile');

  // 1b. 个人中心 - 观看历史 tab（含进度条）
  await page.click('.zhou_profile_tabs .zhou_tab:nth-child(2)');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, '15-profile-history.png'), fullPage: true });
  console.log('shot 15-profile-history');

  // 2. 详情页评论区（tab 切换后的评论）
  await page.goto(BASE + '/detail.html?id=1', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.click('.zhou_detail_tab:nth-child(2)');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, '11-comments.png'), fullPage: true });
  console.log('shot 11-comments');

  // 3. 搜索历史效果（本地存储）
  await page.goto(BASE + '/search.html?kw=三体', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    localStorage.setItem('zhou_search_history', JSON.stringify(['三体', '繁花', '狂飙', '庆余年']));
  });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, '12-search-history.png'), fullPage: true });
  console.log('shot 12-search-history');

  // 4. 后台 - 分类管理
  await page.evaluate(() => {
    localStorage.setItem('zhou_token', localStorage.getItem('zhou_token'));
  });
  const adminLogin = await page.request.post(BASE + '/api/user/login', {
    data: { username: 'admin', password: '123456' }
  });
  const adminJson = await adminLogin.json();
  await page.addInitScript((t) => {
    localStorage.setItem('zhou_token', t);
    localStorage.setItem('zhou_user', JSON.stringify({ id: 1, username: 'admin', nickname: '管理员', role: 'admin' }));
  }, adminJson.data.token);
  await page.goto(BASE + '/admin/category.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT, '13-admin-category.png') });
  console.log('shot 13-admin-category');

  // 5. 后台 - 用户管理
  await page.goto(BASE + '/admin/user.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT, '14-admin-user.png') });
  console.log('shot 14-admin-user');

  // 6. 后台 - 鉴权拦截（清空 token 后访问管理接口）
  const denied = await page.request.get(BASE + '/api/admin/video/list');
  console.log('ADMIN_WITHOUT_TOKEN ' + (await denied.text()).slice(0, 80));

  // 7. 全站 undefined / null / NaN 扫描（防止字段缺失直接渲染到页面上）
  const pages = ['/index.html', '/list.html?cate=1', '/detail.html?id=1', '/search.html?kw=三体',
    '/login.html', '/register.html', '/profile.html', '/about.html',
    '/admin/index.html', '/admin/video.html', '/admin/category.html', '/admin/user.html'];
  for (const p of pages) {
    const errs = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 90)); });
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);
    const bad = await page.evaluate(() => {
      const out = [];
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walk.nextNode())) {
        const t = n.nodeValue || '';
        if (/\b(undefined|NaN|\[object Object\])\b/.test(t)) {
          out.push((n.parentElement && n.parentElement.className ? '.' + n.parentElement.className : '') + ' :: ' + t.trim().slice(0, 50));
        }
      }
      return out;
    });
    console.log('SCAN %s  undefined/NaN=%d  consoleErr=%d%s',
      p, bad.length, errs.length, bad.length ? '  -> ' + bad.slice(0, 3).join(' | ') : '');
  }

  await browser.close();
  console.log('ALL_SHOTS_DONE');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
