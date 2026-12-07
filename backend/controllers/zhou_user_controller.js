/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 用户注册/登录/资料 控制器
 */
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { zhou_query, zhou_one, zhou_exec } = require('../models/zhou_model');
const { zhou_ok, zhou_fail } = require('../middleware/zhou_response');
const { zhou_secret } = require('../middleware/zhou_auth');

const zhou_md5 = (s) => crypto.createHash('md5').update(s + 'zhou2026').digest('hex');

// POST /api/user/login { username, password }
async function zhou_login(req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) return zhou_fail(res, 400, '用户名或密码不能为空');
    const zhou_user = await zhou_one('SELECT * FROM zhou_user WHERE zhou_username=?', [username]);
    if (!zhou_user || zhou_user.zhou_password !== zhou_md5(password)) return zhou_fail(res, 401, '用户名或密码错误');
    const zhou_token = jwt.sign(
      { zhou_id: zhou_user.zhou_id, zhou_username: zhou_user.zhou_username, zhou_role: zhou_user.zhou_role },
      zhou_secret, { expiresIn: '7d' }
    );
    zhou_ok(res, {
      token: zhou_token,
      user: { id: zhou_user.zhou_id, username: zhou_user.zhou_username, nickname: zhou_user.zhou_nickname, role: zhou_user.zhou_role }
    }, '登录成功');
  } catch (e) { zhou_fail(res, 500, '登录失败：' + e.message); }
}

// POST /api/user/register { username, password, nickname, phone, email }
async function zhou_register(req, res) {
  try {
    const { username, password, nickname, phone, email } = req.body;
    if (!username || !password) return zhou_fail(res, 400, '用户名或密码不能为空');
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) return zhou_fail(res, 400, '用户名需为3-20位字母数字下划线');
    if (password.length < 6) return zhou_fail(res, 400, '密码至少6位');
    if (phone && !/^1[3-9]\d{9}$/.test(phone)) return zhou_fail(res, 400, '手机号格式不正确');
    if (email && !/^\S+@\S+\.\S+$/.test(email)) return zhou_fail(res, 400, '邮箱格式不正确');
    const zhou_exist = await zhou_one('SELECT zhou_id FROM zhou_user WHERE zhou_username=?', [username]);
    if (zhou_exist) return zhou_fail(res, 409, '用户名已存在');
    await zhou_exec('INSERT INTO zhou_user (zhou_username,zhou_password,zhou_nickname,zhou_phone,zhou_email) VALUES (?,?,?,?,?)',
      [username, zhou_md5(password), nickname || username, phone || '', email || '']);
    zhou_ok(res, {}, '注册成功');
  } catch (e) { zhou_fail(res, 500, '注册失败：' + e.message); }
}

// GET /api/user/profile (需登录)
async function zhou_profile(req, res) {
  try {
    const zhou_user = await zhou_one('SELECT zhou_id,zhou_username,zhou_nickname,zhou_phone,zhou_email,zhou_role,zhou_created_at FROM zhou_user WHERE zhou_id=?', [req.zhou_user.zhou_id]);
    if (!zhou_user) return zhou_fail(res, 404, '用户不存在');
    zhou_ok(res, { user: zhou_user });
  } catch (e) { zhou_fail(res, 500, '资料查询失败：' + e.message); }
}

// PUT /api/user/profile { nickname, phone, email }
async function zhou_profile_update(req, res) {
  try {
    const { nickname, phone, email } = req.body;
    if (phone && !/^1[3-9]\d{9}$/.test(phone)) return zhou_fail(res, 400, '手机号格式不正确');
    if (email && !/^\S+@\S+\.\S+$/.test(email)) return zhou_fail(res, 400, '邮箱格式不正确');
    await zhou_exec('UPDATE zhou_user SET zhou_nickname=?,zhou_phone=?,zhou_email=? WHERE zhou_id=?',
      [nickname || '', phone || '', email || '', req.zhou_user.zhou_id]);
    zhou_ok(res, {}, '保存成功');
  } catch (e) { zhou_fail(res, 500, '保存失败：' + e.message); }
}

module.exports = { zhou_login, zhou_register, zhou_profile, zhou_profile_update };
