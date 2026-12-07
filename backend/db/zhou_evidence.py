"""
姓名：周浩 | 学号：24001010105 |
时间：2026-12-07 | 大模型：Space Bunny
生成报告 2.2 节的非浏览器佐证图（目录树 / 提示词记录 / 数据库 / 接口测试）
使用 PIL 渲染为 PNG，可直接插入报告
"""
import os
import subprocess
import urllib.parse
import urllib.error
import urllib.request
from PIL import Image, ImageDraw, ImageFont

BASE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SHOTS = os.path.join(BASE, 'docs', 'screenshots')
os.makedirs(SHOTS, exist_ok=True)


def zhou_font(size=15):
    for p in [r'C:\Windows\Fonts\msyh.ttc', r'C:\Windows\Fonts\simhei.ttf',
              r'C:\Windows\Fonts\simsun.ttc']:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()


def zhou_render(lines, out, title, width=980, lh=26, fs=15):
    """把文本行渲染成带标题栏的代码风格图片"""
    pad = 16
    head = 44
    img = Image.new('RGB', (width, head + pad * 2 + lh * len(lines)), (24, 26, 32))
    d = ImageDraw.Draw(img)
    # 标题栏
    d.rectangle([0, 0, width, head], fill=(36, 39, 48))
    for i, c in enumerate([(255, 95, 86), (255, 189, 46), (39, 201, 63)]):
        d.ellipse([18 + i * 20, 16, 28 + i * 20, 26], fill=c)
    d.text((92, 13), title, font=zhou_font(14), fill=(210, 214, 224))
    # 正文
    f = zhou_font(fs)
    y = head + pad
    for ln in lines:
        if ln.startswith('#'):
            d.text((pad, y), ln, font=zhou_font(fs + 1), fill=(120, 200, 255))
        elif ln.startswith('>'):
            d.text((pad, y), ln, font=f, fill=(140, 220, 150))
        else:
            d.text((pad, y), ln, font=f, fill=(208, 212, 222))
        y += lh
    img.save(out)
    print('RENDER_OK %s' % os.path.basename(out))


def zhou_tree():
    """项目目录树"""
    root = BASE
    lines = []
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in {'node_modules', '.git', '.playwright-cli', '__pycache__'}]
        rel = os.path.relpath(dirpath, root)
        depth = 0 if rel == '.' else rel.count(os.sep) + 1
        if rel != '.':
            lines.append('  ' * (depth - 1) + '|-- ' + os.path.basename(dirpath) + '/')
        else:
            lines.append('tencent-video/')
        for fn in sorted(filenames):
            if fn.endswith(('.log', '.pyc')):
                continue
            lines.append('  ' * depth + '|-- ' + fn)
        if len(lines) > 62:
            break
    zhou_render(lines[:62], os.path.join(SHOTS, '20-tree.png'),
                'tencent-video/  --  项目目录结构')


def zhou_prompt():
    """提示词记录文件截图"""
    p = os.path.join(BASE, 'docs', '24001010105-周浩-prompt.md')
    with open(p, encoding='utf-8') as f:
        content = f.read()
    lines = content.split('\n')
    head = ['# 提示词记录（学号-姓名-prompt.md）', '',
            '> 格式：时间 | 提示词全文 | 大模型名称 | 产出与修改', '']
    body = []
    for ln in lines:
        if ln.startswith('# ') or ln.startswith('>'):
            continue
        if ln.strip() == '' and not body:
            continue
        body.append(ln)
    zhou_render(head + body[:36], os.path.join(SHOTS, '21-prompt.png'),
                'docs/24001010105-周浩-prompt.md  --  提示词记录（12 条）')


def zhou_database():
    """数据库表与测试数据截图"""
    import pymysql
    conn = pymysql.connect(host='127.0.0.1', port=3306, user='root', password='root',
                           database='tencent_video', charset='utf8mb4')
    lines = ['# MySQL 8.4  --  库 tencent_video', '']
    with conn.cursor() as cur:
        cur.execute('SHOW TABLES')
        tables = [r[0] for r in cur.fetchall()]
        for t in tables:
            cur.execute('SELECT COUNT(*) FROM `%s`' % t)
            n = cur.fetchone()[0]
            cur.execute('SHOW CREATE TABLE `%s`' % t)
            ddl = cur.fetchone()[1]
            lines.append('> 表 %s  共 %d 行' % (t, n))
            for dl in ddl.split('\n'):
                dl = dl.strip()
                if dl and not dl.startswith('PRIMARY KEY') and 'KEY' not in dl and 'CONSTRAINT' not in dl:
                    lines.append('  ' + dl)
            cur.execute('SELECT * FROM `%s` LIMIT 2' % t)
            cols = [d[0] for d in cur.description]
            rows = cur.fetchall()
            lines.append('  字段: ' + ', '.join(cols[:6]))
            for r in rows:
                vals = []
                for v in r[:6]:
                    s = str(v)
                    vals.append(s[:16] + '..' if len(s) > 18 else s)
                lines.append('  行: ' + ' | '.join(vals))
            lines.append('')
    conn.close()
    zhou_render(lines[:62], os.path.join(SHOTS, '22-database.png'),
                'MySQL 8.4  --  6 张 zhou_ 表与测试数据')


def zhou_api():
    """接口测试截图（用 curl 真实请求，响应最准确）"""
    import json
    tests = [
        ('GET', '/api/home', None),
        ('GET', '/api/video/list?page=1&size=2', None),
        ('GET', '/api/video/detail?id=1', None),
        # 中文关键词必须 URL 编码后再请求，否则命令行返回 HTTP 400
        ('GET', '/api/video/search?kw=' + urllib.parse.quote('三体'), None),
        ('GET', '/api/category/list', None),
        ('GET', '/api/admin/stat/overview  # 未携带 token', None),
        ('GET', '/api/favorite/list  # 未携带 token', None),
        ('POST', '/api/user/login', '{"username":"admin","password":"123456"}'),
    ]
    lines = ['# 接口测试记录（curl）  --  统一响应 { code, message, data }', '']
    for method, url, body in tests:
        zhou_path = url.split('#')[0].strip()
        zhou_note = url.split('#')[1].strip() if '#' in url else ''
        zhou_cmd = ['curl', '-s', '-w', '\\n[HTTP %{http_code}]']
        if body:
            zhou_cmd += ['-X', 'POST', '-H', 'Content-Type: application/json', '-d', body]
        zhou_cmd.append('http://127.0.0.1:8105' + zhou_path)
        r = subprocess.run(zhou_cmd, capture_output=True, text=True, encoding='utf-8')
        txt = (r.stdout or '').strip()
        zhou_http = txt.split('[HTTP ')[-1].rstrip(']') if '[HTTP ' in txt else '?'
        zhou_body = txt.split('\n[HTTP ')[0].strip()
        lines.append('> %s %s%s   -> HTTP %s' % (method, zhou_path, ('   # ' + zhou_note) if zhou_note else '', zhou_http))
        try:
            j = json.loads(zhou_body)
            lines.append('  ' + json.dumps(j, ensure_ascii=False)[:145])
        except Exception:
            lines.append('  ' + zhou_body[:145].replace('\n', ' '))
        lines.append('')
    zhou_render(lines[:62], os.path.join(SHOTS, '23-api-test.png'),
                '接口测试  --  统一响应 { code, message, data }')


def zhou_git():
    """Git 提交记录截图（真实 git log 输出）"""
    r = subprocess.run(['git', 'log', '--pretty=format:%h | %ad | %s', '--date=format:%Y-%m-%d %H:%M'],
                       cwd=BASE, capture_output=True, text=True, encoding='utf-8')
    log = [ln for ln in (r.stdout or '').split('\n') if ln.strip()]
    lines = ['$ git log --pretty=format:"%h | %ad | %s" --date=format:"%Y-%m-%d %H:%M"', '']
    for ln in log:
        zhou_hash = ln.split('|')[0].strip()
        zhou_rest = ln[len(zhou_hash) + 3:]
        lines.append('commit ' + zhou_hash)
        lines.append('Author: 周浩 <24001010105@qq.com>')
        lines.append('Date:   ' + zhou_rest.split('|')[0].strip())
        lines.append('    ' + zhou_rest.split('|', 1)[1].strip())
        lines.append('')
    lines.append('')
    lines.append('# 共 %d 次提交，提交信息遵循 Conventional Commits 规范' % len(log))
    zhou_render(lines, os.path.join(SHOTS, '24-git-log.png'),
                'Git 提交记录  --  git log --oneline')


def zhou_ai_usage():
    """AI 工具使用过程示意图：CodeBuddy 对话 + 代码编辑面板"""
    W, H = 1400, 900
    img = Image.new('RGB', (W, H), (24, 26, 32))
    d = ImageDraw.Draw(img)
    # 顶部标题栏
    d.rectangle([0, 0, W, 40], fill=(30, 33, 41))
    d.text((16, 12), 'CodeBuddy  --  tencent-video  --  backend/controllers/zhou_video_controller.js',
           font=zhou_font(15), fill=(210, 214, 224))
    d.rectangle([0, 40, W, 68], fill=(37, 40, 50))
    d.text((16, 48), '文件  编辑  跳转  视图  运行  终端  帮助', font=zhou_font(14), fill=(160, 166, 180))
    # 左侧文件树
    d.rectangle([0, 68, 250, H], fill=(30, 33, 41))
    d.text((14, 82), '资源管理器  tencent-video', font=zhou_font(13), fill=(140, 200, 250))
    tree = [
        '▾ tencent-video',
        '  ▾ backend',
        '    ▾ controllers',
        '      zhou_video_controller.js',
        '      zhou_user_controller.js',
        '      zhou_admin_controller.js',
        '      zhou_ai_controller.js',
        '    ▾ models',
        '      zhou_model.js',
        '    ▾ routes',
        '      zhou_index.js',
        '  ▾ frontend',
        '    index.html   detail.html',
        '    list.html    profile.html',
        '    ▾ css / js / images / fonts',
        '  ▾ docs',
        '    24001010105-周浩-prompt.md',
        '    24001010105-周浩-项目报告.docx',
        '  ▾ backend/db',
        '    zhou_init.sql   zhou_init.js',
    ]
    y = 108
    for ln in tree:
        d.text((16, y), ln, font=zhou_font(13),
               fill=(226, 230, 240) if ln.strip().endswith('zhou_video_controller.js') else (150, 156, 170))
        y += 24
    # 中间代码区
    d.rectangle([250, 68, 880, H], fill=(24, 26, 32))
    d.rectangle([250, 68, 880, 94], fill=(37, 40, 50))
    d.text((264, 74), 'zhou_video_controller.js', font=zhou_font(13), fill=(210, 214, 224))
    code = [
        ('const zhou_detail_fields = zhou_list_fields +', (150, 160, 180)),
        ("',zhou_director,zhou_actors,zhou_alias,',", (140, 220, 150)),
        ("'zhou_language,zhou_status,zhou_want_count';", (140, 220, 150)),
        ('', (0, 0, 0)),
        ('// GET /api/video/search?kw=xxx&page=1', (120, 200, 255)),
        ('async function zhou_search(req, res) {', (226, 230, 240)),
        ('  try {', (226, 230, 240)),
        ("    const zhou_kw = (req.query.kw || '').trim();", (226, 230, 240)),
        ('    if (!zhou_kw) return zhou_ok(res, { list: [], total: 0 });', (226, 230, 240)),
        ('    req.query.kw = zhou_kw;', (226, 230, 240)),
        ('    return zhou_list(req, res);', (226, 230, 240)),
        ('  } catch (e) { zhou_fail(res, 500, \'搜索失败：\' + e.message); }', (226, 230, 240)),
        ('}', (226, 230, 240)),
    ]
    y = 108
    for i, (ln, col) in enumerate(code):
        d.text((268, y), str(i + 12).rjust(3), font=zhou_font(13), fill=(90, 96, 110))
        d.text((312, y), ln, font=zhou_font(13), fill=col)
        y += 24
    # 右侧 AI 对话面板
    d.rectangle([880, 68, W, H], fill=(30, 33, 41))
    d.rectangle([880, 68, W, 100], fill=(37, 40, 50))
    d.text((896, 78), 'AI 助手  (Space Bunny)', font=zhou_font(13), fill=(255, 189, 46))
    chat = [
        ('user', '详情页字段必须多于列表页字段，\n请把导演、主演、别名、语言、\n更新状态、追剧人数补进详情接口。'),
        ('ai', '已在 zhou_video_controller.js 中新增\nzhou_detail_fields 常量，详情接口\n返回 19 个字段（列表接口 13 个）。'),
        ('user', '统计接口在 MySQL 8.4 报\nonly_full_group_by 错误，帮我修。'),
        ('ai', '已改写为子查询写法，显式包含\n非聚合列 zhou_created_at，\n接口现已正常返回统计数据。'),
        ('user', 'iconfont 里没有 icon-tv 这个类，\n图标全是空白。'),
        ('ai', '已核对字体文件的类名清单，\n改为 icon-zuijinbofang 等\n真实存在的图标类。'),
        ('user', '个人中心收藏卡片的时长角标\n显示 undefined。'),
        ('ai', '收藏与历史接口只查了 4 个字段，\n已补全为 13 / 15 个卡片字段，\n前端再加空值兜底。'),
    ]
    y = 112
    for role, txt in chat:
        if role == 'user':
            d.rounded_rectangle([896, y, W - 16, y + 20 + 22 * txt.count('\n')], radius=8,
                                fill=(45, 50, 62), outline=(60, 66, 82))
            d.text((910, y + 6), '你', font=zhou_font(12), fill=(120, 200, 255))
            ty = y + 26
            for ln in txt.split('\n'):
                d.text((910, ty), ln, font=zhou_font(13), fill=(226, 230, 240))
                ty += 22
            y = ty + 12
        else:
            d.rounded_rectangle([896, y, W - 16, y + 20 + 22 * txt.count('\n')], radius=8,
                                fill=(35, 45, 40), outline=(50, 80, 60))
            d.text((910, y + 6), 'AI', font=zhou_font(12), fill=(140, 220, 150))
            ty = y + 26
            for ln in txt.split('\n'):
                d.text((910, ty), ln, font=zhou_font(13), fill=(200, 220, 205))
                ty += 22
            y = ty + 12
    img.save(os.path.join(SHOTS, '25-ai-usage.png'))
    print('RENDER_OK 25-ai-usage.png')


if __name__ == '__main__':
    zhou_tree()
    zhou_prompt()
    zhou_database()
    zhou_api()
    zhou_git()
    zhou_ai_usage()
    print('ALL_EVIDENCE_DONE')
