"""
姓名：周浩 | 学号：24001010105 |
时间：2026-12-07 | 大模型：Space Bunny
把报告 PDF 渲染成 PNG 供人工核对排版
"""
import os
import sys
import pypdfium2 as pdfium

BASE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PDF = os.path.join(BASE, 'docs', '24001010105-周浩-项目报告.pdf')
OUT = os.path.join(BASE, 'docs', '_preview')

os.makedirs(OUT, exist_ok=True)
pdf = pdfium.PdfDocument(PDF)
pages = sys.argv[1] if len(sys.argv) > 1 else ''
idx = [int(x) - 1 for x in pages.split(',') if x.strip()] if pages else range(len(pdf))
for i in idx:
    if i < 0 or i >= len(pdf):
        continue
    img = pdf[i].render(scale=1.6).to_pil()
    p = os.path.join(OUT, 'p%02d.png' % (i + 1))
    img.save(p)
    print('PAGE %d -> %s (%dx%d)' % (i + 1, p, img.width, img.height))
print('TOTAL_PAGES %d' % len(pdf))
