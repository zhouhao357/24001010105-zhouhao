/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 统一响应格式 { code, message, data }
 */
const zhou_ok = (res, data = {}, message = 'ok') => res.json({ code: 0, message, data });
const zhou_fail = (res, code = 1, message = '失败', data = null) => res.json({ code, message, data });

module.exports = { zhou_ok, zhou_fail };
