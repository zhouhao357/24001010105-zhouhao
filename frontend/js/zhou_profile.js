/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 个人中心：登录守卫、资料、收藏、观看历史、设置
 */

async function zhou_initProfile() {
  if (!zhou_getToken()) { location.href = '/login.html?redirect=' + encodeURIComponent(location.href); return; }
  const zhou_res = await zhou_get('/api/user/profile');
  if (zhou_res.code !== 0) { zhou_toast(zhou_res.message); return; }
  const zhou_user = zhou_res.data.user;
  document.getElementById('zhou_profile').innerHTML = `
    <div class="zhou_profile_head">
      <div class="zhou_profile_avatar">${zhou_user.zhou_nickname.charAt(0)}</div>
      <div><h2>${zhou_user.zhou_nickname}</h2>
        <p>@${zhou_user.zhou_username} · ${zhou_user.zhou_role === 'admin' ? '管理员' : '普通用户'} · 加入于 ${zhou_user.zhou_created_at}</p></div>
    </div>
    <div class="zhou_profile_tabs">
      <button class="zhou_tab zhou_active" onclick="zhou_switchProfile(this,'zhou_p_fav')">我的收藏</button>
      <button class="zhou_tab" onclick="zhou_switchProfile(this,'zhou_p_hist')">观看历史</button>
      <button class="zhou_tab" onclick="zhou_switchProfile(this,'zhou_p_set')">个人设置</button>
    </div>
    <div id="zhou_p_fav"><div class="zhou_loading">加载中...</div></div>
    <div id="zhou_p_hist" style="display:none"><div class="zhou_loading">加载中...</div></div>
    <div id="zhou_p_set" style="display:none">
      <div class="zhou_settings zhou_form_card" style="box-shadow:none">
        <div class="zhou_form_item"><label>昵称</label><input class="zhou_input" id="zhou_set_nickname" value="${zhou_user.zhou_nickname}"></div>
        <div class="zhou_form_item"><label>手机号</label><input class="zhou_input" id="zhou_set_phone" value="${zhou_user.zhou_phone}"></div>
        <div class="zhou_form_item"><label>邮箱</label><input class="zhou_input" id="zhou_set_email" value="${zhou_user.zhou_email}"></div>
        <button class="zhou_btn" onclick="zhou_saveProfile()">保存修改</button>
      </div>
    </div>
  `;
  zhou_loadFav();
  zhou_loadHistory();
}

function zhou_switchProfile(zhou_el, zhou_target) {
  document.querySelectorAll('.zhou_profile_tabs .zhou_tab').forEach(t => t.classList.remove('zhou_active'));
  zhou_el.classList.add('zhou_active');
  ['zhou_p_fav','zhou_p_hist','zhou_p_set'].forEach(id => document.getElementById(id).style.display = id === zhou_target ? 'block' : 'none');
}

async function zhou_loadFav() {
  const zhou_res = await zhou_get('/api/favorite/list');
  if (zhou_res.code !== 0) return;
  document.getElementById('zhou_p_fav').innerHTML = zhou_res.data.list.length
    ? `<div class="zhou_profile_grid">${zhou_res.data.list.map(v => zhou_cardHtml(v)).join('')}</div>`
    : '<div class="zhou_empty"><i class="iconfont icon-shoucangdianzan"></i>还没有收藏影片</div>';
}
async function zhou_loadHistory() {
  const zhou_res = await zhou_get('/api/history/list');
  if (zhou_res.code !== 0) return;
  document.getElementById('zhou_p_hist').innerHTML = zhou_res.data.list.length
    ? `<div class="zhou_profile_grid">${zhou_res.data.list.map(v => `
      <div class="zhou_card" onclick="location.href='/detail.html?id=${v.zhou_id}'">
        <div class="zhou_card_cover"><img src="${v.zhou_cover}" alt="${v.zhou_title}"></div>
        <div class="zhou_card_body"><div class="zhou_card_title">${v.zhou_title}</div>
        <div class="zhou_progress"><i style="width:${v.zhou_progress}%"></i></div>
        <div class="zhou_card_meta"><span>已观看 ${v.zhou_progress}%</span></div></div>
      </div>`).join('')}</div>`
    : '<div class="zhou_empty"><i class="iconfont icon-zuijinbofang"></i>还没有观看记录</div>';
}
async function zhou_saveProfile() {
  const zhou_res = await zhou_put('/api/user/profile', {
    nickname: document.getElementById('zhou_set_nickname').value.trim(),
    phone: document.getElementById('zhou_set_phone').value.trim(),
    email: document.getElementById('zhou_set_email').value.trim()
  });
  zhou_toast(zhou_res.message);
  if (zhou_res.code === 0) {
    const zhou_user = zhou_getUser();
    zhou_user.zhou_nickname = document.getElementById('zhou_set_nickname').value.trim();
    zhou_setUser(zhou_user);
  }
}

zhou_initProfile();
