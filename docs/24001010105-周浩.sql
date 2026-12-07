-- 腾讯视频的模仿与制作 · 数据库导出文件
-- 姓名：周浩 | 学号：24001010105 | 时间：2026-12-07
-- 数据库：MySQL 8.4 / 库名 tencent_video / 6 张 zhou_ 表 / 每表不少于 8 条测试数据
-- 导入方式：mysql -u root -p < 24001010105-周浩.sql

CREATE DATABASE IF NOT EXISTS `tencent_video` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `tencent_video`;

-- ----------------------------
-- 表结构 zhou_category
-- ----------------------------
DROP TABLE IF EXISTS `zhou_category`;
CREATE TABLE `zhou_category` (
  `zhou_id` int NOT NULL AUTO_INCREMENT,
  `zhou_name` varchar(50) NOT NULL COMMENT '栏目名称',
  `zhou_en` varchar(50) NOT NULL COMMENT '英文标识',
  `zhou_icon` varchar(100) NOT NULL COMMENT '图标类名',
  `zhou_sort` int NOT NULL DEFAULT '0' COMMENT '排序',
  `zhou_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`zhou_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='视频栏目表';

INSERT INTO `zhou_category` VALUES
(1,'电视剧','tv','icon-zuijinbofang',1,'2026-12-07 14:28:21'),
(2,'电影','movie','icon-yingyongguanli',2,'2026-12-07 14:28:21'),
(3,'综艺','variety','icon-yooxi',3,'2026-12-07 14:28:21'),
(4,'动漫','anime','icon-zhuangban',4,'2026-12-07 14:28:21'),
(5,'纪录片','documentary','icon-daoru',5,'2026-12-07 14:28:21'),
(6,'体育','sports','icon-yunbeiguanli',6,'2026-12-07 14:28:21'),
(7,'新闻','news','icon-wodexiaoxi',7,'2026-12-07 14:28:21'),
(8,'少儿','kids','icon-shangcheng',8,'2026-12-07 14:28:21');

-- ----------------------------
-- 表结构 zhou_video
-- ----------------------------
DROP TABLE IF EXISTS `zhou_video`;
CREATE TABLE `zhou_video` (
  `zhou_id` int NOT NULL AUTO_INCREMENT,
  `zhou_title` varchar(200) NOT NULL COMMENT '视频标题',
  `zhou_category_id` int NOT NULL COMMENT '栏目ID',
  `zhou_cover` varchar(255) NOT NULL COMMENT '封面图路径',
  `zhou_desc` varchar(1000) NOT NULL COMMENT '简介',
  `zhou_year` int NOT NULL COMMENT '年份',
  `zhou_area` varchar(50) NOT NULL COMMENT '地区',
  `zhou_type` varchar(50) NOT NULL COMMENT '类型标签',
  `zhou_score` decimal(3,1) NOT NULL DEFAULT '0.0' COMMENT '评分',
  `zhou_duration` varchar(50) NOT NULL COMMENT '时长/集数',
  `zhou_views` int NOT NULL DEFAULT '0' COMMENT '播放量',
  `zhou_is_vip` tinyint NOT NULL DEFAULT '0' COMMENT '是否VIP 0否1是',
  `zhou_director` varchar(100) NOT NULL DEFAULT '' COMMENT '导演',
  `zhou_actors` varchar(300) NOT NULL DEFAULT '' COMMENT '主演',
  `zhou_alias` varchar(200) NOT NULL DEFAULT '' COMMENT '别名',
  `zhou_language` varchar(50) NOT NULL DEFAULT '国语' COMMENT '语言',
  `zhou_status` varchar(20) NOT NULL DEFAULT '连载' COMMENT '更新状态',
  `zhou_want_count` int NOT NULL DEFAULT '0' COMMENT '追剧人数',
  `zhou_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`zhou_id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='视频内容表';

INSERT INTO `zhou_video` VALUES
(1,'繁花',1,'/images/cover1.jpg','以上世纪九十年代的上海为背景，讲述阿宝在商海沉浮中成长的故事，展现时代变迁下的人情百态。',2023,'中国大陆','剧情/商战','9.2','共30集',128000002,1,'王家卫','胡歌 / 童瑶 / 张译','Blossoms Shanghai','国语','已完结',286000,'2026-12-01 14:28:21'),
(2,'漫长的季节',1,'/images/cover2.jpg','东北小城中一桩跨越二十年的悬案，三位老友在追查中重新审视自己的人生。',2023,'中国大陆','悬疑/剧情','9.4','共12集',96000000,1,'辛爽','范伟 / 秦昊 / 陈明昊','The Long Season','国语','已完结',421000,'2026-12-01 14:28:21'),
(3,'三体',1,'/images/cover3.jpg','改编自刘慈欣同名科幻小说，讲述地球文明与三体文明的接触与博弈。',2023,'中国大陆','科幻/悬疑','8.8','共30集',210000000,1,'杨磊','张鲁一 / 于和伟 / 陈瑾','Three-Body','国语','已完结',512000,'2026-12-01 14:28:21'),
(4,'狂飙',1,'/images/cover4.jpg','京海市政法队伍教育整顿背景下，一线刑警与黑恶势力20年的较量。',2023,'中国大陆','犯罪/剧情','9.1','共39集',305000000,0,'徐纪周','张颂文 / 张译 / 吴刚','The Knockout','国语','已完结',638000,'2026-12-02 14:28:21'),
(5,'庆余年 第二季',1,'/images/cover5.jpg','范闲在庆国朝堂中继续周旋，揭开身世之谜并推动变法革新。',2024,'中国大陆','古装/权谋','8.6','共36集',187000000,1,'孙皓','张若昀 / 李沁 / 陈道明','Joy of Life II','国语','连载中',398000,'2026-12-02 14:28:21'),
(6,'流浪地球2',2,'/images/cover6.jpg','太阳危机逼近，人类启动移山计划，在全球灾难面前团结自救。',2023,'中国大陆','科幻/灾难','9.0','173分钟',456000000,1,'郭帆','吴京 / 刘德华 / 李雪健','The Wandering Earth II','国语','已完结',876000,'2026-12-02 14:28:21'),
(7,'满江红',2,'/images/cover7.jpg','南宋绍兴年间，岳飞死后四年，秦桧率兵与金国会谈前夕发生的悬疑故事。',2023,'中国大陆','悬疑/喜剧','8.4','159分钟',268000000,1,'张一白','沈腾 / 岳云鹏 / 张译','Full River Red','国语','已完结',452000,'2026-12-03 14:28:21'),
(8,'封神第一部',2,'/images/cover8.jpg','改编自中国古典神话，讲述商周交替之际姜子牙与质子团的成长史诗。',2023,'中国大陆','奇幻/动作','8.8','148分钟',198000000,0,'乌尔善','于适 / 费翔 / 娜然','Creation of the Gods I','国语','已完结',364000,'2026-12-03 14:28:21'),
(9,'孤注一掷',2,'/images/cover9.jpg','根据真实诈骗案例改编，揭示境外网络诈骗产业链的运作与危害。',2023,'中国大陆','剧情/犯罪','8.5','130分钟',332000000,0,'卓亦凡 / 申奥','陈泽 / 王传君 / 魏砚','No More Bets','国语','已完结',587000,'2026-12-04 14:28:21'),
(10,'热辣滚烫',2,'/images/cover10.jpg','一位长期宅家的女性通过拳击运动找回自我、重拾生活信心的励志故事。',2024,'中国大陆','喜剧/励志','8.2','129分钟',215000000,1,'张蓝心','贾玲 / 雷佳音 / 张小斐','YOLO','国语','已完结',413000,'2026-12-04 14:28:21'),
(11,'奔跑吧 第十二季',3,'/images/cover11.jpg','国民级户外竞技真人秀，兄弟团奔赴各地完成趣味任务挑战。',2024,'中国大陆','竞技/真人秀','8.3','每周五更新',78000000,0,'严敏','邓超 / 沙溢 / 颜人中','Keep Running Season 12','国语','连载中',245000,'2026-12-05 14:28:21'),
(12,'歌手 2024',3,'/images/cover12.jpg','华语乐坛实力歌手同台竞演，用现场演唱角逐年度歌王。',2024,'中国大陆','音乐/竞演','8.7','每周五直播',92000000,1,'洪涛','那英 / 周深 / 姚晓棠','Singer 2024','国语','连载中',321000,'2026-12-05 14:28:21'),
(13,'极限挑战 第九季',3,'/images/cover13.jpg','六位嘉宾在城市中完成隐藏任务，以幽默智慧展开脑力博弈。',2023,'中国大陆','真人秀','8.1','共12期',56000000,0,'严敏','黄磊 / 罗晋 / 张艺兴','Go Fighting Season 9','国语','已完结',198000,'2026-12-05 14:28:21'),
(14,'中国诗词大会',3,'/images/cover14.jpg','以诗词知识竞赛形式弘扬中华传统文化，选手同台比拼诗词积累。',2024,'中国大陆','文化/益智','8.9','共10期',43000000,0,'王文涛','龙洋 / 陈雷 / 沙桐','Chinese Poetry Conference','国语','连载中',167000,'2026-12-06 14:28:21'),
(15,'庆余年 动画版',4,'/images/cover15.jpg','同名小说改编动画，少年范闲的成长与冒险以二次元形式呈现。',2024,'中国大陆','热血/古风','8.5','共24集',67000000,1,'玄机科技','陈安 / 秦风','Joy of Life Animation','国语','连载中',142000,'2026-12-06 14:28:21'),
(16,'葬送的芙莉莲',4,'/images/cover16.jpg','精灵魔法使芙莉莲在勇者离去后踏上旅程，重新理解时间与情感。',2023,'日本','奇幻/治愈','9.3','共28集',54000000,1,'上司拓哉 / 植田佳奈','佐藤佐和 / 村田真奈','Frieren','日语','连载中',386000,'2026-12-07 14:28:21');

-- ----------------------------
-- 表结构 zhou_user
-- ----------------------------
DROP TABLE IF EXISTS `zhou_user`;
CREATE TABLE `zhou_user` (
  `zhou_id` int NOT NULL AUTO_INCREMENT,
  `zhou_username` varchar(50) NOT NULL COMMENT '用户名',
  `zhou_password` varchar(64) NOT NULL COMMENT '密码MD5加盐',
  `zhou_nickname` varchar(50) NOT NULL COMMENT '昵称',
  `zhou_phone` varchar(20) NOT NULL DEFAULT '' COMMENT '手机号',
  `zhou_email` varchar(100) NOT NULL DEFAULT '' COMMENT '邮箱',
  `zhou_role` varchar(20) NOT NULL DEFAULT 'user' COMMENT '角色 user/admin',
  `zhou_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`zhou_id`),
  UNIQUE KEY `zhou_username` (`zhou_username`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户表';

INSERT INTO `zhou_user` VALUES
(1,'admin','cfc39a33d5d67baca0520a7823e60da0','管理员','13800000001','admin@tencent.demo','admin','2026-12-07 14:28:21'),
(2,'zhou01','cfc39a33d5d67baca0520a7823e60da0','追剧小能手','13800000002','zhou01@tencent.demo','user','2026-12-07 14:28:21'),
(3,'zhou02','cfc39a33d5d67baca0520a7823e60da0','电影迷','13800000003','zhou02@tencent.demo','user','2026-12-07 14:28:21'),
(4,'zhou03','cfc39a33d5d67baca0520a7823e60da0','科幻爱好者','13800000004','zhou03@tencent.demo','user','2026-12-07 14:28:21'),
(5,'zhou04','cfc39a33d5d67baca0520a7823e60da0','综艺达人','13800000005','zhou04@tencent.demo','user','2026-12-07 14:28:21'),
(6,'zhou05','cfc39a33d5d67baca0520a7823e60da0','动漫少年','13800000006','zhou05@tencent.demo','user','2026-12-07 14:28:21'),
(7,'zhou06','cfc39a33d5d67baca0520a7823e60da0','深夜剧场','13800000007','zhou06@tencent.demo','user','2026-12-07 14:28:21'),
(8,'zhou07','cfc39a33d5d67baca0520a7823e60da0','纪录片控','13800000008','zhou07@tencent.demo','user','2026-12-07 14:28:21'),
(9,'zhou08','cfc39a33d5d67baca0520a7823e60da0','周末观影','13800000009','zhou08@tencent.demo','user','2026-12-07 14:28:21'),
(10,'zhou09','cfc39a33d5d67baca0520a7823e60da0','影视评论员','13800000010','zhou09@tencent.demo','user','2026-12-07 14:28:21');

-- ----------------------------
-- 表结构 zhou_comment
-- ----------------------------
DROP TABLE IF EXISTS `zhou_comment`;
CREATE TABLE `zhou_comment` (
  `zhou_id` int NOT NULL AUTO_INCREMENT,
  `zhou_video_id` int NOT NULL COMMENT '视频ID',
  `zhou_user_id` int NOT NULL COMMENT '用户ID',
  `zhou_content` varchar(500) NOT NULL COMMENT '评论内容',
  `zhou_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`zhou_id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='评论表';

INSERT INTO `zhou_comment` VALUES
(1,1,2,'胡歌的表演太有层次感了，整部剧的色调和配乐都很有年代味道。','2026-12-07 14:28:21'),
(2,1,3,'看完再去看了原着，电视剧改编得挺克制的，值得二刷。','2026-12-07 14:28:21'),
(3,2,2,'范伟老师那段独白封神，结尾的雪景让人久久不能平静。','2026-12-07 14:28:21'),
(4,2,9,'悬疑外壳下其实是关于时间与告别的故事，后劲很大。','2026-12-07 14:28:21'),
(5,3,4,'把黑暗森林法则拍出来了，叶文洁的选角非常贴合原著。','2026-12-07 14:28:21'),
(6,3,8,'特效进步明显，希望第二部能保持这个水准。','2026-12-07 14:28:21'),
(7,4,5,'张颂文演的太真实了，亦正亦邪的气场完全撑住了。','2026-12-07 14:28:21'),
(8,4,6,'近十年最好的国产犯罪剧之一，剧情节奏紧凑。','2026-12-07 14:28:21'),
(9,6,3,'视效是中国科幻的里程碑，刘培强的故事线很感人。','2026-12-07 14:28:21'),
(10,6,4,'带着孩子看了两遍，孩子特别喜欢太空电梯那段。','2026-12-07 14:28:21'),
(11,7,9,'沈腾和雷佳音的对手戏太有意思了，笑中带泪。','2026-12-07 14:28:21'),
(12,11,5,'每期都追，嘉宾之间的默契越来越好了。','2026-12-07 14:28:21'),
(13,12,6,'现场直播的紧张感是录播比不了的，歌手状态都很好。','2026-12-07 14:28:21'),
(14,16,8,'芙莉莲的慢叙事很治愈，看完想去重温一遍。','2026-12-07 14:28:21'),
(15,15,7,'动画打斗场面流畅，配色也很舒服。','2026-12-07 14:28:21'),
(16,5,2,'张若昀把范闲的机智和无奈都演出来了。','2026-12-07 14:28:21');

-- ----------------------------
-- 表结构 zhou_favorite
-- ----------------------------
DROP TABLE IF EXISTS `zhou_favorite`;
CREATE TABLE `zhou_favorite` (
  `zhou_id` int NOT NULL AUTO_INCREMENT,
  `zhou_user_id` int NOT NULL COMMENT '用户ID',
  `zhou_video_id` int NOT NULL COMMENT '视频ID',
  `zhou_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`zhou_id`),
  UNIQUE KEY `zhou_uk_fav` (`zhou_user_id`,`zhou_video_id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='收藏表';

INSERT INTO `zhou_favorite` VALUES
(1,2,1,'2026-12-07 14:28:21'),
(2,2,2,'2026-12-07 14:28:21'),
(3,2,6,'2026-12-07 14:28:21'),
(4,3,1,'2026-12-07 14:28:21'),
(5,3,7,'2026-12-07 14:28:21'),
(6,3,9,'2026-12-07 14:28:21'),
(7,4,3,'2026-12-07 14:28:21'),
(8,4,6,'2026-12-07 14:28:21'),
(9,5,4,'2026-12-07 14:28:21'),
(10,5,11,'2026-12-07 14:28:21'),
(11,6,12,'2026-12-07 14:28:21'),
(12,6,16,'2026-12-07 14:28:21'),
(13,7,15,'2026-12-07 14:28:21'),
(14,8,2,'2026-12-07 14:28:21'),
(15,8,16,'2026-12-07 14:28:21'),
(16,9,7,'2026-12-07 14:28:21');

-- ----------------------------
-- 表结构 zhou_history
-- ----------------------------
DROP TABLE IF EXISTS `zhou_history`;
CREATE TABLE `zhou_history` (
  `zhou_id` int NOT NULL AUTO_INCREMENT,
  `zhou_user_id` int NOT NULL COMMENT '用户ID',
  `zhou_video_id` int NOT NULL COMMENT '视频ID',
  `zhou_progress` int NOT NULL DEFAULT '0' COMMENT '观看进度百分比',
  `zhou_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`zhou_id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='观看历史表';

INSERT INTO `zhou_history` VALUES
(1,2,1,85,'2026-12-07 14:28:21'),
(2,2,3,42,'2026-12-07 14:28:21'),
(3,2,6,100,'2026-12-07 14:28:21'),
(4,3,7,60,'2026-12-07 14:28:21'),
(5,3,9,100,'2026-12-07 14:28:21'),
(6,3,10,25,'2026-12-07 14:28:21'),
(7,4,3,90,'2026-12-07 14:28:21'),
(8,4,6,100,'2026-12-07 14:28:21'),
(9,5,4,75,'2026-12-07 14:28:21'),
(10,5,11,30,'2026-12-07 14:28:21'),
(11,6,12,100,'2026-12-07 14:28:21'),
(12,6,16,55,'2026-12-07 14:28:21'),
(13,7,15,80,'2026-12-07 14:28:21'),
(14,8,2,100,'2026-12-07 14:28:21'),
(15,8,16,45,'2026-12-07 14:28:21'),
(16,9,7,70,'2026-12-07 14:28:21');
