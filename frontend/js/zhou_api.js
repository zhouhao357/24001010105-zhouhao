/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 统一 fetch 封装：自动携带 token、统一日志、401 拦截
 */

const zhou_getToken = () => localStorage.getItem('zhou_token') || '';
const zhou_setToken = (t) => localStorage.setItem('zhou_token', t);
const zhou_clearToken = () => localStorage.removeItem('zhou_token');
const zhou_getUser = () => { try { return JSON.parse(localStorage.getItem('zhou_user') || 'null'); } catch (e) { return null; } };
const zhou_setUser = (u) => localStorage.setItem('zhou_user', JSON.stringify(u));

async function zhou_request(zhou_url, zhou_options = {}) {
  const zhou_headers = { 'Content-Type': 'application/json', ...(zhou_options.headers || {}) };
  const zhou_token = zhou_getToken();
  if (zhou_token) zhou_headers.Authorization = `Bearer ${zhou_token}`;
  console.log('[zhou_request]', zhou_options.method || 'GET', zhou_url, zhou_options.body || '');
  try {
    const zhou_res = await fetch(zhou_url, { ...zhou_options, headers: zhou_headers });
    const zhou_json = await zhou_res.json();
    console.log('[zhou_response]', zhou_url, zhou_json);
    if (zhou_json.code === 401) {
      zhou_clearToken();
      if (!location.pathname.endsWith('/login.html')) {
        location.href = '/login.html?redirect=' + encodeURIComponent(location.href);
      }
    }
    return zhou_json;
  } catch (e) {
    console.error('[zhou_request_error]', zhou_url, e);
    return { code: -1, message: '网络错误：' + e.message, data: null };
  }
}

const zhou_get = (url) => zhou_request(url);
const zhou_post = (url, body) => zhou_request(url, { method: 'POST', body: JSON.stringify(body) });
const zhou_put = (url, body) => zhou_request(url, { method: 'PUT', body: JSON.stringify(body) });
const zhou_del = (url) => zhou_request(url, { method: 'DELETE' });

// 流式 AI 请求
async function zhou_sse(url, body, onChunk) {
  const zhou_token = zhou_getToken();
  const zhou_res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${zhou_token}` },
    body: JSON.stringify(body)
  });
  const zhou_reader = zhou_res.body.getReader();
  const zhou_decoder = new TextDecoder('utf-8');
  let zhou_buf = '';
  while (true) {
    const { done, value } = await zhou_reader.read();
    if (done) break;
    zhou_buf += zhou_decoder.decode(value, { stream: true });
    const zhou_lines = zhou_buf.split('\n');
    zhou_buf = zhou_lines.pop();
    for (const zhou_line of zhou_lines) {
      if (!zhou_line.startsWith('data:')) continue;
      try {
        const zhou_json = JSON.parse(zhou_line.slice(5).trim());
        onChunk(zhou_json);
      } catch (e) { /* ignore */ }
    }
  }
}
