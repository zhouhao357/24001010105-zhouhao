/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * AI 观影助手：SSE 流式接口
 */
const { zhou_one } = require('../models/zhou_model');
const { zhou_chat_stream, zhou_model } = require('../utils/zhou_llm');

// POST /api/ai/assistant  { videoId, question }
async function zhou_assistant(req, res) {
  const zhou_videoId = parseInt(req.body.videoId || req.body.video_id);
  const zhou_question = (req.body.question || '').trim() || '请用3句话总结这部剧的看点，并推荐2部相似作品';
  if (!zhou_videoId) return res.json({ code: 400, message: '缺少 videoId', data: null });

  let zhou_video;
  try {
    zhou_video = await zhou_one('SELECT zhou_title,zhou_desc,zhou_type,zhou_score,zhou_year,zhou_area FROM zhou_video WHERE zhou_id=?', [zhou_videoId]);
  } catch (e) { return res.json({ code: 500, message: e.message, data: null }); }
  if (!zhou_video) return res.json({ code: 404, message: '视频不存在', data: null });

  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  });
  const zhou_send = (zhou_payload) => res.write(`data: ${JSON.stringify(zhou_payload)}\n\n`);

  try {
    zhou_send({ code: 0, message: 'start', data: { model: zhou_model } });
    const zhou_messages = [
      { role: 'system', content: '你是「腾讯视频」的智能观影助手。根据提供的影片信息，用简洁中文回答用户问题。只基于给定资料回答，不编造不存在的影片或数据。回答不超过200字。' },
      { role: 'user', content: `影片信息：\n标题：${zhou_video.zhou_title}\n类型：${zhou_video.zhou_type}\n年份：${zhou_video.zhou_year}\n地区：${zhou_video.zhou_area}\n评分：${zhou_video.zhou_score}\n简介：${zhou_video.zhou_desc}\n\n用户问题：${zhou_question}` }
    ];
    await zhou_chat_stream(zhou_messages, (zhou_delta) => {
      zhou_send({ code: 0, message: 'chunk', data: { content: zhou_delta } });
    });
    zhou_send({ code: 0, message: 'done', data: {} });
  } catch (e) {
    zhou_send({ code: 500, message: 'AI 调用失败：' + e.message, data: {} });
  }
  res.end();
}

module.exports = { zhou_assistant };
