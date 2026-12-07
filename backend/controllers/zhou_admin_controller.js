/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 后台管理控制器：视频/分类/用户 CRUD + 搜索 + 分页 + 仪表盘统计
 */
const { zhou_query, zhou_one, zhou_exec } = require('../models/zhou_model');
const { zhou_ok, zhou_fail } = require('../middleware/zhou_response');

// ============ 视频管理 ============
async function zhou_video_list(req, res) {
  try {
    const zhou_page = Math.max(1, parseInt(req.query.page) || 1);
    const zhou_size = Math.min(50, parseInt(req.query.size) || 10);
    const zhou_kw = (req.query.kw || '').trim();
    const zhou_where = zhou_kw ? ' WHERE zhou_title LIKE ?' : '';
    const zhou_params = zhou_kw ? [`%${zhou_kw}%`] : [];
    const zhou_total = (await zhou_one(`SELECT COUNT(*) n FROM zhou_video${zhou_where}`, zhou_params)).n;
    const zhou_rows = await zhou_query(`SELECT * FROM zhou_video${zhou_where} ORDER BY zhou_id DESC LIMIT ? OFFSET ?`, [...zhou_params, zhou_size, (zhou_page - 1) * zhou_size]);
    zhou_ok(res, { list: zhou_rows, total: zhou_total, page: zhou_page, size: zhou_size });
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_video_add(req, res) {
  try {
    const b = req.body;
    if (!b.zhou_title || !b.zhou_category_id) return zhou_fail(res, 400, '标题和栏目必填');
    await zhou_exec(`INSERT INTO zhou_video (zhou_title,zhou_category_id,zhou_cover,zhou_desc,zhou_year,zhou_area,zhou_type,zhou_score,zhou_duration,zhou_views,zhou_is_vip)
      VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [b.zhou_title, b.zhou_category_id, b.zhou_cover || '/images/cover-default.jpg', b.zhou_desc || '', b.zhou_year || 2026, b.zhou_area || '中国大陆', b.zhou_type || '剧情', Number(b.zhou_score) || 0, b.zhou_duration || '共1集', Number(b.zhou_views) || 0, Number(b.zhou_is_vip) || 0]);
    zhou_ok(res, {}, '新增成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_video_update(req, res) {
  try {
    const id = parseInt(req.params.id);
    const b = req.body;
    if (!id) return zhou_fail(res, 400, '缺少 id');
    await zhou_exec(`UPDATE zhou_video SET zhou_title=?,zhou_category_id=?,zhou_cover=?,zhou_desc=?,zhou_year=?,zhou_area=?,zhou_type=?,zhou_score=?,zhou_duration=?,zhou_views=?,zhou_is_vip=? WHERE zhou_id=?`,
      [b.zhou_title, b.zhou_category_id, b.zhou_cover, b.zhou_desc, b.zhou_year, b.zhou_area, b.zhou_type, Number(b.zhou_score) || 0, b.zhou_duration, Number(b.zhou_views) || 0, Number(b.zhou_is_vip) || 0, id]);
    zhou_ok(res, {}, '修改成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_video_delete(req, res) {
  try {
    const id = parseInt(req.params.id);
    await zhou_exec('DELETE FROM zhou_video WHERE zhou_id=?', [id]);
    zhou_ok(res, {}, '删除成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

// ============ 分类管理 ============
async function zhou_category_list(req, res) {
  try {
    const zhou_page = Math.max(1, parseInt(req.query.page) || 1);
    const zhou_size = Math.min(50, parseInt(req.query.size) || 10);
    const zhou_kw = (req.query.kw || '').trim();
    const zhou_where = zhou_kw ? ' WHERE zhou_name LIKE ?' : '';
    const zhou_params = zhou_kw ? [`%${zhou_kw}%`] : [];
    const zhou_total = (await zhou_one(`SELECT COUNT(*) n FROM zhou_category${zhou_where}`, zhou_params)).n;
    const zhou_rows = await zhou_query(`SELECT * FROM zhou_category${zhou_where} ORDER BY zhou_sort LIMIT ? OFFSET ?`, [...zhou_params, zhou_size, (zhou_page - 1) * zhou_size]);
    zhou_ok(res, { list: zhou_rows, total: zhou_total, page: zhou_page, size: zhou_size });
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_category_add(req, res) {
  try {
    const b = req.body;
    if (!b.zhou_name) return zhou_fail(res, 400, '名称必填');
    await zhou_exec('INSERT INTO zhou_category (zhou_name,zhou_en,zhou_icon,zhou_sort) VALUES (?,?,?,?)',
      [b.zhou_name, b.zhou_en || '', b.zhou_icon || 'icon-tv', Number(b.zhou_sort) || 0]);
    zhou_ok(res, {}, '新增成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_category_update(req, res) {
  try {
    const b = req.body;
    await zhou_exec('UPDATE zhou_category SET zhou_name=?,zhou_en=?,zhou_icon=?,zhou_sort=? WHERE zhou_id=?',
      [b.zhou_name, b.zhou_en, b.zhou_icon, Number(b.zhou_sort) || 0, parseInt(req.params.id)]);
    zhou_ok(res, {}, '修改成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_category_delete(req, res) {
  try {
    await zhou_exec('DELETE FROM zhou_category WHERE zhou_id=?', [parseInt(req.params.id)]);
    zhou_ok(res, {}, '删除成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

// ============ 用户管理 ============
const crypto = require('crypto');
const zhou_md5 = (s) => crypto.createHash('md5').update(s + 'zhou2026').digest('hex');

async function zhou_user_list(req, res) {
  try {
    const zhou_page = Math.max(1, parseInt(req.query.page) || 1);
    const zhou_size = Math.min(50, parseInt(req.query.size) || 10);
    const zhou_kw = (req.query.kw || '').trim();
    const zhou_where = zhou_kw ? ' WHERE zhou_username LIKE ? OR zhou_nickname LIKE ?' : '';
    const zhou_params = zhou_kw ? [`%${zhou_kw}%`, `%${zhou_kw}%`] : [];
    const zhou_total = (await zhou_one(`SELECT COUNT(*) n FROM zhou_user${zhou_where}`, zhou_params)).n;
    const zhou_rows = await zhou_query(`SELECT zhou_id,zhou_username,zhou_nickname,zhou_phone,zhou_email,zhou_role,zhou_created_at FROM zhou_user${zhou_where} ORDER BY zhou_id DESC LIMIT ? OFFSET ?`, [...zhou_params, zhou_size, (zhou_page - 1) * zhou_size]);
    zhou_ok(res, { list: zhou_rows, total: zhou_total, page: zhou_page, size: zhou_size });
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_user_add(req, res) {
  try {
    const b = req.body;
    if (!b.zhou_username || !b.zhou_password) return zhou_fail(res, 400, '用户名和密码必填');
    const zhou_exist = await zhou_one('SELECT zhou_id FROM zhou_user WHERE zhou_username=?', [b.zhou_username]);
    if (zhou_exist) return zhou_fail(res, 409, '用户名已存在');
    await zhou_exec('INSERT INTO zhou_user (zhou_username,zhou_password,zhou_nickname,zhou_phone,zhou_email,zhou_role) VALUES (?,?,?,?,?,?)',
      [b.zhou_username, zhou_md5(b.zhou_password), b.zhou_nickname || b.zhou_username, b.zhou_phone || '', b.zhou_email || '', b.zhou_role || 'user']);
    zhou_ok(res, {}, '新增成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_user_update(req, res) {
  try {
    const b = req.body;
    if (b.zhou_password) {
      await zhou_exec('UPDATE zhou_user SET zhou_nickname=?,zhou_phone=?,zhou_email=?,zhou_role=?,zhou_password=? WHERE zhou_id=?',
        [b.zhou_nickname, b.zhou_phone, b.zhou_email, b.zhou_role, zhou_md5(b.zhou_password), parseInt(req.params.id)]);
    } else {
      await zhou_exec('UPDATE zhou_user SET zhou_nickname=?,zhou_phone=?,zhou_email=?,zhou_role=? WHERE zhou_id=?',
        [b.zhou_nickname, b.zhou_phone, b.zhou_email, b.zhou_role, parseInt(req.params.id)]);
    }
    zhou_ok(res, {}, '修改成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

async function zhou_user_delete(req, res) {
  try {
    await zhou_exec('DELETE FROM zhou_user WHERE zhou_id=?', [parseInt(req.params.id)]);
    zhou_ok(res, {}, '删除成功');
  } catch (e) { zhou_fail(res, 500, e.message); }
}

// ============ 仪表盘统计 ============
async function zhou_stat_overview(req, res) {
  try {
    const zhou_video_count = (await zhou_one('SELECT COUNT(*) n FROM zhou_video')).n;
    const zhou_user_count = (await zhou_one('SELECT COUNT(*) n FROM zhou_user')).n;
    const zhou_comment_count = (await zhou_one('SELECT COUNT(*) n FROM zhou_comment')).n;
    const zhou_favorite_count = (await zhou_one('SELECT COUNT(*) n FROM zhou_favorite')).n;
    const zhou_by_cate = await zhou_query(`SELECT c.zhou_name AS name, COUNT(v.zhou_id) AS value FROM zhou_category c
      LEFT JOIN zhou_video v ON c.zhou_id=v.zhou_category_id GROUP BY c.zhou_id,c.zhou_name ORDER BY c.zhou_sort`);
    const zhou_top = await zhou_query('SELECT zhou_title AS name, zhou_views AS value FROM zhou_video ORDER BY zhou_views DESC LIMIT 6');
    const zhou_trend = await zhou_query(`SELECT day, value FROM (
        SELECT DATE_FORMAT(zhou_created_at,'%m-%d') AS day, DATE(zhou_created_at) AS zhou_date, COUNT(*) AS value
        FROM zhou_video GROUP BY DATE(zhou_created_at), DATE_FORMAT(zhou_created_at,'%m-%d')
      ) AS zhou_t ORDER BY zhou_date DESC LIMIT 7`);
    zhou_ok(res, {
      cards: { video: zhou_video_count, user: zhou_user_count, comment: zhou_comment_count, favorite: zhou_favorite_count },
      byCategory: zhou_by_cate,
      topVideos: zhou_top,
      trend: zhou_trend.reverse()
    });
  } catch (e) { zhou_fail(res, 500, e.message); }
}

module.exports = {
  zhou_video_list, zhou_video_add, zhou_video_update, zhou_video_delete,
  zhou_category_list, zhou_category_add, zhou_category_update, zhou_category_delete,
  zhou_user_list, zhou_user_add, zhou_user_update, zhou_user_delete,
  zhou_stat_overview
};
