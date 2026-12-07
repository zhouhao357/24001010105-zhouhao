/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 大模型调用封装：后端代理 SiliconFlow，密钥不出后端
 * 用途：详情页 AI 观影助手（看点速览 + 相似推荐）
 */
require('dotenv').config();

const zhou_base = process.env.LLM_BASE_URL || 'https://api.siliconflow.cn/v1';
const zhou_model = process.env.LLM_MODEL || 'deepseek-ai/DeepSeek-V4-Flash';
const zhou_key = process.env.LLM_API_KEY || '';

// 非流式调用（返回文本）
async function zhou_chat_text(zhou_messages) {
  const zhou_res = await fetch(`${zhou_base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${zhou_key}` },
    body: JSON.stringify({ model: zhou_model, messages: zhou_messages, temperature: 0.7, max_tokens: 500 })
  });
  if (!zhou_res.ok) throw new Error('LLM HTTP ' + zhou_res.status);
  const zhou_data = await zhou_res.json();
  return zhou_data.choices[0].message.content || '';
}

// SSE 流式调用：逐块推送增量文本
async function zhou_chat_stream(zhou_messages, zhou_onChunk) {
  const zhou_res = await fetch(`${zhou_base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${zhou_key}` },
    body: JSON.stringify({ model: zhou_model, messages: zhou_messages, temperature: 0.7, max_tokens: 500, stream: true })
  });
  if (!zhou_res.ok) throw new Error('LLM HTTP ' + zhou_res.status + ' ' + (await zhou_res.text()).slice(0, 200));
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
      const zhou_dataStr = zhou_line.slice(5).trim();
      if (!zhou_dataStr || zhou_dataStr === '[DONE]') continue;
      try {
        const zhou_json = JSON.parse(zhou_dataStr);
        const zhou_delta = zhou_json.choices?.[0]?.delta?.content;
        if (zhou_delta) zhou_onChunk(zhou_delta);
      } catch (e) { /* 忽略解析失败的数据块 */ }
    }
  }
}

module.exports = { zhou_chat_text, zhou_chat_stream, zhou_model };
