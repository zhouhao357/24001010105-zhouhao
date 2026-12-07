/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 数据库初始化：建表 + 测试数据（腾讯视频仿站）
 */
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const zhou_sql = fs.readFileSync(path.join(__dirname, 'zhou_init.sql'), 'utf8');

(async () => {
  const zhou_conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root'
  });
  await zhou_conn.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'tencent_video'}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await zhou_conn.query(`USE \`${process.env.DB_NAME || 'tencent_video'}\``);
  // 逐条执行（mysql2 不允许多语句）
  // 先剥离所有注释（/* */ 块注释与 -- 行注释），再按分号切分语句
  const zhou_statements = zhou_sql
    .replace(/\/\*[\s\S]*?\*\//g, '')      // 去掉块注释
    .split('\n')
    .filter(line => !line.trim().startsWith('--'))  // 去掉整行注释
    .join('\n')
    .split(';')
    .map(s => s.trim())
    .filter(Boolean);
  for (const zhou_stmt of zhou_statements) {
    await zhou_conn.query(zhou_stmt);
  }
  console.log('DATABASE_INIT_OK: 6 tables + test data');
  await zhou_conn.end();
})().catch(e => { console.error('DATABASE_INIT_FAIL:', e.message); process.exit(1); });
