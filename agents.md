<!--
  姓名：周浩 | 学号：24001010105 |
  时间：2026-12-07 | 大模型：Space Bunny
-->

# 项目规则（agents.md）

## 1. 基本信息

- 项目名称：腾讯视频的模仿与制作（PC 端）
- 课程：《高级网页设计 I》三级项目
- 姓名：周浩　学号：24001010105　班级：计科24001
- 后端路径：路径 A（真实后端 + 真实数据库）
- 技术栈：原生 HTML / CSS / JavaScript + Node.js + Express + MySQL 8.4

## 2. 命名约定（强制）

- CSS 类名、ID、JavaScript 变量与函数、数据库表名与字段一律以 `zhou_` 开头
- 文件名与目录名一律使用英文，禁止汉字
- 命名语义化、风格统一，例如 `zhou_header`、`zhou_getVideoList`

## 3. 目录约定

```
tencent-video/
├── frontend/              前台（静态资源本地化）
│   ├── *.html             8 个前台页面
│   ├── admin/             后台管理页面（不计入 8 页）
│   ├── css/               外部样式
│   ├── js/                公共脚本与页面脚本
│   ├── images/            图片素材（本地）
│   └── fonts/             iconfont 字体文件（本地）
├── backend/               后端（Express + MySQL）
│   ├── app.js             服务入口（端口 8105）
│   ├── routes/            路由
│   ├── controllers/       控制器
│   ├── models/            数据访问层
│   ├── middleware/        鉴权与统一响应
│   ├── utils/             工具（LLM 代理等）
│   ├── db/                连接池与建表 SQL
│   └── .env               私密配置（不入库）
└── docs/                  接口文档、数据库文档、提示词记录
```

## 4. 代码风格

- 所有文件头部必须包含注释块：姓名、学号、时间、大模型
- 缩进统一 2 空格，语句结尾加分号
- 前端请求统一用 fetch，请求与响应输出到浏览器控制台
- 后端统一响应格式：`{ "code": 0, "message": "ok", "data": {...} }`
- 禁止 Vue / React / jQuery / Bootstrap / 任何 CDN 在线资源
- 允许本地 ECharts、本地 iconfont 字体

## 5. Git 约定

- 每完成一个功能提交一次，提交信息使用 `feat:` / `fix:` / `docs:` / `chore:` 前缀
- 禁止一次性 push 全部代码
- `.env` 与 `node_modules/` 不得提交
