/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 路由汇总（全部 /api/ 前缀）
 */
const express = require('express');
const zhou_router = express.Router();

const zhou_video = require('../controllers/zhou_video_controller');
const zhou_user = require('../controllers/zhou_user_controller');
const zhou_admin = require('../controllers/zhou_admin_controller');
const zhou_ai = require('../controllers/zhou_ai_controller');
const { zhou_auth, zhou_admin: zhou_adminGuard } = require('../middleware/zhou_auth');

// ===== 前台公开接口 =====
zhou_router.get('/home', zhou_video.zhou_home);
zhou_router.get('/category/list', zhou_video.zhou_category);
zhou_router.get('/video/list', zhou_video.zhou_list);
zhou_router.get('/video/detail/:id?', zhou_video.zhou_detail);
zhou_router.get('/video/search', zhou_video.zhou_search);
zhou_router.post('/user/login', zhou_user.zhou_login);
zhou_router.post('/user/register', zhou_user.zhou_register);
zhou_router.get('/comment/list', zhou_video.zhou_comment_list);

// ===== 需登录接口 =====
zhou_router.get('/user/profile', zhou_auth, zhou_user.zhou_profile);
zhou_router.put('/user/profile', zhou_auth, zhou_user.zhou_profile_update);
zhou_router.post('/comment/add', zhou_auth, zhou_video.zhou_comment_add);
zhou_router.get('/favorite/list', zhou_auth, zhou_video.zhou_favorite_list);
zhou_router.post('/favorite/toggle', zhou_auth, zhou_video.zhou_favorite_toggle);
zhou_router.get('/history/list', zhou_auth, zhou_video.zhou_history_list);
zhou_router.post('/history/add', zhou_auth, zhou_video.zhou_history_add);
zhou_router.post('/ai/assistant', zhou_auth, zhou_ai.zhou_assistant);

// ===== 后台管理接口（admin 鉴权） =====
zhou_router.get('/admin/stat/overview', zhou_adminGuard, zhou_admin.zhou_stat_overview);
zhou_router.get('/admin/video/list', zhou_adminGuard, zhou_admin.zhou_video_list);
zhou_router.post('/admin/video/add', zhou_adminGuard, zhou_admin.zhou_video_add);
zhou_router.put('/admin/video/:id', zhou_adminGuard, zhou_admin.zhou_video_update);
zhou_router.delete('/admin/video/:id', zhou_adminGuard, zhou_admin.zhou_video_delete);
zhou_router.get('/admin/category/list', zhou_adminGuard, zhou_admin.zhou_category_list);
zhou_router.post('/admin/category/add', zhou_adminGuard, zhou_admin.zhou_category_add);
zhou_router.put('/admin/category/:id', zhou_adminGuard, zhou_admin.zhou_category_update);
zhou_router.delete('/admin/category/:id', zhou_adminGuard, zhou_admin.zhou_category_delete);
zhou_router.get('/admin/user/list', zhou_adminGuard, zhou_admin.zhou_user_list);
zhou_router.post('/admin/user/add', zhou_adminGuard, zhou_admin.zhou_user_add);
zhou_router.put('/admin/user/:id', zhou_adminGuard, zhou_admin.zhou_user_update);
zhou_router.delete('/admin/user/:id', zhou_adminGuard, zhou_admin.zhou_user_delete);

module.exports = zhou_router;
