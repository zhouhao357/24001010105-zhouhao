/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 腾讯视频仿站 - 数据库建表与测试数据（MySQL 8.4）
 * 执行命令：cd backend && npm run initdb
 */

DROP TABLE IF EXISTS zhou_history;
DROP TABLE IF EXISTS zhou_favorite;
DROP TABLE IF EXISTS zhou_comment;
DROP TABLE IF EXISTS zhou_video;
DROP TABLE IF EXISTS zhou_user;
DROP TABLE IF EXISTS zhou_category;

CREATE TABLE zhou_category (
  zhou_id INT PRIMARY KEY AUTO_INCREMENT,
  zhou_name VARCHAR(50) NOT NULL COMMENT '栏目名称',
  zhou_en VARCHAR(50) NOT NULL COMMENT '英文标识',
  zhou_icon VARCHAR(100) NOT NULL COMMENT '图标类名',
  zhou_sort INT NOT NULL DEFAULT 0 COMMENT '排序',
  zhou_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='视频栏目表';

CREATE TABLE zhou_video (
  zhou_id INT PRIMARY KEY AUTO_INCREMENT,
  zhou_title VARCHAR(200) NOT NULL COMMENT '视频标题',
  zhou_category_id INT NOT NULL COMMENT '栏目ID',
  zhou_cover VARCHAR(255) NOT NULL COMMENT '封面图路径',
  zhou_desc VARCHAR(1000) NOT NULL COMMENT '简介',
  zhou_year INT NOT NULL COMMENT '年份',
  zhou_area VARCHAR(50) NOT NULL COMMENT '地区',
  zhou_type VARCHAR(50) NOT NULL COMMENT '类型标签',
  zhou_score DECIMAL(3,1) NOT NULL DEFAULT 0.0 COMMENT '评分',
  zhou_duration VARCHAR(50) NOT NULL COMMENT '时长/集数',
  zhou_views INT NOT NULL DEFAULT 0 COMMENT '播放量',
  zhou_is_vip TINYINT NOT NULL DEFAULT 0 COMMENT '是否VIP 0否1是',
  zhou_director VARCHAR(100) NOT NULL DEFAULT '' COMMENT '导演',
  zhou_actors VARCHAR(300) NOT NULL DEFAULT '' COMMENT '主演',
  zhou_alias VARCHAR(200) NOT NULL DEFAULT '' COMMENT '别名',
  zhou_language VARCHAR(50) NOT NULL DEFAULT '国语' COMMENT '语言',
  zhou_status VARCHAR(20) NOT NULL DEFAULT '连载' COMMENT '更新状态',
  zhou_want_count INT NOT NULL DEFAULT 0 COMMENT '追剧人数',
  zhou_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='视频内容表';

CREATE TABLE zhou_user (
  zhou_id INT PRIMARY KEY AUTO_INCREMENT,
  zhou_username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
  zhou_password VARCHAR(64) NOT NULL COMMENT '密码MD5加盐',
  zhou_nickname VARCHAR(50) NOT NULL COMMENT '昵称',
  zhou_phone VARCHAR(20) NOT NULL DEFAULT '' COMMENT '手机号',
  zhou_email VARCHAR(100) NOT NULL DEFAULT '' COMMENT '邮箱',
  zhou_role VARCHAR(20) NOT NULL DEFAULT 'user' COMMENT '角色 user/admin',
  zhou_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

CREATE TABLE zhou_comment (
  zhou_id INT PRIMARY KEY AUTO_INCREMENT,
  zhou_video_id INT NOT NULL COMMENT '视频ID',
  zhou_user_id INT NOT NULL COMMENT '用户ID',
  zhou_content VARCHAR(500) NOT NULL COMMENT '评论内容',
  zhou_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评论表';

CREATE TABLE zhou_favorite (
  zhou_id INT PRIMARY KEY AUTO_INCREMENT,
  zhou_user_id INT NOT NULL COMMENT '用户ID',
  zhou_video_id INT NOT NULL COMMENT '视频ID',
  zhou_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY zhou_uk_fav (zhou_user_id, zhou_video_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='收藏表';

CREATE TABLE zhou_history (
  zhou_id INT PRIMARY KEY AUTO_INCREMENT,
  zhou_user_id INT NOT NULL COMMENT '用户ID',
  zhou_video_id INT NOT NULL COMMENT '视频ID',
  zhou_progress INT NOT NULL DEFAULT 0 COMMENT '观看进度百分比',
  zhou_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='观看历史表';

INSERT INTO zhou_category (zhou_name, zhou_en, zhou_icon, zhou_sort) VALUES
('电视剧','tv','icon-zuijinbofang',1),
('电影','movie','icon-yingyongguanli',2),
('综艺','variety','icon-yooxi',3),
('动漫','anime','icon-zhuangban',4),
('纪录片','documentary','icon-daoru',5),
('体育','sports','icon-yunbeiguanli',6),
('新闻','news','icon-wodexiaoxi',7),
('少儿','kids','icon-shangcheng',8);

INSERT INTO zhou_video (zhou_title,zhou_category_id,zhou_cover,zhou_desc,zhou_year,zhou_area,zhou_type,zhou_score,zhou_duration,zhou_views,zhou_is_vip) VALUES
('繁花',1,'/images/cover1.jpg','以上世纪九十年代的上海为背景，讲述阿宝在商海沉浮中成长的故事，展现时代变迁下的人情百态。',2023,'中国大陆','剧情/商战',9.2,'共30集',128000000,1),
('漫长的季节',1,'/images/cover2.jpg','东北小城中一桩跨越二十年的悬案，三位老友在追查中重新审视自己的人生。',2023,'中国大陆','悬疑/剧情',9.4,'共12集',96000000,1),
('三体',1,'/images/cover3.jpg','改编自刘慈欣同名科幻小说，讲述地球文明与三体文明的接触与博弈。',2023,'中国大陆','科幻/悬疑',8.8,'共30集',210000000,1),
('狂飙',1,'/images/cover4.jpg','京海市政法队伍教育整顿背景下，一线刑警与黑恶势力20年的较量。',2023,'中国大陆','犯罪/剧情',9.1,'共39集',305000000,0),
('庆余年 第二季',1,'/images/cover5.jpg','范闲在庆国朝堂中继续周旋，揭开身世之谜并推动变法革新。',2024,'中国大陆','古装/权谋',8.6,'共36集',187000000,1),
('流浪地球2',2,'/images/cover6.jpg','太阳危机逼近，人类启动移山计划，在全球灾难面前团结自救。',2023,'中国大陆','科幻/灾难',9.0,'173分钟',456000000,1),
('满江红',2,'/images/cover7.jpg','南宋绍兴年间，岳飞死后四年，秦桧率兵与金国会谈前夕发生的悬疑故事。',2023,'中国大陆','悬疑/喜剧',8.4,'159分钟',268000000,1),
('封神第一部',2,'/images/cover8.jpg','改编自中国古典神话，讲述商周交替之际姜子牙与质子团的成长史诗。',2023,'中国大陆','奇幻/动作',8.8,'148分钟',198000000,0),
('孤注一掷',2,'/images/cover9.jpg','根据真实诈骗案例改编，揭示境外网络诈骗产业链的运作与危害。',2023,'中国大陆','剧情/犯罪',8.5,'130分钟',332000000,0),
('热辣滚烫',2,'/images/cover10.jpg','一位长期宅家的女性通过拳击运动找回自我、重拾生活信心的励志故事。',2024,'中国大陆','喜剧/励志',8.2,'129分钟',215000000,1),
('奔跑吧 第十二季',3,'/images/cover11.jpg','国民级户外竞技真人秀，兄弟团奔赴各地完成趣味任务挑战。',2024,'中国大陆','竞技/真人秀',8.3,'每周五更新',78000000,0),
('歌手 2024',3,'/images/cover12.jpg','华语乐坛实力歌手同台竞演，用现场演唱角逐年度歌王。',2024,'中国大陆','音乐/竞演',8.7,'每周五直播',92000000,1),
('极限挑战 第九季',3,'/images/cover13.jpg','六位嘉宾在城市中完成隐藏任务，以幽默智慧展开脑力博弈。',2023,'中国大陆','真人秀',8.1,'共12期',56000000,0),
('中国诗词大会',3,'/images/cover14.jpg','以诗词知识竞赛形式弘扬中华传统文化，选手同台比拼诗词积累。',2024,'中国大陆','文化/益智',8.9,'共10期',43000000,0),
('庆余年 动画版',4,'/images/cover15.jpg','同名小说改编动画，少年范闲的成长与冒险以二次元形式呈现。',2024,'中国大陆','热血/古风',8.5,'共24集',67000000,1),
('葬送的芙莉莲',4,'/images/cover16.jpg','精灵魔法使芙莉莲在勇者离去后踏上旅程，重新理解时间与情感。',2023,'日本','奇幻/治愈',9.3,'共28集',54000000,1);

INSERT INTO zhou_user (zhou_username,zhou_password,zhou_nickname,zhou_phone,zhou_email,zhou_role) VALUES
('admin','cfc39a33d5d67baca0520a7823e60da0','管理员','13800000001','admin@tencent.demo','admin'),
('zhou01','cfc39a33d5d67baca0520a7823e60da0','追剧小能手','13800000002','zhou01@tencent.demo','user'),
('zhou02','cfc39a33d5d67baca0520a7823e60da0','电影迷','13800000003','zhou02@tencent.demo','user'),
('zhou03','cfc39a33d5d67baca0520a7823e60da0','科幻爱好者','13800000004','zhou03@tencent.demo','user'),
('zhou04','cfc39a33d5d67baca0520a7823e60da0','综艺达人','13800000005','zhou04@tencent.demo','user'),
('zhou05','cfc39a33d5d67baca0520a7823e60da0','动漫少年','13800000006','zhou05@tencent.demo','user'),
('zhou06','cfc39a33d5d67baca0520a7823e60da0','深夜剧场','13800000007','zhou06@tencent.demo','user'),
('zhou07','cfc39a33d5d67baca0520a7823e60da0','纪录片控','13800000008','zhou07@tencent.demo','user'),
('zhou08','cfc39a33d5d67baca0520a7823e60da0','周末观影','13800000009','zhou08@tencent.demo','user'),
('zhou09','cfc39a33d5d67baca0520a7823e60da0','影视评论员','13800000010','zhou09@tencent.demo','user');

INSERT INTO zhou_comment (zhou_video_id,zhou_user_id,zhou_content) VALUES
(1,2,'胡歌的表演太有层次感了，整部剧的色调和配乐都很有年代味道。'),
(1,3,'看完再去看了原着，电视剧改编得挺克制的，值得二刷。'),
(2,2,'范伟老师那段独白封神，结尾的雪景让人久久不能平静。'),
(2,9,'悬疑外壳下其实是关于时间与告别的故事，后劲很大。'),
(3,4,'把黑暗森林法则拍出来了，叶文洁的选角非常贴合原著。'),
(3,8,'特效进步明显，希望第二部能保持这个水准。'),
(4,5,'张颂文演的太真实了，亦正亦邪的气场完全撑住了。'),
(4,6,'近十年最好的国产犯罪剧之一，剧情节奏紧凑。'),
(6,3,'视效是中国科幻的里程碑，刘培强的故事线很感人。'),
(6,4,'带着孩子看了两遍，孩子特别喜欢太空电梯那段。'),
(7,9,'沈腾和雷佳音的对手戏太有意思了，笑中带泪。'),
(11,5,'每期都追，嘉宾之间的默契越来越好了。'),
(12,6,'现场直播的紧张感是录播比不了的，歌手状态都很好。'),
(16,8,'芙莉莲的慢叙事很治愈，看完想去重温一遍。'),
(15,7,'动画打斗场面流畅，配色也很舒服。'),
(5,2,'张若昀把范闲的机智和无奈都演出来了。');

INSERT INTO zhou_favorite (zhou_user_id,zhou_video_id) VALUES
(2,1),(2,2),(2,6),(3,1),(3,7),(3,9),(4,3),(4,6),(5,4),(5,11),(6,12),(6,16),(7,15),(8,2),(8,16),(9,7);

INSERT INTO zhou_history (zhou_user_id,zhou_video_id,zhou_progress) VALUES
(2,1,85),(2,3,42),(2,6,100),(3,7,60),(3,9,100),(3,10,25),(4,3,90),(4,6,100),(5,4,75),(5,11,30),(6,12,100),(6,16,55),(7,15,80),(8,2,100),(8,16,45),(9,7,70);

-- 补充视频详情专属字段（导演/主演/别名/语言/更新状态/追剧人数），使详情页内容多于列表页
UPDATE zhou_video SET zhou_director='王家卫', zhou_actors='胡歌 / 童瑶 / 张译', zhou_alias='Blossoms Shanghai', zhou_language='国语', zhou_status='已完结', zhou_want_count=286000 WHERE zhou_id=1;
UPDATE zhou_video SET zhou_director='辛爽', zhou_actors='范伟 / 秦昊 / 陈明昊', zhou_alias='The Long Season', zhou_language='国语', zhou_status='已完结', zhou_want_count=421000 WHERE zhou_id=2;
UPDATE zhou_video SET zhou_director='杨磊', zhou_actors='张鲁一 / 于和伟 / 陈瑾', zhou_alias='Three-Body', zhou_language='国语', zhou_status='已完结', zhou_want_count=512000 WHERE zhou_id=3;
UPDATE zhou_video SET zhou_director='徐纪周', zhou_actors='张颂文 / 张译 / 吴刚', zhou_alias='The Knockout', zhou_language='国语', zhou_status='已完结', zhou_want_count=638000 WHERE zhou_id=4;
UPDATE zhou_video SET zhou_director='孙皓', zhou_actors='张若昀 / 李沁 / 陈道明', zhou_alias='Joy of Life II', zhou_language='国语', zhou_status='连载中', zhou_want_count=398000 WHERE zhou_id=5;
UPDATE zhou_video SET zhou_director='郭帆', zhou_actors='吴京 / 刘德华 / 李雪健', zhou_alias='The Wandering Earth II', zhou_language='国语', zhou_status='已完结', zhou_want_count=876000 WHERE zhou_id=6;
UPDATE zhou_video SET zhou_director='张一白', zhou_actors='沈腾 / 岳云鹏 / 张译', zhou_alias='Full River Red', zhou_language='国语', zhou_status='已完结', zhou_want_count=452000 WHERE zhou_id=7;
UPDATE zhou_video SET zhou_director='乌尔善', zhou_actors='于适 / 费翔 / 娜然', zhou_alias='Creation of the Gods I', zhou_language='国语', zhou_status='已完结', zhou_want_count=364000 WHERE zhou_id=8;
UPDATE zhou_video SET zhou_director='卓亦凡 / 申奥', zhou_actors='陈泽 / 王传君 / 魏砚', zhou_alias='No More Bets', zhou_language='国语', zhou_status='已完结', zhou_want_count=587000 WHERE zhou_id=9;
UPDATE zhou_video SET zhou_director='张蓝心', zhou_actors='贾玲 / 雷佳音 / 张小斐', zhou_alias='YOLO', zhou_language='国语', zhou_status='已完结', zhou_want_count=413000 WHERE zhou_id=10;
UPDATE zhou_video SET zhou_director='严敏', zhou_actors='邓超 / 沙溢 / 颜人中', zhou_alias='Keep Running Season 12', zhou_language='国语', zhou_status='连载中', zhou_want_count=245000 WHERE zhou_id=11;
UPDATE zhou_video SET zhou_director='洪涛', zhou_actors='那英 / 周深 / 姚晓棠', zhou_alias='Singer 2024', zhou_language='国语', zhou_status='连载中', zhou_want_count=321000 WHERE zhou_id=12;
UPDATE zhou_video SET zhou_director='严敏', zhou_actors='黄磊 / 罗晋 / 张艺兴', zhou_alias='Go Fighting Season 9', zhou_language='国语', zhou_status='已完结', zhou_want_count=198000 WHERE zhou_id=13;
UPDATE zhou_video SET zhou_director='王文涛', zhou_actors='龙洋 / 陈雷 / 沙桐', zhou_alias='Chinese Poetry Conference', zhou_language='国语', zhou_status='连载中', zhou_want_count=167000 WHERE zhou_id=14;
UPDATE zhou_video SET zhou_director='玄机科技', zhou_actors='陈安 / 秦风', zhou_alias='Joy of Life Animation', zhou_language='国语', zhou_status='连载中', zhou_want_count=142000 WHERE zhou_id=15;
UPDATE zhou_video SET zhou_director='上司拓哉 / 植田佳奈', zhou_actors='佐藤佐和 / 村田真奈', zhou_alias='Frieren', zhou_language='日语', zhou_status='连载中', zhou_want_count=386000 WHERE zhou_id=16;

-- 更新内容创建时间分布，使仪表盘「近 7 日趋势」图呈现真实曲线
UPDATE zhou_video SET zhou_created_at = DATE_SUB(NOW(), INTERVAL 6 DAY) WHERE zhou_id IN (1,2,3);
UPDATE zhou_video SET zhou_created_at = DATE_SUB(NOW(), INTERVAL 5 DAY) WHERE zhou_id IN (4,5,6);
UPDATE zhou_video SET zhou_created_at = DATE_SUB(NOW(), INTERVAL 4 DAY) WHERE zhou_id IN (7,8);
UPDATE zhou_video SET zhou_created_at = DATE_SUB(NOW(), INTERVAL 3 DAY) WHERE zhou_id IN (9,10);
UPDATE zhou_video SET zhou_created_at = DATE_SUB(NOW(), INTERVAL 2 DAY) WHERE zhou_id IN (11,12,13);
UPDATE zhou_video SET zhou_created_at = DATE_SUB(NOW(), INTERVAL 1 DAY) WHERE zhou_id IN (14,15);
UPDATE zhou_video SET zhou_created_at = NOW() WHERE zhou_id = 16;
