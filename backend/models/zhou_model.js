/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 通用数据访问层
 */
const zhou_db = require('../db/zhou_db');

// DECIMAL 返回字符串需转 Number
const zhou_num = (v) => Number(v || 0);

async function zhou_query(sql, params = []) {
  const [rows] = await zhou_db.query(sql, params);
  return rows;
}

async function zhou_one(sql, params = []) {
  const [rows] = await zhou_db.query(sql, params);
  return rows[0] || null;
}

async function zhou_exec(sql, params = []) {
  const [result] = await zhou_db.query(sql, params);
  return result;
}

module.exports = { zhou_query, zhou_one, zhou_exec, zhou_num };
