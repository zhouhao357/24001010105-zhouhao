/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * JWT 鉴权中间件：未登录返回 401
 */
const jwt = require('jsonwebtoken');
require('dotenv').config();
const { zhou_fail } = require('./zhou_response');

const zhou_secret = process.env.JWT_SECRET || 'zhou_tencent_video_2026';

function zhou_auth(req, res, next) {
  const zhou_header = req.headers.authorization || '';
  const zhou_token = zhou_header.startsWith('Bearer ') ? zhou_header.slice(7) : '';
  if (!zhou_token) return zhou_fail(res, 401, '未登录');
  try {
    req.zhou_user = jwt.verify(zhou_token, zhou_secret);
    next();
  } catch (e) {
    zhou_fail(res, 401, '登录已过期');
  }
}

function zhou_admin(req, res, next) {
  zhou_auth(req, res, () => {
    if (req.zhou_user.zhou_role !== 'admin') return zhou_fail(res, 403, '无管理员权限');
    next();
  });
}

module.exports = { zhou_auth, zhou_admin, zhou_secret };
