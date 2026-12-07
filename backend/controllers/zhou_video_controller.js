/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 视频/分类/评论/收藏/历史 控制器（前台接口）
 */
const { zhou_query, zhou_one, zhou_exec, zhou_num } = require('../models/zhou_model');
const { zhou_ok, zhou_fail } = require('../middleware/zhou_response');

// 列表页字段（精简）：只返回卡片需要展示的内容
const zhou_list_fields = 'zhou_id,zhou_title,zhou_category_id,zhou_cover,zhou_desc,zhou_year,zhou_area,zhou_type,zhou_score,zhou_duration,zhou_views,zhou_is_vip,zhou_created_at';
// 详情页字段（完整）：比列表多出导演、主演、别名、语言、更新状态、追剧人数
const zhou_detail_fields = zhou_list_fields + ',zhou_director,zhou_actors,zhou_alias,zhou_language,zhou_status,zhou_want_count';

const zhou_shape = (v) => ({
  zhou_id: v.zhou_id,
  zhou_title: v.zhou_title,
  zhou_category_id: v.zhou_category_id,
  zhou_cover: v.zhou_cover,
  zhou_desc: v.zhou_desc,
  zhou_year: v.zhou_year,
  zhou_area: v.zhou_area,
  zhou_type: v.zhou_type,
  zhou_score: zhou_num(v.zhou_score),
  zhou_duration: v.zhou_duration,
  zhou_views: v.zhou_views,
  zhou_is_vip: v.zhou_is_vip,
  zhou_created_at: v.zhou_created_at,
  zhou_director: v.zhou_director,
  zhou_actors: v.zhou_actors,
  zhou_alias: v.zhou_alias,
  zhou_language: v.zhou_language,
  zhou_status: v.zhou_status,
  zhou_want_count: v.zhou_want_count,
  // 观看历史列表额外字段
  zhou_progress: v.zhou_progress,
  zhou_history_at: v.zhou_history_at
});

// GET /api/video/list?page=1&size=12&cate=&kw=
async function zhou_list(req, res) {
  try {
    const zhou_page = Math.max(1, parseInt(req.query.page) || 1);
    const zhou_size = Math.min(50, parseInt(req.query.size) || 12);
    const zhou_cate = parseInt(req.query.cate) || 0;
    const zhou_kw = (req.query.kw || '').trim();
    const zhou_where = [];
    const zhou_params = [];
    if (zhou_cate) { zhou_where.push('zhou_category_id = ?'); zhou_params.push(zhou_cate); }
    if (zhou_kw) { zhou_where.push('(zhou_title LIKE ? OR zhou_desc LIKE ? OR zhou_type LIKE ?)'); const k = `%${zhou_kw}%`; zhou_params.push(k, k, k); }
    const zhou_sqlWhere = zhou_where.length ? ' WHERE ' + zhou_where.join(' AND ') : '';
    const zhou_total = (await zhou_one(`SELECT COUNT(*) AS n FROM zhou_video${zhou_sqlWhere}`, zhou_params)).n;
    const zhou_rows = await zhou_query(`SELECT ${zhou_list_fields} FROM zhou_video${zhou_sqlWhere} ORDER BY zhou_views DESC LIMIT ? OFFSET ?`, [...zhou_params, zhou_size, (zhou_page - 1) * zhou_size]);
    zhou_ok(res, { list: zhou_rows.map(zhou_shape), total: zhou_total, page: zhou_page, size: zhou_size });
  } catch (e) { zhou_fail(res, 500, '列表查询失败：' + e.message); }
}

// GET /api/video/detail?id=1
async function zhou_detail(req, res) {
  try {
    const zhou_id = parseInt(req.query.id || req.params.id);
    if (!zhou_id) return zhou_fail(res, 400, '缺少 id 参数');
    const zhou_row = await zhou_one(`SELECT ${zhou_detail_fields} FROM zhou_video WHERE zhou_id = ?`, [zhou_id]);
    if (!zhou_row) return zhou_fail(res, 404, '视频不存在');
    await zhou_exec('UPDATE zhou_video SET zhou_views = zhou_views + 1 WHERE zhou_id = ?', [zhou_id]);
    const zhou_related = await zhou_query(`SELECT ${zhou_list_fields} FROM zhou_video WHERE zhou_category_id = ? AND zhou_id != ? ORDER BY zhou_views DESC LIMIT 4`, [zhou_row.zhou_category_id, zhou_id]);
    zhou_ok(res, { video: zhou_shape(zhou_row), related: zhou_related.map(zhou_shape) });
  } catch (e) { zhou_fail(res, 500, '详情查询失败：' + e.message); }
}

// GET /api/video/search?kw=xxx&page=1
async function zhou_search(req, res) {
  try {
    const zhou_kw = (req.query.kw || '').trim();
    if (!zhou_kw) return zhou_ok(res, { list: [], total: 0 });
    req.query.kw = zhou_kw;
    return zhou_list(req, res);
  } catch (e) { zhou_fail(res, 500, '搜索失败：' + e.message); }
}

// GET /api/category/list
async function zhou_category(req, res) {
  try {
    const zhou_rows = await zhou_query('SELECT zhou_id,zhou_name,zhou_en,zhou_icon,zhou_sort FROM zhou_category ORDER BY zhou_sort');
    zhou_ok(res, { list: zhou_rows });
  } catch (e) { zhou_fail(res, 500, '分类查询失败：' + e.message); }
}

// GET /api/home
async function zhou_home(req, res) {
  try {
    const zhou_cates = await zhou_query('SELECT zhou_id,zhou_name,zhou_en FROM zhou_category ORDER BY zhou_sort');
    const zhou_banner = await zhou_query(`SELECT ${zhou_list_fields} FROM zhou_video ORDER BY zhou_views DESC LIMIT 5`);
    const zhou_recommend = await zhou_query(`SELECT ${zhou_list_fields} FROM zhou_video ORDER BY zhou_score DESC, zhou_views DESC LIMIT 12`);
    zhou_ok(res, { categories: zhou_cates, banner: zhou_banner.map(zhou_shape), recommend: zhou_recommend.map(zhou_shape) });
  } catch (e) { zhou_fail(res, 500, '首页数据失败：' + e.message); }
}

// GET /api/comment/list?videoId=1
async function zhou_comment_list(req, res) {
  try {
    const zhou_vid = parseInt(req.query.videoId || req.query.video_id);
    if (!zhou_vid) return zhou_fail(res, 400, '缺少 videoId');
    const zhou_rows = await zhou_query(`SELECT c.zhou_id,c.zhou_content,c.zhou_created_at,u.zhou_nickname,u.zhou_id AS zhou_user_id
      FROM zhou_comment c JOIN zhou_user u ON c.zhou_user_id=u.zhou_id
      WHERE c.zhou_video_id=? ORDER BY c.zhou_created_at DESC`, [zhou_vid]);
    zhou_ok(res, { list: zhou_rows });
  } catch (e) { zhou_fail(res, 500, '评论查询失败：' + e.message); }
}

// POST /api/comment/add  { videoId, content }
async function zhou_comment_add(req, res) {
  try {
    const zhou_vid = parseInt(req.body.videoId || req.body.video_id);
    const zhou_content = (req.body.content || '').trim();
    if (!zhou_vid || !zhou_content) return zhou_fail(res, 400, '参数不完整');
    await zhou_exec('INSERT INTO zhou_comment (zhou_video_id,zhou_user_id,zhou_content) VALUES (?,?,?)', [zhou_vid, req.zhou_user.zhou_id, zhou_content]);
    zhou_ok(res, {}, '评论成功');
  } catch (e) { zhou_fail(res, 500, '评论失败：' + e.message); }
}

// GET /api/favorite/list  (需登录)
async function zhou_favorite_list(req, res) {
  try {
    // 返回与列表接口一致的卡片字段，避免前端渲染卡片时出现 undefined
    const zhou_rows = await zhou_query(`SELECT v.zhou_id,v.zhou_title,v.zhou_category_id,v.zhou_cover,v.zhou_desc,
      v.zhou_year,v.zhou_area,v.zhou_type,v.zhou_score,v.zhou_duration,v.zhou_views,v.zhou_is_vip,v.zhou_created_at
      FROM zhou_favorite f
      JOIN zhou_video v ON f.zhou_video_id=v.zhou_id WHERE f.zhou_user_id=? ORDER BY f.zhou_created_at DESC`, [req.zhou_user.zhou_id]);
    zhou_ok(res, { list: zhou_rows.map(zhou_shape) });
  } catch (e) { zhou_fail(res, 500, '收藏查询失败：' + e.message); }
}

// POST /api/favorite/toggle { videoId }
async function zhou_favorite_toggle(req, res) {
  try {
    const zhou_vid = parseInt(req.body.videoId || req.body.video_id);
    if (!zhou_vid) return zhou_fail(res, 400, '缺少 videoId');
    const zhou_exist = await zhou_one('SELECT zhou_id FROM zhou_favorite WHERE zhou_user_id=? AND zhou_video_id=?', [req.zhou_user.zhou_id, zhou_vid]);
    if (zhou_exist) {
      await zhou_exec('DELETE FROM zhou_favorite WHERE zhou_id=?', [zhou_exist.zhou_id]);
      return zhou_ok(res, { favorited: false }, '已取消收藏');
    }
    await zhou_exec('INSERT INTO zhou_favorite (zhou_user_id,zhou_video_id) VALUES (?,?)', [req.zhou_user.zhou_id, zhou_vid]);
    zhou_ok(res, { favorited: true }, '收藏成功');
  } catch (e) { zhou_fail(res, 500, '收藏操作失败：' + e.message); }
}

// GET /api/history/list (需登录)
async function zhou_history_list(req, res) {
  try {
    // 与列表接口一致的卡片字段 + 观看进度，保证进度条与卡片角标都有值
    const zhou_rows = await zhou_query(`SELECT v.zhou_id,v.zhou_title,v.zhou_category_id,v.zhou_cover,v.zhou_desc,
      v.zhou_year,v.zhou_area,v.zhou_type,v.zhou_score,v.zhou_duration,v.zhou_views,v.zhou_is_vip,v.zhou_created_at,
      h.zhou_progress,h.zhou_created_at AS zhou_history_at
      FROM zhou_history h JOIN zhou_video v ON h.zhou_video_id=v.zhou_id
      WHERE h.zhou_user_id=? ORDER BY h.zhou_created_at DESC LIMIT 20`, [req.zhou_user.zhou_id]);
    zhou_ok(res, { list: zhou_rows.map(zhou_shape) });
  } catch (e) { zhou_fail(res, 500, '历史查询失败：' + e.message); }
}

// POST /api/history/add { videoId, progress }
async function zhou_history_add(req, res) {
  try {
    const zhou_vid = parseInt(req.body.videoId || req.body.video_id);
    const zhou_progress = Math.min(100, Math.max(0, parseInt(req.body.progress) || 0));
    if (!zhou_vid) return zhou_fail(res, 400, '缺少 videoId');
    const zhou_exist = await zhou_one('SELECT zhou_id FROM zhou_history WHERE zhou_user_id=? AND zhou_video_id=?', [req.zhou_user.zhou_id, zhou_vid]);
    if (zhou_exist) await zhou_exec('UPDATE zhou_history SET zhou_progress=? WHERE zhou_id=?', [zhou_progress, zhou_exist.zhou_id]);
    else await zhou_exec('INSERT INTO zhou_history (zhou_user_id,zhou_video_id,zhou_progress) VALUES (?,?,?)', [req.zhou_user.zhou_id, zhou_vid, zhou_progress]);
    zhou_ok(res, {}, '记录成功');
  } catch (e) { zhou_fail(res, 500, '记录失败：' + e.message); }
}

module.exports = {
  zhou_list, zhou_detail, zhou_search, zhou_category, zhou_home,
  zhou_comment_list, zhou_comment_add,
  zhou_favorite_list, zhou_favorite_toggle,
  zhou_history_list, zhou_history_add
};
