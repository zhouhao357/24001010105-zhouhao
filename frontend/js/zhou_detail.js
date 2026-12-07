/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 详情页：URL 传参取 id、详情加载、评论、收藏、AI 观影助手（SSE）
 */

// URL 传参：location.search 解析 id
const zhou_params = new URLSearchParams(location.search);
const zhou_videoId = parseInt(zhou_params.get('id')) || 1;
let zhou_videoData = null;

async function zhou_loadDetail() {
  // 按 id 加载详情（详情内容多于列表）
  const zhou_res = await zhou_get(`/api/video/detail?id=${zhou_videoId}`);
  if (zhou_res.code !== 0) {
    document.getElementById('zhou_detail').innerHTML = `<div class="zhou_empty">视频不存在或加载失败：${zhou_res.message}</div>`;
    return;
  }
  zhou_videoData = zhou_res.data.video;
  const v = zhou_videoData;
  const zhou_eps = parseInt(v.zhou_duration) > 0 ? Math.min(parseInt(v.zhou_duration), 40) : 0;
  const zhou_epHtml = zhou_eps
    ? Array.from({ length: zhou_eps }, (_, i) => `<div class="zhou_episode ${i === 0 ? 'zhou_active' : ''}" onclick="zhou_selectEp(this)">第${i + 1}集</div>`).join('')
    : '<div class="zhou_ep_single">正片播放 · ' + v.zhou_duration + '</div>';

  document.getElementById('zhou_detail').innerHTML = `
    <div class="zhou_detail_top">
      <div>
        <div class="zhou_player" onclick="zhou_play()">
          <img src="${v.zhou_cover}" alt="${v.zhou_title}">
          <span class="zhou_player_tip">${v.zhou_title} · ${v.zhou_duration}</span>
        </div>
        <div class="zhou_detail_info">
          <h1>${v.zhou_title}</h1>
          <div class="zhou_detail_meta">
            <span class="zhou_score">★ ${v.zhou_score}</span>
            <span>${v.zhou_year}</span><span>${v.zhou_area}</span><span>${v.zhou_type}</span>
            <span>${v.zhou_duration}</span><span>${v.zhou_language}</span><span>${v.zhou_status}</span>
            ${v.zhou_is_vip ? '<span style="color:#ffcc66">VIP</span>' : ''}
          </div>
          <div class="zhou_detail_crew">
            <div class="zhou_crew_row"><span class="zhou_crew_label">导演</span><span>${v.zhou_director || '—'}</span></div>
            <div class="zhou_crew_row"><span class="zhou_crew_label">主演</span><span>${v.zhou_actors || '—'}</span></div>
            <div class="zhou_crew_row"><span class="zhou_crew_label">别名</span><span>${v.zhou_alias || '—'}</span></div>
          </div>
          <p class="zhou_detail_desc">${v.zhou_desc}</p>
          <div class="zhou_detail_actions">
            <button class="zhou_btn" onclick="zhou_play()">▶ 立即播放</button>
            <button class="zhou_btn_ghost" id="zhou_fav_btn" onclick="zhou_toggleFav()"><i class="iconfont icon-shoucangdianzan"></i> 收藏</button>
          </div>
          <div class="zhou_detail_stats">
            <span>${v.zhou_views.toLocaleString()} 次播放</span>
            <span>${Number(v.zhou_want_count || 0).toLocaleString()} 人追剧</span>
            <span>${v.zhou_created_at}</span>
          </div>
        </div>
      </div>
      <aside class="zhou_ep_panel">
        <h3>选集</h3>
        <div class="zhou_ep_list">${zhou_epHtml}</div>
      </aside>
    </div>

    <div class="zhou_ai_box">
      <div class="zhou_ai_head"><i class="iconfont icon-zhuangban"></i><h3>AI 观影助手</h3><span>大模型驱动</span></div>
      <div class="zhou_ai_questions">
        <button class="zhou_ai_q" onclick="zhou_askAI('用3句话总结这部剧的看点')">✦ 看点速览</button>
        <button class="zhou_ai_q" onclick="zhou_askAI('推荐2部相似作品并说明理由')">✦ 相似推荐</button>
        <button class="zhou_ai_q" onclick="zhou_askAI('这部作品适合什么类型的观众观看？')">✦ 适合人群</button>
        <button class="zhou_ai_q" onclick="zhou_askAI('这部作品的创作背景是什么？')">✦ 创作背景</button>
      </div>
      <div class="zhou_ai_answer" id="zhou_ai_answer">点击上方问题，AI 将基于影片资料为你解答（流式输出）。</div>
    </div>

    <div class="zhou_detail_tabs">
      <div class="zhou_detail_tab zhou_active" onclick="zhou_switchTab(this,'zhou_tab_ep')">简介</div>
      <div class="zhou_detail_tab" onclick="zhou_switchTab(this,'zhou_tab_comment')">评论</div>
      <div class="zhou_detail_tab" onclick="zhou_switchTab(this,'zhou_tab_related')">相关推荐</div>
    </div>
    <div id="zhou_tab_ep"><div class="zhou_episodes" style="display:none"></div><div class="zhou_detail_desc_full">${v.zhou_desc}</div></div>
    <div id="zhou_tab_comment" style="display:none">
      <div class="zhou_comment_form">
        <input class="zhou_input" id="zhou_comment_input" placeholder="说点什么吧...">
        <button class="zhou_btn" onclick="zhou_addComment()">发表评论</button>
      </div>
      <div id="zhou_comment_list"><div class="zhou_loading">评论加载中...</div></div>
    </div>
    <div id="zhou_tab_related" style="display:none"><div class="zhou_grid" id="zhou_related_grid"></div></div>
  `;

  // 相关推荐
  const zhou_related = zhou_res.data.related || [];
  document.getElementById('zhou_related_grid').innerHTML = zhou_related.map(zhou_cardHtml).join('') || '<div class="zhou_empty">暂无相关推荐</div>';

  zhou_loadComments();
  // 本地存储：观看历史 + 进度
  if (zhou_getToken()) zhou_post('/api/history/add', { videoId: zhou_videoId, progress: 10 });
}

function zhou_selectEp(el) {
  document.querySelectorAll('.zhou_episode').forEach(e => e.classList.remove('zhou_active'));
  el.classList.add('zhou_active');
  zhou_toast('正在播放：' + el.textContent);
}
function zhou_play() { zhou_toast('开始播放《' + zhou_videoData.zhou_title + '》'); }

function zhou_switchTab(zhou_el, zhou_target) {
  document.querySelectorAll('.zhou_detail_tab').forEach(t => t.classList.remove('zhou_active'));
  zhou_el.classList.add('zhou_active');
  ['zhou_tab_ep', 'zhou_tab_comment', 'zhou_tab_related'].forEach(id => {
    document.getElementById(id).style.display = id === zhou_target ? 'block' : 'none';
  });
}

async function zhou_toggleFav() {
  if (!zhou_getToken()) { zhou_toast('请先登录'); location.href = '/login.html'; return; }
  const zhou_res = await zhou_post('/api/favorite/toggle', { videoId: zhou_videoId });
  zhou_toast(zhou_res.message);
  document.getElementById('zhou_fav_btn').style.color = zhou_res.data?.favorited ? '#ff6900' : '';
}

async function zhou_loadComments() {
  const zhou_res = await zhou_get(`/api/comment/list?videoId=${zhou_videoId}`);
  if (zhou_res.code !== 0) return;
  document.getElementById('zhou_comment_list').innerHTML = zhou_res.data.list.map(c =>
    `<div class="zhou_comment_item">
      <div class="zhou_comment_avatar">${c.zhou_nickname.charAt(0)}</div>
      <div class="zhou_comment_main"><div class="zhou_comment_name">${c.zhou_nickname}</div>
      <div class="zhou_comment_text">${c.zhou_content}</div>
      <div class="zhou_comment_time">${c.zhou_created_at}</div></div>
    </div>`).join('') || '<div class="zhou_empty">还没有评论，来说第一句吧</div>';
}
async function zhou_addComment() {
  if (!zhou_getToken()) { zhou_toast('请先登录'); location.href = '/login.html'; return; }
  const zhou_input = document.getElementById('zhou_comment_input');
  const zhou_content = zhou_input.value.trim();
  if (!zhou_content) { zhou_toast('请输入评论内容'); return; }
  const zhou_res = await zhou_post('/api/comment/add', { videoId: zhou_videoId, content: zhou_content });
  zhou_toast(zhou_res.message);
  if (zhou_res.code === 0) { zhou_input.value = ''; zhou_loadComments(); }
}

// LLM 流式调用（JS 效果：SSE 流式输出）
async function zhou_askAI(zhou_question) {
  const zhou_answer = document.getElementById('zhou_ai_answer');
  if (!zhou_getToken()) { zhou_toast('请先登录后再使用 AI 助手'); location.href = '/login.html'; return; }
  zhou_answer.textContent = '';
  try {
    await zhou_sse('/api/ai/assistant', { videoId: zhou_videoId, question: zhou_question }, (zhou_event) => {
      if (zhou_event.code !== 0) { zhou_answer.textContent += '\n[错误] ' + zhou_event.message; return; }
      if (zhou_event.message === 'chunk') zhou_answer.textContent += zhou_event.data.content;
      else if (zhou_event.message === 'done') zhou_answer.textContent += '\n\n✓ 回答完成';
    });
  } catch (e) { zhou_answer.textContent += '\n[错误] ' + e.message; }
}

zhou_loadDetail();
