<!--
  姓名：周浩 | 学号：24001010105 |
  时间：2026-12-07 | 大模型：Space Bunny
-->

# 腾讯视频的模仿与制作（PC 端）

> 《高级网页设计 I》三级项目 ｜ 周浩 ｜ 24001010105 ｜ 计科24001

一个仿腾讯视频的 PC 端视频网站。前台原生 HTML / CSS / JavaScript，
后端 Node.js + Express + MySQL 8.4，前后端分离，数据由 JSON 接口驱动。

## 一、技术架构

| 层 | 技术 |
| --- | --- |
| 前端 | HTML5 + CSS3 + 原生 JavaScript（ES6+） |
| 样式/图标 | 本地 CSS、本地 iconfont |
| 图表 | 本地 ECharts（仪表盘） |
| 后端 | Node.js + Express 4 |
| 数据库 | MySQL 8.4（mysql2 连接池） |
| 鉴权 | JWT（token 存 localStorage） |
| AI | SiliconFlow DeepSeek-V4-Flash（后端代理，SSE 流式） |

## 二、功能清单

- 前台 8 页：首页、栏目/列表页、内容/详情页（URL 传参）、搜索页、登录页、注册页、个人中心、关于页
- 后台：登录、仪表盘（ECharts 图表）、视频/分类/用户 3 实体增删改查 + 搜索 + 分页
- 前端接口：列表、详情、搜索、登录、注册、评论、收藏、分类、统计、AI 观影助手
- JS 效果：轮播图、tab 选项卡、搜索过滤、滚动监听、本地存储、表单校验、分页、收藏切换
- 动画：canvas 背景粒子、transition 卡片悬停、animation 指示点呼吸
- LLM：详情页 AI 观影助手（看点速览 + 相似推荐），流式输出

## 三、本地运行步骤

```bash
# 1. 进入后端目录，安装依赖
cd backend
npm i

# 2. 复制配置模板并修改（填入本机 MySQL 密码与 LLM key）
cp .env.example .env      # Windows: copy .env.example .env

# 3. 初始化数据库（建表 + 测试数据）
npm run initdb

# 4. 启动服务（端口 8105）
npm start
```

启动后访问：

- 首页：<http://127.0.0.1:8105/>
- 后台：<http://127.0.0.1:8105/admin/login.html>

## 四、项目结构

```
tencent-video/
├── frontend/     前台页面与静态资源
├── backend/      后端接口与数据库
└── docs/         接口文档、数据库文档、提示词记录
```

## 五、发布地址

GitHub：<https://github.com/zhouhao357/24001010105-zhouhao.git>

## 六、演示视频

项目功能演示视频（约 3 分钟，含首页轮播、栏目筛选、详情页与选集、评论区、AI 观影助手流式问答、搜索、登录与个人中心、后台仪表盘与视频管理）：

<video controls width="720" preload="metadata"
  src="https://raw.githubusercontent.com/zhouhao357/24001010105-zhouhao/master/docs/demo/demo-video.mp4">
  浏览器不支持 video 标签时，请点击下方链接下载观看。
</video>

- 在线播放：<https://raw.githubusercontent.com/zhouhao357/24001010105-zhouhao/master/docs/demo/demo-video.mp4>
- 下载文件：<https://github.com/zhouhao357/24001010105-zhouhao/raw/master/docs/demo/demo-video.mp4>
- 仓库路径：`docs/demo/demo-video.mp4`
