/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 服务入口：Express + 静态托管 frontend/ + /api/ 接口
 */
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const zhou_app = express();
const zhou_routes = require('./routes/zhou_index');

zhou_app.use(cors());
zhou_app.use(express.json({ limit: '1mb' }));
zhou_app.use(express.urlencoded({ extended: true }));

// 请求日志
zhou_app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next();
});

zhou_app.use('/api', zhou_routes);

// 静态托管前端（前台 + 后台）
zhou_app.use(express.static(path.join(__dirname, '..', 'frontend')));

const zhou_port = Number(process.env.PORT || 8105);
zhou_app.listen(zhou_port, () => console.log(`SERVER_OK http://127.0.0.1:${zhou_port}`));
