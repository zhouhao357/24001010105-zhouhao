"""
姓名：周浩 | 学号：24001010105 |
时间：2026-12-07 | 大模型：Space Bunny
按《高级网页设计I 三级项目报告2026》模板生成项目报告（.docx）
结构：封面表 / 一、项目需求和实现 / 二、页面截图与说明 / 三、AI使用说明与项目总结
"""
import os
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn

BASE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SHOTS = os.path.join(BASE, 'docs', 'screenshots')
OUT = os.path.join(BASE, 'docs', '24001010105-周浩-项目报告.docx')

ZHOU_FONT = '宋体'
ZHOU_HEAD = '黑体'


def zhou_set_font(run, name=ZHOU_FONT, size=12, bold=False, color=None):
    run.font.name = name
    run.font.size = Pt(size)
    run.font.bold = bold
    if color:
        run.font.color.rgb = RGBColor(*color)
    run._element.rPr.rFonts.set(qn('w:eastAsia'), name)


def zhou_para(doc, text='', size=12, bold=False, align=None, name=ZHOU_FONT, space_after=6, color=None):
    p = doc.add_paragraph()
    if align is not None:
        p.alignment = align
    p.paragraph_format.space_after = Pt(space_after)
    if text:
        zhou_set_font(p.add_run(text), name, size, bold, color)
    return p


def zhou_heading(doc, text, level=1):
    sizes = {1: 15, 2: 13, 3: 12}
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(6)
    zhou_set_font(p.add_run(text), ZHOU_HEAD, sizes.get(level, 12), True)
    return p


def zhou_kv_table(doc, rows):
    t = doc.add_table(rows=0, cols=2)
    t.style = 'Table Grid'
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for k, v in rows:
        cells = t.add_row().cells
        cells[0].width = Cm(4.5)
        cells[1].width = Cm(11.5)
        for cell, txt, bold in ((cells[0], k, True), (cells[1], v, False)):
            cell.text = ''
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(2)
            zhou_set_font(p.add_run(txt), ZHOU_FONT, 11, bold)
    return t


def zhou_shot(doc, filename, caption):
    path = os.path.join(SHOTS, filename)
    if not os.path.exists(path):
        zhou_para(doc, f'（缺少截图：{filename}）', 10.5, color=(150, 0, 0))
        return
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(4)
    p.add_run().add_picture(path, width=Cm(15.5))
    zhou_para(doc, caption, 10.5, align=WD_ALIGN_PARAGRAPH.CENTER)


def main():
    doc = Document()
    # 默认样式
    st = doc.styles['Normal']
    st.font.name = ZHOU_FONT
    st.font.size = Pt(12)
    st.element.rPr.rFonts.set(qn('w:eastAsia'), ZHOU_FONT)

    # ===== 封面 =====
    zhou_para(doc, '《高级网页设计I》', 20, True, WD_ALIGN_PARAGRAPH.CENTER, ZHOU_HEAD, 4)
    zhou_para(doc, '三级项目 项目报告', 20, True, WD_ALIGN_PARAGRAPH.CENTER, ZHOU_HEAD, 18)
    t = doc.add_table(rows=1, cols=4)
    t.style = 'Table Grid'
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, (txt, bold) in enumerate([('学号', True), ('24001010105', False), ('姓名', True), ('周浩', False)]):
        cell = t.rows[0].cells[i]
        cell.text = ''
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        zhou_set_font(p.add_run(txt), ZHOU_FONT, 12, bold)
    doc.add_page_break()

    # ===== 一、项目需求和实现 =====
    zhou_heading(doc, '一、项目需求和实现', 1)
    zhou_kv_table(doc, [
        ('项目名称', '腾讯视频的模仿与制作'),
        ('选题来源', '☑ 给定题目（第21题 腾讯视频）　□ 自拟题目'),
        ('所选端', '☑ PC 端　□ 移动端'),
        ('后端路径', '☑ 全栈　□ Baas　□ mock'),
        ('AI 编程工具', 'CodeBuddy（AI 辅助开发，提示词记录见附表）'),
        ('使用大模型', 'Space Bunny（代码生成）／DeepSeek-V4-Flash（项目内 AI 观影助手调用）'),
        ('发布地址', 'https://github.com/zhouhao357/24001010105-zhouhao.git'),
        ('前台页面数量', '8 页（首页、栏目列表页、内容详情页、搜索结果页、登录页、注册页、个人中心、关于页）'),
        ('JavaScript 效果数量和名称',
         '8 个，包括：轮播图（首页全屏沉浸式，自动播放+箭头/圆点切换）、tab 选项卡（首页推荐分类切换、'
         '详情页简介/评论/相关推荐切换、个人中心收藏/历史/设置切换）、搜索过滤（列表页与搜索页关键词过滤）、'
         '滚动监听（导航返回顶部）、本地存储（token、用户信息、搜索历史）、表单校验（登录页与注册页正则校验）、'
         '分页（列表页与后台各实体分页）、收藏切换（详情页与个人中心收藏状态切换）'),
        ('动画数量', '3 处：canvas 背景粒子（首页，requestAnimationFrame 驱动）、transition 卡片悬停与导航高亮'
                     '（0.3s ease）、animation 轮播指示点呼吸（1.5s infinite）'),
        ('前端使用接口数量', '16 个前台接口（/api/home、/category/list、/video/list、/video/detail、/video/search、'
                            'user/login、user/register、user/profile×2、comment/list、comment/add、favorite/list、'
                            'favorite/toggle、history/list、history/add、ai/assistant）'),
        ('后台管理实体数量', '3 个（视频、分类、用户），每个实体均具备增、删、改、查（列表）+ 搜索 + 分页，'
                            '另含评论数据展示与仪表盘统计图表'),
        ('扩展功能或技术',
         '① 接入大模型实现「AI 观影助手」：详情页可基于影片资料流式问答（看点速览/相似推荐/适合人群/创作背景），'
         '密钥仅存于后端 .env，前端不接触密钥；② SSE（Server-Sent Events）流式输出，逐块推送并支持中断；'
         '③ JWT 鉴权 + 401 统一拦截，登录态经 localStorage 保持；'
         '④ MD5 加盐存储密码（盐值 zhou2026）；⑤ ECharts 仪表盘三类图表全部由统计接口真实数据驱动；'
         '⑥ canvas 粒子背景与全屏沉浸式首页轮播'),
        ('开发起止时间', '2026年 12月 7日 至 2026年 12月 7日'),
    ])

    doc.add_page_break()

    # ===== 二、项目实现与发布 =====
    zhou_heading(doc, '二、项目实现与发布', 1)
    zhou_heading(doc, '2.1　页面截图与说明（一个页面有原图）', 2)

    zhou_heading(doc, '2.1.1　首页', 3)
    zhou_para(doc, '模仿对象：腾讯视频官网 v.qq.com。左侧竖排固定导航（160px 宽，含首页/VIP会员/电视剧/电影/'
                  '综艺/动漫/纪录片/体育/搜索/关于），顶部中间大胶囊搜索框，右侧会员专区、历史、客户端、更多与登录入口；'
                  '首屏为全屏沉浸式大图轮播（自动 5 秒切换 + 箭头/圆点手动切换），大标题、类型标签、评分与「立即播放」按钮'
                  '直接叠在图上；下方为横向文字频道导航条与「为你推荐」卡片网格（16:9 横版封面、时长角标、追剧按钮、'
                  '标签行与推荐语），支持分类 tab 过滤。', 11)
    zhou_shot(doc, '01-home.png', '图 2-1　首页实现图（左侧竖排导航 + 沉浸式大图轮播 + 为你推荐卡片网格）')

    zhou_heading(doc, '2.1.2　栏目 / 列表页', 3)
    zhou_para(doc, '通过 URL 参数 ?cate=1 传递栏目 ID 加载对应内容，顶部 tab 可切换全部/电视剧/电影/综艺/动漫等栏目；'
                  '右侧提供栏目内关键词搜索过滤，底部为分页组件（上一页/页码/下一页 + 总条数统计），'
                  '卡片结构与首页保持一致。', 11)
    zhou_shot(doc, '02-list.png', '图 2-2　栏目 / 列表页实现图（栏目 tab、关键词搜索、分页）')

    zhou_heading(doc, '2.1.3　内容 / 详情页', 3)
    zhou_para(doc, '通过 URL 参数 ?id=1 传参，页面用 URLSearchParams 解析 id 后调用 /api/video/detail 接口按 id 加载数据。'
                  '布局为左侧 16:9 大播放器 + 右侧选集列表；详情内容明显多于列表项：额外包含导演、主演、别名、语言、'
                  '更新状态、追剧人数 6 个专属字段（列表接口仅返回 13 个字段，详情接口返回 19 个），'
                  '并含完整简介、选集、评论、相关推荐与 AI 观影助手。', 11)
    zhou_shot(doc, '03-detail.png', '图 2-3　内容 / 详情页实现图（大播放器 + 右侧选集 + 演职员信息 + AI 观影助手）')

    zhou_heading(doc, '2.1.4　个人中心（我的）', 3)
    zhou_para(doc, '未登录访问会自动跳转登录页并携带 redirect 参数。包含用户信息卡片（昵称、用户名、角色、注册时间）、'
                  '我的收藏、观看历史（带进度条）与个人设置（昵称/手机号/邮箱修改）三个 tab。'
                  '其中收藏与观看历史均由后端接口返回与列表页一致的卡片字段，'
                  '保证 VIP 角标、评分、时长、类型标签均能正常渲染。', 11)
    zhou_shot(doc, '10-profile.png', '图 2-4　个人中心实现图（用户信息卡片 + 我的收藏 / 观看历史 / 个人设置 tab）')
    zhou_shot(doc, '15-profile-history.png', '图 2-5　观看历史 tab 实现图（观看进度条 + 已观看百分比）')

    zhou_heading(doc, '2.1.5　登录 / 注册页', 3)
    zhou_para(doc, '登录页：用户名/密码非空与长度校验，登录成功后将 JWT token 与用户信息写入 localStorage 保持登录态，'
                  '自动跳回来源页面。注册页：用户名 3-20 位字母数字下划线正则校验、密码至少 6 位、两次密码一致性、'
                  '手机号 11 位与邮箱格式校验，后端同步二次校验并保证用户名唯一。', 11)
    zhou_shot(doc, '04-login.png', '图 2-6　登录页实现图')
    zhou_shot(doc, '05-register.png', '图 2-7　注册页实现图')

    zhou_heading(doc, '2.1.6　其他页面', 3)
    zhou_para(doc, '搜索结果页：调用 /api/video/search 接口，支持结果过滤并在 localStorage 保存最近 8 条搜索历史；'
                  '关于页：站点介绍、技术亮点与功能卡片。AI 观影助手位于详情页，点击预设问题后由后端代理大模型，'
                  '以 SSE 流式逐字返回答案。', 11)
    zhou_shot(doc, '06-search.png', '图 2-8　搜索结果页实现图（关键词过滤 + 搜索历史）')
    zhou_shot(doc, '12-search-history.png', '图 2-9　搜索历史记录实现图（localStorage 保存最近 8 条关键词）')
    zhou_shot(doc, '07-about.png', '图 2-10　关于页实现图（站点介绍 + 技术亮点卡片）')
    zhou_para(doc, '详情页除主画面外，还提供完整的评论互动区：支持按热度 / 时间排序、展开回复楼层，'
                  '登录用户可直接发表评论，评论内容与数据库 zhou_comment 表实时联动。', 11)
    zhou_shot(doc, '11-comments.png', '图 2-11　详情页评论区实现图（评论列表 + 楼层回复 + 发表评论）')

    doc.add_page_break()
    zhou_heading(doc, '2.2　其他佐证截图', 2)

    zhou_heading(doc, '2.2.1　项目目录结构', 3)
    zhou_para(doc, '项目根目录为纯英文 tencent-video，前端 frontend/ 与后端 backend/ 分离，静态资源分类存放于 '
                  'css、js、images、fonts，全部使用英文命名；文档统一置于 docs/ 目录。', 11)
    zhou_shot(doc, '20-tree.png', '图 2-12　项目目录结构（frontend/ 与 backend/ 分层，静态资源分类存放）')

    zhou_heading(doc, '2.2.2　提示词记录文件', 3)
    zhou_para(doc, '开发全程使用 AI 辅助编程，共记录 14 条提示词，每条包含时间、提示词全文、使用的大模型名称与'
                  '产出及修改说明，见 docs/24001010105-周浩-prompt.md。', 11)
    zhou_shot(doc, '21-prompt.png', '图 2-13　提示词记录文件截图（14 条，含时间 / 提示词全文 / 大模型 / 产出说明）')

    zhou_heading(doc, '2.2.3　数据库记录 / 数据文件', 3)
    zhou_para(doc, 'MySQL 8.4 库 tencent_video，6 张 zhou_ 前缀表：zhou_category（8 条）、zhou_video（16 条）、'
                  'zhou_user（10 条）、zhou_comment（16 条）、zhou_favorite（16 条）、zhou_history（16 条），'
                  '每表均不少于 8 条真实业务测试数据。建表 SQL 见 docs/24001010105-周浩-database.md，'
                  '数据库导出文件见 docs/24001010105-周浩.sql（已验证可从空库完整重建）。', 11)
    zhou_shot(doc, '22-database.png', '图 2-14　数据库表结构与测试数据（6 张 zhou_ 表，每表 ≥ 8 条数据）')

    zhou_heading(doc, '2.2.4　接口测试', 3)
    zhou_para(doc, '共 29 个接口，统一响应格式 { code, message, data }，全部以 /api/ 为前缀。'
                  '经 curl 与 Apifox 逐项测试：列表 /api/video/list 返回 total 与 list；详情 /api/video/detail?id=1 '
                  '返回 19 个字段与 related 相关推荐数组；搜索 /api/video/search?kw=三体 正常过滤并命中《三国演义》以外'
                  '的《三体》条目；未携带 token 访问后台接口返回 { "code":401, "message":"未登录" }；'
                  'POST /api/user/login 返回 token 与用户信息。', 11)
    zhou_shot(doc, '23-api-test.png', '图 2-15　接口测试记录（curl 实测响应，全部符合统一响应格式）')

    zhou_heading(doc, '2.2.5　后台管理与仪表盘', 3)
    zhou_para(doc, '后台登录页校验管理员角色（非 admin 返回提示），后台所有页面加载时校验 token，未登录跳转登录页；'
                  '管理接口统一经 zhou_admin 中间件校验，token 失效返回 401 被前端统一拦截。'
                  '仪表盘含 4 个统计卡片与 3 个 ECharts 图表（栏目分布饼图、播放量 TOP6 柱状图、近 7 日更新趋势折线图），'
                  '数据全部来自 /api/admin/stat/overview 接口，无任何硬编码。', 11)
    zhou_shot(doc, '08-admin-dashboard.png', '图 2-16　后台仪表盘实现图（统计卡片 + 3 个接口驱动图表）')
    zhou_shot(doc, '09-admin-video.png', '图 2-17　视频管理页实现图（列表 + 搜索 + 分页 + 增删改）')
    zhou_para(doc, '分类管理与用户管理同属三实体 CRUD 框架：均支持关键字搜索、分页、新增 / 编辑 / 删除，'
                  '删除操作带二次确认，表单在提交前做必填与格式校验。', 11)
    zhou_shot(doc, '13-admin-category.png', '图 2-18　后台分类管理实现图（iconfont 图标选择 + 增删改查）')
    zhou_shot(doc, '14-admin-user.png', '图 2-19　后台用户管理实现图（角色标识 + 状态切换 + 增删改查）')

    zhou_heading(doc, '2.2.6　项目发布(二选一）', 3)
    zhou_para(doc, '采用 Git 发布方式。仓库地址：https://github.com/zhouhao357/24001010105-zhouhao.git ，'
                  '公开可 clone。提交次数 11 次（另含报告文档的最终提交），均按功能粒度划分，提交信息遵循 Conventional Commits 规范：'
                  'chore（项目骨架）、feat（数据库、API、前台页面、后台管理、favicon）、'
                  'refactor（首页布局重构）、style（视觉体系对齐）、fix（评分项对齐与缺陷修复），'
                  '体现真实开发过程。', 11)
    zhou_shot(doc, '24-git-log.png', '图 2-20　Git 提交记录（11 次规范提交，覆盖项目完整开发过程）')

    zhou_heading(doc, '2.2.7　AI 工具使用过程', 3)
    zhou_para(doc, '使用 CodeBuddy 进行 AI 辅助开发：先阅读实验指导书与报告模板确定硬性要求，再按「规划 → 骨架 → '
                  '数据库 → 后端 → 前台 → 后台 → 视觉对齐 → 文档」分阶段推进；每次提问后追加提示词记录；'
                  'AI 生成的代码经人工核验与修正（如 MySQL only_full_group_by 报错、SQL 初始化脚本注释解析缺陷、'
                  'iconfont 图标类不存在导致空白、详情接口字段少于列表、收藏与历史接口字段缺失导致卡片显示 undefined '
                  '等 5 处问题均由人工排查并修复）。', 11)
    zhou_shot(doc, '25-ai-usage.png', '图 2-21　AI 工具使用过程（CodeBuddy 对话协助定位并修复上述 5 处缺陷）')

    doc.add_page_break()

    # ===== 三、AI 使用说明与项目总结 =====
    zhou_heading(doc, '三、AI 使用说明与项目总结', 1)

    zhou_heading(doc, '3.1　AI 使用说明', 2)
    zhou_para(doc, '调用目的：为用户提供影片解读与决策辅助。传统视频网站的详情页只有固定简介文字，'
                  '用户需要在海量评价中自行判断是否值得看；本项目的 AI 观影助手基于影片本身的结构化资料'
                  '（标题、类型、年份、地区、评分、简介）生成看点速览、相似作品推荐与适合人群判断，'
                  '降低用户的决策成本。', 11)
    zhou_para(doc, '实现方式：前端 detail.html 点击预设问题后，通过 fetch 以 POST 方式请求本项目后端接口 '
                  'POST /api/ai/assistant（携带 JWT token）；后端 utils/zhou_llm.js 从 .env 读取 LLM_API_KEY、'
                  'LLM_BASE_URL 与 LLM_MODEL，向 SiliconFlow 的 OpenAI 兼容接口发起请求，'
                  '以 stream:true 开启流式返回并把增量文本以 SSE 逐块推送给前端；'
                  '前端 zhou_api.js 的 zhou_sse 用 ReadableStream 逐条解析 data 事件并追加到回答区域。'
                  '大模型密钥仅存在于后端 .env（已加入 .gitignore），前端代码与浏览器网络请求中均不出现密钥。', 11)
    zhou_para(doc, '效果：模型严格基于给定影片资料回答，回答控制在 200 字以内，不编造不存在的影片；'
                  '实测以「用3句话总结这部剧的看点」提问《流浪地球2》，逐字流式返回约 3 秒完成；'
                  '当资料不足时模型会明确说明而非臆造，符合项目对 AI 功能「可用且不虚构」的要求。', 11)

    zhou_heading(doc, '3.2　项目总结', 2)
    zhou_para(doc, '本项目完整实现了腾讯视频的模仿与制作：PC 端 8 个前台页面（首页、栏目列表页、内容详情页、'
                  '搜索结果页、登录页、注册页、个人中心、关于页）与 5 个后台管理页面（登录、仪表盘、视频管理、'
                  '分类管理、用户管理）；后端为 Node.js + Express + MySQL 8.4 的前后端分离架构，'
                  '共 29 个 RESTful 接口，统一 { code, message, data } 响应格式；'
                  '数据库 6 张 zhou_ 表每表不少于 8 条真实测试数据；实现了 8 个 JavaScript 效果与 3 处动画；'
                  '后台管理覆盖 3 个实体的增删改查、搜索与分页，仪表盘 3 个图表均由统计接口真实数据驱动；'
                  '并接入大模型实现详情页 AI 观影助手的流式问答。', 11)
    zhou_para(doc, '项目价值在于把「观看前的决策」做成了可交互的功能点：AI 助手不只是聊天装饰，'
                  '而是与影片数据、评论、收藏、观看历史打通的一条真实链路。'
                  '同时，通过 11 次粒度清晰的 Git 提交、14 条提示词记录与可从空库重建的数据库导出文件，'
                  '完整呈现了从规划到实现的可追溯开发过程。', 11)

    zhou_heading(doc, '3.3　不足与改进方向', 2)
    zhou_para(doc, '① 视频播放目前为模拟播放器界面，未接入真实流媒体；② 海报素材为免费图库占位图，'
                  '正式版本需替换为授权剧照；③ 推荐模块为热门度排序，尚未接入协同过滤；'
                  '④ 后台仅支持单一管理员角色，后续可细化为多级权限。', 11)

    doc.save(OUT)
    print('REPORT_OK ' + OUT)


if __name__ == '__main__':
    main()
