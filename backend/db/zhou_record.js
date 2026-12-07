/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 自动录制项目功能演示视频（Playwright + Edge，1920x1080）
 * 输出：docs/demo/tencent-video-demo.webm
 */
const { chromium } = require('C:/Users/zhoua/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const fs = require('fs');
const path = require('path');

const BASE = 'http://127.0.0.1:8105';
const OUT = path.join(__dirname, '..', '..', 'docs', 'demo');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

const zhou_wait = (ms) => new Promise(r => setTimeout(r, ms));

// 鼠标缓慢移动，模拟真实演示操作
async function zhou_move(page, x, y) {
  await page.mouse.move(x, y, { steps: 24 });
  await zhou_wait(500);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: OUT, size: { width: 1920, height: 1080 } }
  });
  const page = await ctx.newPage();
  const t0 = Date.now();
  const step = (m) => console.log('[%5.1fs] %s', (Date.now() - t0) / 1000, m);

  // ---- 1. 首页 ----
  step('01 首页 - 沉浸式轮播');
  await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
  await zhou_wait(2500);
  await zhou_move(page, 960, 600);
  await zhou_wait(3000);
  // 点击轮播圆点
  const dots = await page.$$('.zhou_banner_dot');
  if (dots.length > 1) { await dots[1].click(); await zhou_wait(2600); }
  await zhou_move(page, 400, 780);
  await zhou_wait(2500);
  // 滚动到推荐区
  await page.mouse.wheel(0, 700);
  await zhou_wait(2200);

  // ---- 2. 列表页 ----
  step('02 栏目列表页 - 筛选与分页');
  await page.goto(BASE + '/list.html?cate=1', { waitUntil: 'networkidle' });
  await zhou_wait(2000);
  await zhou_move(page, 1400, 300);
  await zhou_wait(1800);
  const tabs = await page.$$('.zhou_list_tab');
  if (tabs.length > 1) { await tabs[1].click(); await zhou_wait(2000); }
  await page.mouse.wheel(0, 600);
  await zhou_wait(1500);

  // ---- 3. 详情页 ----
  step('03 内容详情页 - 播放器与选集');
  await page.goto(BASE + '/detail.html?id=1', { waitUntil: 'networkidle' });
  await zhou_wait(2500);
  await zhou_move(page, 600, 400);
  await zhou_wait(2000);
  await page.mouse.wheel(0, 550);
  await zhou_wait(2000);

  // ---- 4. 评论区 ----
  step('04 评论区');
  const dtabs = await page.$$('.zhou_detail_tab');
  if (dtabs.length > 1) { await dtabs[1].click(); await zhou_wait(2200); }
  await zhou_move(page, 900, 700);
  await zhou_wait(1500);

  // ---- 5. AI 观影助手（SSE 流式）----
  step('05 AI 观影助手 - SSE 流式输出');
  const aiBtn = await page.$('.zhou_ai_preset');
  if (aiBtn) {
    await aiBtn.scrollIntoViewIfNeeded();
    await zhou_wait(800);
    await aiBtn.click();
    await zhou_wait(6000);
    await zhou_wait(6000);
  } else {
    step('   (未找到预设问题按钮，跳过)');
  }

  // ---- 6. 搜索页 ----
  step('06 搜索结果页');
  await page.goto(BASE + '/search.html?kw=' + encodeURIComponent('三体'), { waitUntil: 'networkidle' });
  await zhou_wait(2500);
  await zhou_move(page, 700, 300);
  await zhou_wait(1800);

  // ---- 7. 登录 + 个人中心 ----
  step('07 登录与个人中心');
  await page.goto(BASE + '/login.html', { waitUntil: 'networkidle' });
  await zhou_wait(1800);
  await page.fill('input[name="username"], #zhou_username', 'zhou01');
  await page.fill('input[name="password"], #zhou_password', '123456');
  await zhou_wait(600);
  await page.click('button[type="submit"], .zhou_login_submit');
  await zhou_wait(3000);
  await page.goto(BASE + '/profile.html', { waitUntil: 'networkidle' });
  await zhou_wait(2500);
  await zhou_move(page, 900, 500);
  await zhou_wait(1800);
  const ptabs = await page.$$('.zhou_profile_tabs .zhou_tab');
  if (ptabs.length > 1) { await ptabs[1].click(); await zhou_wait(2000); }

  // ---- 8. 后台仪表盘 ----
  step('08 后台仪表盘 - 接口驱动图表');
  const adminLogin = await page.request.post(BASE + '/api/user/login', {
    data: { username: 'admin', password: '123456' }
  });
  const adminJson = await adminLogin.json();
  await page.evaluate((t) => {
    localStorage.setItem('zhou_token', t);
    localStorage.setItem('zhou_user', JSON.stringify({ id: 1, username: 'admin', nickname: '管理员', role: 'admin' }));
  }, adminJson.data.token);
  await page.goto(BASE + '/admin/index.html', { waitUntil: 'networkidle' });
  await zhou_wait(3500);
  await zhou_move(page, 1200, 500);
  await zhou_wait(2500);
  await page.mouse.wheel(0, 400);
  await zhou_wait(2000);

  // ---- 9. 后台视频管理 ----
  step('09 后台视频管理 - 增删改查');
  await page.goto(BASE + '/admin/video.html', { waitUntil: 'networkidle' });
  await zhou_wait(2500);
  await zhou_move(page, 1500, 400);
  await zhou_wait(1800);

  step('录制结束');
  await ctx.close();
  await browser.close();

  // Playwright 落盘文件名为随机名，重命名为固定名
  const files = fs.readdirSync(OUT).filter(f => f.endsWith('.webm'));
  const target = path.join(OUT, 'tencent-video-demo.webm');
  if (files.length) {
    fs.renameSync(path.join(OUT, files[0]), target);
  }
  const size = fs.existsSync(target) ? (fs.statSync(target).size / 1024 / 1024).toFixed(1) : 0;
  console.log('VIDEO_OK %s (%s MB) 用时 %.1fs', target, size, (Date.now() - t0) / 1000);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
