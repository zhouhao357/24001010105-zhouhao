"""
姓名：周浩 | 学号：24001010105 |
时间：2026-12-07 | 大模型：Space Bunny
把项目同步到交付目录并打包为 zip（排除 node_modules / .git / .env / 预览临时文件）
"""
import os
import shutil
import zipfile

BASE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DELIVER = r'C:\Users\zhoua\Desktop\高级网页大作业'
INNER = os.path.join(DELIVER, 'tencent-video')
ZIP = os.path.join(DELIVER, '24001010105-周浩.zip')

EXCLUDE_DIRS = {'node_modules', '.git', '.playwright-cli', '__pycache__', '_preview', '.idea', '.vscode'}
EXCLUDE_FILES = {'.env', '.DS_Store', 'server.log'}

REPORT_FILES = [
    ('docs/24001010105-周浩-项目报告.docx', '24001010105-周浩-项目报告.docx'),
    ('docs/24001010105-周浩-项目报告.pdf', '24001010105-周浩-项目报告.pdf'),
]


def zhou_sync():
    """同步源码到交付目录（先清空再拷贝，保证与最新代码一致）"""
    if os.path.isdir(INNER):
        shutil.rmtree(INNER)
    os.makedirs(INNER, exist_ok=True)
    count = 0
    for root, dirs, files in os.walk(BASE):
        dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
        rel = os.path.relpath(root, BASE)
        if rel == '.':
            target_root = INNER
        else:
            target_root = os.path.join(INNER, rel)
        os.makedirs(target_root, exist_ok=True)
        for fn in files:
            if fn in EXCLUDE_FILES or fn.endswith(('.log', '.pyc')):
                continue
            shutil.copy2(os.path.join(root, fn), os.path.join(target_root, fn))
            count += 1
    print('SYNC_OK files=%d -> %s' % (count, INNER))


def zhou_report_copy():
    """复制报告到交付目录外层"""
    for src, dst in REPORT_FILES:
        s = os.path.join(BASE, src)
        d = os.path.join(DELIVER, dst)
        shutil.copy2(s, d)
        print('REPORT_OK %s (%d KB)' % (dst, os.path.getsize(d) // 1024))


def zhou_zip():
    """打包源码目录为 zip"""
    if os.path.exists(ZIP):
        os.remove(ZIP)
    count = 0
    with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
        for root, dirs, files in os.walk(INNER):
            dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
            for fn in files:
                if fn in EXCLUDE_FILES or fn.endswith(('.log', '.pyc')):
                    continue
                full = os.path.join(root, fn)
                z.write(full, os.path.relpath(full, DELIVER))
                count += 1
    print('ZIP_OK files=%d sizeMB=%.1f -> %s' % (count, os.path.getsize(ZIP) / 1024 / 1024, ZIP))


def zhou_verify():
    """校验压缩包内容"""
    with zipfile.ZipFile(ZIP) as z:
        names = z.namelist()
        # .env.example 是模板文件（占位符，无真实密钥），允许存在；真正的 .env 必须排除
        bad = [n for n in names if 'node_modules' in n or n.endswith('/.env') or '/.git/' in n or n.endswith('.log')]
        print('VERIFY total=%d  forbidden=%d' % (len(names), len(bad)))
        for b in bad[:5]:
            print('  ! ' + b)
        need = ['tencent-video/backend/app.js', 'tencent-video/frontend/index.html',
                'tencent-video/docs/24001010105-周浩-项目报告.docx',
                'tencent-video/docs/24001010105-周浩.sql',
                'tencent-video/docs/24001010105-周浩-prompt.md',
                'tencent-video/docs/screenshots/25-ai-usage.png',
                'tencent-video/backend/db/zhou_shots.js']
        for n in need:
            print(('  OK ' if n in names else '  MISSING ') + n)


if __name__ == '__main__':
    zhou_sync()
    zhou_report_copy()
    zhou_zip()
    zhou_verify()
