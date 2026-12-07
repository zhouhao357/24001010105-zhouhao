"""
姓名：周浩 | 学号：24001010105 |
时间：2026-12-07 | 大模型：Space Bunny
生成数据库导出文件（docs/24001010105-周浩.sql）
"""
import os
import pymysql

BASE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(BASE, 'docs', '24001010105-周浩.sql')
TABLES = ['category', 'video', 'user', 'comment', 'favorite', 'history']


def zhou_quote(v):
    if v is None:
        return 'NULL'
    if isinstance(v, (int, float)):
        return str(v)
    s = str(v).replace('\\', '\\\\').replace("'", "''")
    return "'" + s + "'"


def main():
    conn = pymysql.connect(host='127.0.0.1', port=3306, user='root', password='root',
                           database='tencent_video', charset='utf8mb4')
    out = []
    out.append('-- 腾讯视频的模仿与制作 · 数据库导出文件')
    out.append('-- 姓名：周浩 | 学号：24001010105 | 时间：2026-12-07')
    out.append('-- 数据库：MySQL 8.4 / 库名 tencent_video / 6 张 zhou_ 表 / 每表不少于 8 条测试数据')
    out.append('-- 导入方式：mysql -u root -p < 24001010105-周浩.sql')
    out.append('')
    out.append('CREATE DATABASE IF NOT EXISTS `tencent_video` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;')
    out.append('USE `tencent_video`;')
    out.append('')
    with conn.cursor() as cur:
        for t in TABLES:
            cur.execute('SHOW CREATE TABLE `zhou_%s`' % t)
            ddl = cur.fetchone()[1]
            out.append('-- ----------------------------')
            out.append('-- 表结构 zhou_%s' % t)
            out.append('-- ----------------------------')
            out.append('DROP TABLE IF EXISTS `zhou_%s`;' % t)
            out.append(ddl + ';')
            out.append('')
            cur.execute('SELECT * FROM `zhou_%s`' % t)
            rows = cur.fetchall()
            if rows:
                out.append('INSERT INTO `zhou_%s` VALUES' % t)
                vals = []
                for r in rows:
                    vals.append('(' + ','.join(zhou_quote(x) for x in r) + ')')
                out.append(',\n'.join(vals) + ';')
                out.append('')
    conn.close()
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))
    print('SQL_EXPORT_OK lines=%d size=%d' % (len(out), os.path.getsize(OUT)))


if __name__ == '__main__':
    main()
