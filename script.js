/* ==========================================================================
   Birthday Memory V2.0
   原生 JavaScript · 无第三方依赖
   --------------------------------------------------------------------------
   内容配置区：下半部分所有 const（SITE、photoData、memories……）都可以直接改。
   建议只修改数据，不要改后面的交互逻辑。
   ========================================================================== */
'use strict';

/* ==========================================================================
   01. 内容配置区（替换照片、文字、题目、信件，只改这里）
   ========================================================================== */

/** 站点基础信息 */
const SITE = {
  friendName: '土方大猪妞',
  birthdayDate: '2027.01.01',
  musicSrc: 'assets/music/gentle-music.mp3',
  storagePrefix: 'birthdayMemoryV2',
  shareTitle: 'Birthday Memory · 把今天写成我们的一页',
  shareText: '一份藏在纸张、照片和五颗星星里的生日回忆手账，慢慢看。',
  finalBlessing: {
    title: '生日快乐，我最重要的好闺蜜。',
    text: '愿这一年，快乐不用等，好事会发生。要是偶尔不开心，也可以随时来找我——毕竟，入场券永久有效。'
  }
};

/**
 * 照片数据：共 20 张。
 * 替换方法：
 * 1. 把真实照片命名为 photo-01.jpg 至 photo-20.jpg 放进 assets/photos/；
 * 2. 或者直接改下面的 src；
 * 3. title / note / date 改成真实内容，secret 照片可自定义隐藏留言。
 * layout 可选：feature（精选大图）/ portrait / square / landscape / tall。
 */
const photoData = [
  {
    id: 'photo-01',
    src: 'assets/photos/photo-01.jpg',
    date: '2024.06',
    title: '我们超绝十人密室逃脱日',
    note: '这是我们第一次玩密室逃脱，那一天很开心，这么多好朋友在一起哈哈哈，这好像也是我们第一次双人单独合照',
    alt: '01：第一张合照',
    layout: 'feature',
    tilt: -0.6
  },
  {
    id: 'photo-02',
    src: 'assets/photos/photo-02.jpg',
    date: '2024.07',
    title: '超绝电影计划',
    note: '那是我们的第一个电影计划，之后还有很多很多次，当时我路过发现了在名创优品偷偷照镜子的你，那个热烈的夏天就这样开始了。',
    alt: '02：爱照镜子的土方',
    layout: 'feature',
    tilt: 0.7
  },
  {
    id: 'photo-03',
    src: 'assets/photos/photo-03.jpg',
    date: '2024.06',
    title: '好青春的大合照',
    note: '那是我们一起去看高三喊楼后留下的大合照，当时突然宣布第二天放假大家都高兴坏了，模糊的像素记录着再也回不去的美好时光。',
    alt: '示例照片 03：一张舍不得删的随手拍',
    layout: 'feature',
    tilt: -0.3
  },
  {
    id: 'photo-04',
    src: 'assets/photos/photo-04.jpg',
    date: '2024.03',
    title: '土方loopy',
    note: '谁说那年生竞我没有你的照片，这不还有你偷偷在我手机留下的自拍吗，那时候我记得你和三毛之间还留着青涩和甜蜜哈哈哈，我喜欢那天的午餐面包',
    alt: '示例照片 04：风把头发吹乱了',
    layout: 'square',
    tilt: 1.1
  },
  {
    id: 'photo-05',
    src: 'assets/photos/photo-05.jpg',
    date: '2024.2025.2026',
    title: 'P大生日全勤奖！',
    note: '天呐，土方你真的是我高中三年全部生日唯一一个都全勤的人！哈哈哈年年都有你，感谢你陪我走过那么热烈的三年。',
    alt: '示例照片 05：我们走过的普通街角',
    layout: 'tall',
    tilt: -0.9
  },
  {
    id: 'photo-06',
    src: 'assets/photos/photo-06.jpg',
    date: '2024.01',
    title: '第一次跨年',
    note: '这是我们的第一次跨年耶，现在回头看我制作的这个跨年回忆小漫画哈哈哈，你们真的都是我很重要的人。',
    alt: '示例照片 06：坐下来，聊了很久',
    layout: 'landscape',
    tilt: 0.5
  },
  {
    id: 'photo-07',
    src: 'assets/photos/photo-07.jpg',
    date: '2024.09',
    title: '运动会',
    note: '哦买噶这是一张运动会小全家福~当时的H笑的好阳光呀，我很怀念那段日子，四人组变了又变，你我一直在。',
    alt: '示例照片 07：那张看了很多遍的照片',
    layout: 'portrait',
    tilt: -1.4,
    secret: true,
    secretMessage: '哈哈哈居然被你发现了隐藏留言，这张照片我看了很多遍，很阳光，我们还拍了H的一人一步复原魔方，很棒的运动会'
  },
  {
    id: 'photo-08',
    src: 'assets/photos/photo-08.jpg',
    date: '2024.10',
    title: '被黄颖抓去自行车队',
    note: '我们和文件偷偷去看社团汇演，结果阴差阳错的加入了自行车队哈哈哈哈，对了土方，那段日子我遭遇了人生第一次的打入楼事件，谢谢你一直陪着我，陪着我走出那段阴霾。',
    alt: '示例照片 08：恰好一起笑出声',
    layout: 'square',
    tilt: 0.8
  },
  {
    id: 'photo-09',
    src: 'assets/photos/photo-09.jpg',
    date: '2024.11',
    title: '看着情人肩靠肩',
    note: '遇见缘酸辣粉计划！当时我觉得这个照片和那个bgm超级契合！我喜欢一起出去吃计划！！！好怀念呀',
    alt: '示例照片 09：天色暗下来之前',
    layout: 'landscape',
    tilt: -0.4
  },
  {
    id: 'photo-10',
    src: 'assets/photos/photo-10.jpg',
    date: '2026.06',
    title: '谁在我手机留下自拍',
    note: '厦门计划！真是很开心的出发，该说不说土方你留下的这张自拍很美！得到了帅哥认可~好想再跟大家一起出去玩呀',
    alt: '示例照片 10：路边买到的小东西',
    layout: 'portrait',
    tilt: 1.2
  },
  {
    id: 'photo-11',
    src: 'assets/photos/photo-11.jpg',
    date: '2024.11.17',
    title: '校庆！',
    note: '我超级喜欢这张合照，我终于体验当小白脸了哈哈哈！校庆的整个筹备彩排演出的经历都好难忘呀，真是充满了很多很多的感动，一起被被黄颖骂，一起戴隐形眼镜，一起上课出来彩排，蒋垚方出来一下',
    alt: '示例照片 11：你认真做事的侧脸',
    layout: 'square',
    tilt: -0.7
  },
  {
    id: 'photo-12',
    src: 'assets/photos/photo-12.jpg',
    date: '2024.12',
    title: '土毛尿尿计划',
    note: '这是小尿酸加入的第一次四人组计划！跳广场舞，挑丽丽春小珠子哈哈哈，还有很多很多计划！',
    alt: '示例照片 12：一场没有目的的散步',
    layout: 'landscape',
    tilt: 0.3
  },
  {
    id: 'photo-13',
    src: 'assets/photos/photo-13.jpg',
    date: '2024.12',
    title: '土方掉头记',
    note: '哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈这是厦大研学计划，刚好是两年前的今天，笑死了土方你的脖子柔韧性很好',
    alt: '示例照片 13：被光照亮的半张桌子',
    layout: 'portrait',
    tilt: -1.1,
    star: true
  },
  {
    id: 'photo-14',
    src: 'assets/photos/photo-14.jpg',
    date: '2025.01',
    title: '哪来的三只小野猫',
    note: '听好多遍小情歌都没得我们甜~这是当时红衣女子计划的BGM，我们又走过了一年',
    alt: '示例照片 14：一起等过的那班车',
    layout: 'square',
    tilt: 0.9
  },
  {
    id: 'photo-15',
    src: 'assets/photos/photo-15.jpg',
    date: '2025除夕夜',
    title: '过年王者计划！',
    note: '超级超级怀念啊啊啊，这真的是超级有年味的一年，和好朋友们打王者过年耶耶耶，今年也要这样！我已经开始期待了土方，小鸡，小凯，章相邻，还有帅哥颜霖，真的是超级超级好的五排呀',
    alt: '示例照片 15：记不清聊了什么的一天',
    layout: 'landscape',
    tilt: -0.6
  },
  {
    id: 'photo-16',
    src: 'assets/photos/photo-16.jpg',
    date: '2025.02',
    title: '迟到四十分的哪吒计划',
    note: '哦吼吼当时真的从床上惊醒居然迟到了四十分钟，不过那天真的是超级开心，是一个我们的一玩一整天是否记得，我们俩和小鸟算，那天晚上还去吃了豪客来，累了就在蜜雪冰城玩手机，我们真是契合的随性灵魂啊',
    alt: '示例照片 16：镜头里的小小恶作剧',
    layout: 'portrait',
    tilt: 1.3
  },
  {
    id: 'photo-17',
    src: 'assets/photos/photo-17.jpg',
    date: '2025.05',
    title: '第1234张拍立得',
    note: '土方我跟你说，这是我的第一张拍立得，真的很喜欢！首先呢是因为我的哪一张是一个最好，其次是因为照片里的人是我们',
    alt: '示例照片 17：下雨天也不算什么',
    layout: 'square',
    tilt: -1.0
  },
  {
    id: 'photo-18',
    src: 'assets/photos/photo-18.jpg',
    date: '2025.02',
    title: '文艺土方',
    note: '我噻我在相册翻到这张照片都惊呆了，真的很文艺很美！这个是哪吒计划那天，咱们三个去天台上拍的，摄影师简直是一个天才！！是谁呢哦吼吼',
    alt: '示例照片 18：背影也要并排走',
    layout: 'landscape',
    tilt: 0.4
  },
  {
    id: 'photo-19',
    src: 'assets/photos/photo-19.jpg',
    date: '2025.03',
    title: '野餐！',
    note: '天哪我们的计划真的是很丰富，不只有电影逛街，还有这么这么酷的超绝计划，那天的野餐很开心！我又开始怀念安溪的北京烤鸭了。这张照片的土方也是完全清新文艺片女主来的',
    alt: '示例照片 19：想留到很久以后',
    layout: 'portrait',
    tilt: -0.8
  },
  {
    id: 'photo-20',
    src: 'assets/photos/photo-20.jpg',
    date: '2025.09',
    title: '属于青春的大合照',
    note: '这是去年运动会上的超绝拍立得，上面都是出现在我高中三年热烈的生命中很重要很重要的人，我无比怀念那段时光，无比怀念照片中的人。土方我想你了',
    alt: '示例照片 20：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  },
  {
    id: 'photo-21',
    src: 'assets/photos/photo-21.jpg',
    date: '2024.12',
    title: '这才是最早的合照',
    note: '这是我们四人组第一次合照，当时我们都好青涩呀，高中才刚刚开始',
    alt: '示例照片 21：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  },
  {
    id: 'photo-22',
    src: 'assets/photos/photo-22.jpg',
    date: '2025.07',
    title: '罗小黑计划',
    note: '为什么选这张呢，因为这好像是我们超级多计划中很平常的一次，没有那么多波折的情节和过多的纪念，却仍是有很多笑声和很多幸福的瞬间，故事的主人公仍是我们',
    alt: '示例照片 22：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  },
  {
    id: 'photo-23',
    src: 'assets/photos/photo-23.jpg',
    date: '2025.02',
    title: '超绝豪客来计划',
    note: '有没有人觉得那天去吃豪客来拍的照片都很文艺呀，我很怀念那些那些平常又幸福的瞬间，我们一起度过',
    alt: '示例照片 23：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  },
  {
    id: 'photo-24',
    src: 'assets/photos/photo-24.jpg',
    date: '2025.10',
    title: '成人礼',
    note: '高三成人礼那天的土方换上了漂亮的马面裙礼服，当时我都有点不认识了，真的很美，也有些恍惚，孩童一样青涩懵懂的我们居然真的要长大了，时光流水换人颜，一年又一年',
    alt: '示例照片 24：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  },
  {
    id: 'photo-25',
    src: 'assets/photos/photo-25.jpg',
    date: '2026.01.01',
    title: '去年今日的超绝小狗生日礼',
    note: '哦买噶再看一次还是被我当时的手工能力惊艳，真的是一个心灵手巧的颜霖哦吼吼，土方每年的生日礼物你的都是我做的最用心的！',
    alt: '示例照片 25：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  },
  {
    id: 'photo-26',
    src: 'assets/photos/photo-26.jpg',
    date: '2027.01.01',
    title: '时间走到今天……',
    note: '超绝土方2027秋冬高定礼物！！怎么样，打开的时候是不是很惊喜呀，我真的很用心准备了很久！我也因此学会了很多新技能，网页开发，后端调试，还有调教臭AI哈哈哈。土方！生日快乐啊！',
    alt: '示例照片 26：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  },
  {
    id: 'photo-27',
    src: 'assets/photos/photo-27.jpg',
    date: '2027.01.01',
    title: '生日快乐',
    note: '生日快乐！土方大猪妞！愿你的每一天都充满快乐和惊喜！！！',
    alt: '示例照片 27：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  },
];

/** 时间轴：至少 6 个节点，photoId 对应上面的照片。 */
const memories = [
  {
    date: '2024.12',
    tag: '第一张合照',
    title: '故事的开始',
    text: '这是我们四人组第一次合照，当时我们都好青涩呀，高中才刚刚开始',
    photoId: 'photo-21'
  },
  {
    date: '2025.07',
    tag: '一起看电影',
    title: '我们的很多很多计划',
    text: '为什么选这张呢，因为这好像是我们超级多计划中很平常的一次，没有那么多波折的情节和过多的纪念，却仍是有很多笑声和很多幸福的瞬间，故事的主人公仍是我们',
    photoId: 'photo-22'
  },
  {
    date: '2025.02',
    tag: '难忘瞬间',
    title: '超绝豪客来计划',
    text: '有没有人觉得那天去吃豪客来拍的照片都很文艺呀，我很怀念那些那些平常又幸福的瞬间，我们一起度过',
    photoId: 'photo-23'
  },
  {
    date: '2025.12',
    tag: '成人礼',
    title: '一拜天地',
    text: '高三成人礼那天的土方换上了漂亮的马面裙礼服，当时我都有点不认识了，真的很美，也有些恍惚，孩童一样青涩懵懂的我们居然真的要长大了，时光流水换人颜，一年又一年',
    photoId: 'photo-24'
  },
  {
    date: '2026.01.01',
    tag: '去年今日',
    title: '原来已经一起走了这么久',
    text: '哦买噶再看一次还是被我当时的手工能力惊艳，真的是一个心灵手巧的颜霖哦吼吼，土方每年的生日礼物你的都是我做的最用心的！',
    photoId: 'photo-25'
  },
  {
    date: '今天',
    tag: '现在',
    title: '时间走到这里',
    text: '超绝土方2027秋冬高定礼物！！怎么样，打开的时候是不是很惊喜呀，我真的很用心准备了很久！我也因此学会了很多新技能，网页开发，后端调试，还有调教臭AI哈哈哈。土方！生日快乐啊！',
    photoId: 'photo-26'
  }
];

/** 随机回忆抽签：可以自由增删，每次会尽量抽到不同的一条。 */
const randomMemories = [
  {
    tag: '回忆便签 · 初见',
    date: '2023.09 · 第一次见面',
    text: '开学日，我们还不认识呢，但是我和坤坤的一袭橙衣有没有直进你心呢哈哈哈，我们第一次熟络开可能是你的土方教吧哈哈哈。感觉鸵鸟教已经是上辈子的事了'
  },
  {
    tag: '回忆便签 · 出门',
    date: '2024.11 · 一次出门',
    text: '那是一个期中考后的公交车计划，公交车开到哪里我们就去哪里，随风而行，我的酱香饼还掉到手机上'
  },
  {
    tag: '回忆便签 · 笑点',
    date: '2026.12 · 只有我们懂',
    text: '谁手这么多禁了我的孙权'
  },
  {
    tag: '回忆便签 · 日常',
    date: '2025.05 · 普通的一天',
    text: '很普通的平常，那是我们一起去县政府旁边的重庆小面吃饭，还买了喜茶，是我们那么多回忆里微不足道的那一个，不知道为什么我记这么久'
  },
  {
    tag: '回忆便签 · 照片',
    date: '2025.09 · 一张照片',
    text: '照片的话，我选高三运动会的那张拍立得，当时真的很开心，但是有一个光头大天很丑'
  },
  {
    tag: '回忆便签 · 小事',
    date: '2023.12',
    text: '小事？很多欸，那我觉得是足球吧，我不行了，好了这次以后谁都不能再提起'
  },
  {
    tag: '回忆便签 · 分别之前',
    date: '2026.09 · 那天傍晚',
    text: '我的今年生日，那一次的分别我真的缓了好久，真的要说再见了吗'
  },
  {
    tag: '回忆便签 · 未来',
    date: '2027…… · 留一张空白',
    text: '我下定决心，赌你我都有光明的未来！'
  }
];

/** 默契测试：3 道选择题，correct 是正确选项的索引（从 0 开始）。 */
const quizQuestions = [
  {
    question: '谁是世界上最帅之人',
    options: [
      '宇宙帅哥颜霖',
      '傻土方',
      '你的黑猪老公'
    ],
    correct: 0,
    feedbackCorrect: '答对啦。就是本人~你很识相',
    feedbackWrong: '？很显然是颜霖啊这都能错',
  },
  {
    question: '如果我暗恋的人突然出现在我面前，我会怎么做？',
    options: [
      '“装的云淡风轻，实则心里暗流涌动”',
      '“面红耳赤的大喊大叫”',
      '“直接强吻他”'
    ],
    correct: 0,
    feedbackCorrect: '闺蜜你懂我',
    feedbackWrong: '你继续，你把我想成啥了',
  },
  {
    question: '我们见面第一句话会是',
    options: [
      '哈喽哈喽好久不见土方',
      '土方你是谁！！！！！',
      '谁家猪妞跑出来了'
    ],
    correct: 1,
    feedbackCorrect: '哈哈哈哈哈哈是你懂我',
    feedbackWrong: '土方是谁？',
  }
];

/** 生日信：每个数组元素是一段，可以增删；【】里的内容请替换。 */
const birthdayLetter = [
  '亲爱的朋友：',
  '今天是一个值得好好庆祝的日子。先把烦恼放在门口，鞋也不用摆得太整齐。',
  '我很喜欢我们之间那种不用太用力的相处：可以很久不见，见面还是能接上话；可以各忙各的，回头又分享一堆废话。',
  '新的一岁，愿你睡得好、吃得好、笑点依然很低；想做的事有回音，想见的人能见到，偶尔偷懒也不会心虚。',
  '如果哪天觉得世界有点吵，就来找我坐一会儿。不用带礼物，也不用想好开场白。',
  '生日快乐。愿这一年，继续有很多值得被拍下来、也值得被记住的普通日子。（我实在来不及写大作文了soory）'
];
const birthdaySignature = '—— 颜霖大帅哥\n2027.01.01';

/** 未来约定：每项都可以点击盖章，状态会保存在 localStorage。 */
const futurePromises = [
  {
    id: 'promise-01',
    title: '一起去一次没去过的地方',
    note: '不用很远。哪怕只是换一条街走，也算新的地图。'
  },
  {
    id: 'promise-02',
    title: '一起完成一件拖了很久的小事',
    note: '把“改天吧”改成具体的某一天。'
  },
  {
    id: 'promise-03',
    title: '再拍一张正式的合照',
    note: '穿得认真一点，或者笑得更傻一点。'
  },
  {
    id: 'promise-04',
    title: '继续制造新的普通回忆',
    note: '没有主题，没有 KPI，只是继续一起浪费时间。'
  }
];

/** 隐藏结局：集齐五颗星后才会渲染，内容组合了信、照片和未来约定。 */
const hiddenEnding = {
  letter: [
  `土方，你真的看到了这里，这里真的有大作文哈哈哈`,
  ``,
  `首先呢，我要祝你一个超绝无敌生日大快乐哈哈哈，生日快乐呀，土方`,
  ``,
  `真的很幸运，能够在我的人生中遇见这样一个小女孩，哦，不不不，小猪妞吧，`,
  `来陪我度过生命中热烈的三年和更多更多年，谢谢你土方很幸运遇见你。`,
  ``,
  `我们这些年来经历的真的很多很多，我们也有过不和也有过争吵，`,
  `但是更多的是包容，感恩与爱。如果要一一道来的话，`,
  `这篇将会是一个超级长的大作文，因为我们之间真的发生过很多很多，`,
  `但是我有一些事就是真的是很想说，回忆的漩涡将我吞没～`,
  ``,
  `回想我们的初见，还记得吗？那是在高一，我们完全不熟诶当时，`,
  `好神奇，我们是怎么变得这么熟的，可能是相似的，有趣的，灵魂之间的相互吸引吧。`,
  `我记得当时年幼的有点呆傻的，我创办了一个鸵鸟教哈哈哈，`,
  `当时同样也略微呆傻的你，成为了一个副教皇，是不是哈哈哈哈，还记得吗？`,
  `这段让人有些哭笑不得的历史，不过那段时间真的是很纯粹，很开心，`,
  `刚刚上高中，什么都不懂，青头白脸的，但是能遇到这样几个很好的朋友，`,
  `我真的是感觉非常幸运。然后慢慢的我们就开始变熟了，真的是很奇妙的过程，`,
  `具体想来也忘记这是如何变来，好像是水到渠成吧。`,
  `我们就一起吃饭，一起开玩笑，一起聊八卦，一起吃瓜，一起干很疯很傻的事，`,
  `一起蹲在走廊，笑到起不了身哈哈哈哈。`,
  `你真的是一个很爱笑的小女孩，特别开朗，特别阳光，完全阳光大猪妞来的`,
  ``,
  `然后呢？我们也慢慢的一起出去玩，我们的生活变得丰富而有趣了起来，`,
  `现在回想起来，高中的那么多的丰富与有趣，都有你的参与，大大小小的活动，`,
  `很多很多的计划都有你的身影，谢谢你这么浓墨重彩的走进了我的青春，`,
  `走进了我的世界，留下了很重很重的一笔。`,
  `我记得高一下学期，我最期待的就是每周四的中午出去吃的计划，你还记得吗？`,
  `那简直是我一周中最开心的一天了，那天下午的第一节是音乐课，`,
  `那天中午我们可以一起吃饭，一起玩，可以开开心心的聊天，可以一直笑，一直开心着，`,
  `我们去吃螺蛳粉，你还给小光头的外号取成了那个，我都不好意思说，`,
  `我们一起去逛翰墨书屋，我们一起探索新的店，我们一起看看这些一中门口的吃的到底好不好吃，`,
  `我好怀念那里的味道，我好怀念那一个个充满阳光的中午。`,
  `然后时间继续往前，时光慢慢流淌，来到了高一的暑假，`,
  `那个真的是我整个高中最快乐的暑假了，首先呢，`,
  `就是因为我考了一个年级第五名真的是我的巅峰水平哈哈哈，当时知道之后就很开心，`,
  `我们一起去玩桌游，然后一起去看电影，我记得那时候的风都是很温柔的，阳光很和煦，`,
  `而且我还要去长沙，一切的一切都走向了最幸福的时刻，当时真的很开心，`,
  `然后在那个暑假我还跟大陆楼进行了一个短，但是也挺开心的恋爱，`,
  `或许根本不算恋爱吧，但是在我看来应该算是。`,
  ``,
  `然后就是高二开学那个运动会，现在想来已经云淡风轻了，`,
  `但是当时的我真的是陷入黑暗般，大陆楼的一张纸条，一段信息，就让我痛得撕心裂肺，`,
  `当时还有一个班班有歌声，那个时候我好像没有跟你说，当时呢，我坐在大陆，`,
  `然后后面他说他很热，让我不要靠近他，然后呢，在准备候场的时候，`,
  `他遇到了个小凯就过去跟他抱抱，当时我真的心痛到说不出话，我目睹了这一切，`,
  `但是我只能坐在座位上悄悄流泪，大家都在为运动会开心，`,
  `都在为班班有歌声的比赛而激动着，只有我悄然落泪。`,
  `有一句歌词，不知道你有没有听过？`,
  ``,
  `“当阳光败给阴霾，是你拼命为我拨开”`,
  ``,
  `你是那个人，土方`,
  ``,
  `我这个深藏心底的秘密，只跟你一个人说过，没有第二个人知道，`,
  `当时你真的是我最亲密的人了，我当时真的只有你了。真的很谢谢你。`,
  `土方接住了我的所有情绪，在我最脆弱最痛苦的时候安慰我，拥抱我，`,
  `在国庆的时候跟我出去玩，在接下来日子里依旧欢声笑语，是你温柔的陪伴，`,
  `一点一点的治愈了我，带我走出那段阴霾，谢谢你，土方，`,
  `如果生命中只会遇到几个贵人，你肯定是其中之一。`,
  `那段时间我过的真的很痛苦，整宿都睡不着，我想不明白为什么我很伤心，`,
  `但是我很无力，我什么都干不了，我只能眼睁睁的看着时间流过去，`,
  `那次的月考，我考了班级最后一名，非常差，我很难过，但是你的存在，`,
  `我们依旧一起吃饭，我们依旧一起下学，我有什么心事都跟你说，`,
  `你也一点一点的听我说，一点一点的安慰我，谢谢你。`,
  `至于我是什么时候有点走出来的呢？可能是校庆吧。`,
  `2024年的时候，我们是一个百年校庆对不对，我记得那时候国庆的时候呢，`,
  `我们跟文件去偷看那个社团汇演的一个彩排，结果火影直接找到了，`,
  `我们直接要让我们加入那个自行车队哈哈哈哈，但是他还说我是最帅的，`,
  `你是最美的，你还记得吗？我们被迷的鬼迷心窍就同意了哈哈哈哈，`,
  `然后校庆的整个时光我都觉得是非常美好的，真的，特别是逃课去排练，`,
  `那个是感觉最棒的，没人觉得吗？我还记得特别印象深刻的那一个下午，`,
  `要突然说要排练什么送花是不是？然后呢？那天呢？`,
  `只有我我一个人知道你们没有人知道，黄颖就叫我去通知你们，`,
  `然后我就来到11班门口，我就说蒋垚方出来一下下去排练哈哈哈哈，`,
  `当时你还在滴眼药水，记得吗，我根本憋不住笑，`,
  `我说完我就赶紧跑到后门去笑了，真的笑死了，然后你也从后门憋着笑出来，`,
  `现在回想起来真好啊，真好啊，然后我们两个就一起去叫文件，`,
  `然后一起去排列，有没有觉得很爽呢？逃课去排练，然后你还摔倒了，记得吗？`,
  `李金江还问你痛不痛？你那时候哭也不是笑也不是真的，哈哈哈，`,
  `这个那个表情看起来又像哭又像笑的。然后呢排列五我们没有回去上课，`,
  `我们就去食堂先吃饭，吃完饭就去图书馆，哎，`,
  `总之来说就是一个非常开心非常开心的逃课去排练计划，`,
  `当时的校庆在一中的排面很大，说是要校庆彩排的话上课也不用去上了，`,
  `啥都不用了哈哈哈，然后校庆那一天也感觉非常棒，`,
  `那是我第一次戴隐形眼镜，我们一起去杏花眼镜戴，一起去新华眼镜摘，`,
  `我们一起经历过排练的等待，一起骂过导演，一起被黄颖骂，`,
  `一起偷偷出去吃早餐，一起在体育馆门口排练黄颖来了我们要怎么说，`,
  `不知道这么多，你还记不记得我是印象很深刻。`,
  `校庆的那一天的光真的是很耀眼，我真的会记得很久很久，`,
  `我要一步一步往上爬，那么多感动，那么多泪，给年少的我一点小小的震撼。`,
  `接着时间往后流，高二下学期，我们又经历了很多很多的计划，`,
  `小尿酸家计划，野餐计划好多好多，对了，那年过年我们一起玩王者荣耀，`,
  `那时候真的好开心啊，那真的是我觉得年味爆棚的一次过年，觉得吗？`,
  `当时呢？我是在老家的，然后呢？我们一起在，那时候好像是大年初一吧，`,
  `然后我们一起五排有小鸡，小凯，张香玲，还有你跟我，`,
  `但是我玩的居然还是赵怀真哎，有没有很惊呆？哈哈哈，`,
  `很开心很开心，希望今年继续哈，谁都不许跑`,
  ``,
  `然后就是高二下依旧是一个超级多计划爆棚，`,
  `我最印象深刻的就是劳动节后的十佳歌手计划，或许只对我来说印象深刻吧，`,
  `对你或许没有，当时我真的是对大天真的是被迷的神魂颠倒。`,
  `我记得那是一个周六，然后呢，下午自习完阳光还是很明媚的，`,
  `然后呢我们就去操场跑步，我还跑了五圈呢，你记得不？然后呢？`,
  `那天我也是超级高效率的，回家洗澡吃饭，然后去买了那个一点点，`,
  `那天晚上我就超级开心的去看十佳歌手，哈哈哈，看完十佳歌手，`,
  `我们就拍了孤单星球，有没有那个时候真的是我超级超级超级的青春感受，`,
  `我偷偷的把头靠在大天的肩膀上，当时我真的心跳加速哈哈哈哈，`,
  `然后我们就一起去吃了，我是酸辣粉，很开心的一个周六。`,
  `然后你还记得野餐计划吗？也是非常开心的，我们各自带了好吃的，`,
  `然后一起去吃，我们还遇到了吴伟杰呢，在跑步还是骑自行车啊，`,
  `那一天呢，也是一个我的前妻尿壶死亡日，我的尿壶完全从我的书包一飞而出，`,
  `然后被小汽车压扁哈哈哈哈，时光流淌，慢慢往前，我们就高三了，`,
  `高三或许压力比较大吧，好像你就没有那么多参加我们的计划了，`,
  `但是我们依旧一起吃饭一起玩，其实还是有很多很多的计划的，`,
  `就像那个响亮专家清明节河里电影计划，还有土方的生日计划等等等等。`,
  ``,
  `然后我们就长大了，很神奇吧，真的是一眨眼的功夫，`,
  `好像我们的孩童时期，我们的高一时期宛若昨日呢，我们一下就长大了，`,
  `我们站在大学的校园。在大学，我每天聊天最多的人就是你，`,
  `我们分享着每天的喜怒哀乐，分享自己遇到了什么烂人，`,
  `然后一起分享着搞笑的视频，分享自己起不来的痛苦感受，`,
  `分享自己的早八，分享自己在学校遇到了那么多那么多，`,
  `但是你给我分享的灭霸真的很低质量。`,
  `然后我们还举行了好几次的出去吃计划，虽然是一个线上的出去吃，`,
  `但是我觉得还是感觉很不错，谢谢你的陪伴，土方。`,
  `然后呢，时间来到了一个今天，也就是你的生日，土方，生日快乐呀。`,
  `今天是一个我们一起过的第四个生日，对不对，时间很快，我们共同经历着彼此的成长。`,
  `你19岁了。有没有觉得我的生日礼物的制作水平一直在精进呢，`,
  `越来越棒，越来越好，有没有哈哈哈哈，好了好了，不再自夸了，`,
  `这篇大作文呢，也慢慢的走到尾声了，真的写了很久哦。`,
  `最后的最后，我很真诚的对你说，土方，你真的是我很好很好很好的朋友，`,
  `感谢你出现在我的生命，我会一直爱你！哦，这不是表白哈，`,
  `不要太自作多情了，我拒绝你，sorry，`,
  `你在夺得我的青睐的过程中呢败给了薄荷猪，很遗憾。`,
  ``,
  `生日快乐，土方！2027，你继续！`,
  ],
  photoId: 'photo-27',
  photoNote: '生日快乐土方！',
  promiseTitle: '未来约定 · 永远保留一个位置',
  promiseText: '不管以后多忙、多远，记得给彼此留一个可以随时坐下来的位置。这个约定不需要盖章，也不会过期。'
};

/** 五颗星星的线索（会显示在星星收集册里）。 */
const starHints = [
  {
    id: 'hero',
    label: '开场里的星星',
    hint: '第 1 颗：开场里，除了礼物，还有一点会眨眼的光。'
  },
  {
    id: 'photos',
    label: '照片墙里的星星',
    hint: '第 2 颗：照片墙的某卷胶带下面，好像藏着一颗星。'
  },
  {
    id: 'draw',
    label: '抽签区的星星',
    hint: '第 3 颗：随机回忆的纸条堆旁边，有一颗星星在偷看。'
  },
  {
    id: 'quiz',
    label: '默契测试后的星星',
    hint: '第 4 颗：做完默契小测试，它才会出现。'
  },
  {
    id: 'promises',
    label: '未来约定区的星星',
    hint: '第 5 颗：未来约定区的标题旁边，有一颗星在等盖章。'
  }
];

/* ==========================================================================
   02. 常量、工具函数与状态
   ========================================================================== */

const STORAGE_KEYS = {
  stars: `${SITE.storagePrefix}.stars.v1`,
  promises: `${SITE.storagePrefix}.promises.v1`,
  quiz: `${SITE.storagePrefix}.quiz.v1`,
  letter: `${SITE.storagePrefix}.letter.v1`
};

const VALID_STAR_IDS = starHints.map((item) => item.id);
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const state = {
  stars: new Set(),
  promises: new Set(),
  quizCompleted: false,
  quizAnswers: [],
  letterOpened: false,
  currentPhotoIndex: -1,
  lastFocus: null,
  musicPlaying: false,
  musicLoading: false,
  musicErrorShown: false,
  drawCount: 0,
  randomBag: [],
  letterTyping: false,
  letterTimer: null,
  letterFullTextShown: false,
  audioFadeTimer: null,
  storageWarned: false
};

let quizIndex = 0;
let quizLocked = false;
let quizAnswers = [];
let lightboxSecretTaps = [];
let secretCardTimer = null;
let toastTimer = null;
let confettiFrame = null;
let confettiParticles = [];
let confettiContext = null;
let revealObserver = null;
let progressTicking = false;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const pad2 = (number) => String(number).padStart(2, '0');

function escapeHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeStorageGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    warnStorageOnce();
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    warnStorageOnce();
    return false;
  }
}

function warnStorageOnce() {
  if (state.storageWarned) return;
  state.storageWarned = true;
  showToast('浏览器暂时无法保存进度，不过这一页仍然可以继续玩。', 'hint', 4200);
}

function readStars() {
  const stored = safeStorageGet(STORAGE_KEYS.stars, []);
  if (!Array.isArray(stored)) return [];
  return stored.filter((id) => VALID_STAR_IDS.includes(id));
}

function readPromises() {
  const stored = safeStorageGet(STORAGE_KEYS.promises, []);
  if (!Array.isArray(stored)) return [];
  const validIds = futurePromises.map((promise) => promise.id);
  return stored.filter((id) => validIds.includes(id));
}

function readQuiz() {
  const stored = safeStorageGet(STORAGE_KEYS.quiz, null);
  if (!stored || typeof stored !== 'object') return null;
  if (!stored.completed) return null;
  const answers = Array.isArray(stored.answers) ? stored.answers.slice(0, quizQuestions.length) : [];
  return { completed: true, answers };
}

function getPhotoById(id) {
  return photoData.find((photo) => photo.id === id) || null;
}

function getAllStarButtons() {
  return $$('[data-star]');
}

function registerStarButtonLabels() {
  getAllStarButtons().forEach((button) => {
    if (!button.dataset.baseLabel) {
      button.dataset.baseLabel = button.getAttribute('aria-label') || '收集一颗星星';
    }
  });
}

function starSvg() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.64 5.98 6.52.66-4.9 4.36 1.4 6.4L12 16.72 6.34 20l1.4-6.4-4.9-4.36 6.52-.66L12 2.6Z"></path></svg>';
}

function starButtonHTML(id, label, className = '') {
  return `<button class="star-spot ${className}" type="button" data-star="${escapeHTML(id)}" aria-label="${escapeHTML(label)}" aria-pressed="false" data-base-label="${escapeHTML(label)}">${starSvg()}</button>`;
}

/* ==========================================================================
   03. 渲染：照片墙 / 时间轴 / 约定 / 星星收集册
   ========================================================================== */

function photoCardTemplate(photo, index, featured = false) {
  const tilt = Number.isFinite(Number(photo.tilt)) ? Number(photo.tilt) : 0;
  const loading = featured ? 'eager' : 'lazy';
  const nativeWidth = 900;
  const nativeHeight = 1200;
  const star = photo.star
    ? starButtonHTML('photos', '收集第二颗星星（照片墙里的微光）', 'star-spot--photo')
    : '';
  const badge = photo.secret
    ? '<span class="photo-card__badge" aria-hidden="true">连点三次</span>'
    : '';

  return `
    <figure class="photo-card photo-card--${escapeHTML(photo.layout || 'portrait')} ${featured ? 'photo-card--feature' : ''}" style="--tilt:${tilt}deg" data-photo-card="${escapeHTML(photo.id)}">
      <span class="tape" aria-hidden="true"></span>
      <button class="photo-card__button" type="button" data-open-photo="${escapeHTML(photo.id)}" aria-label="放大查看照片：${escapeHTML(photo.title)}">
        <span class="photo-card__media">
          <img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt)}" loading="${loading}" decoding="async" width="${nativeWidth}" height="${nativeHeight}">
          <span class="photo-fallback" aria-hidden="true"><span>照片还在路上</span><small>PHOTO ${pad2(index + 1)}</small></span>
        </span>
      </button>
      <figcaption class="photo-card__caption">
        <span class="photo-card__date">${escapeHTML(photo.date)}</span>
        <span class="photo-card__title">${escapeHTML(photo.title)}</span>
        <span class="photo-card__note">${escapeHTML(photo.note)}</span>
      </figcaption>
      ${badge}
      ${star}
    </figure>
  `;
}

function renderPhotos() {
  const featuredRoot = $('#featuredPhotos');
  const wallRoot = $('#photoWall');
  if (!featuredRoot || !wallRoot) return;

  const featured = photoData.filter((photo) => photo.layout === 'feature').slice(0, 3);
  const regular = photoData.filter((photo) => !featured.includes(photo));

  featuredRoot.innerHTML = featured.map((photo) => photoCardTemplate(photo, photoData.indexOf(photo), true)).join('');
  wallRoot.innerHTML = regular.map((photo) => photoCardTemplate(photo, photoData.indexOf(photo), false)).join('');

  bindImageFallbacks(featuredRoot);
  bindImageFallbacks(wallRoot);
  bindPhotoCards(featuredRoot);
  bindPhotoCards(wallRoot);
}

function bindPhotoCards(root) {
  $$('[data-open-photo]', root).forEach((button) => {
    const photo = getPhotoById(button.dataset.openPhoto);
    if (!photo) return;

    let taps = 0;
    let openTimer = null;

    button.addEventListener('click', () => {
      if (!photo.secret) {
        openLightbox(photo.id);
        return;
      }

      taps += 1;
      window.clearTimeout(openTimer);

      if (taps >= 3) {
        taps = 0;
        openLightbox(photo.id, { revealSecret: true });
        return;
      }

      openTimer = window.setTimeout(() => {
        taps = 0;
        openLightbox(photo.id);
      }, 460);
    });

    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(photo.id);
      }
    });
  });
}

function renderTimeline() {
  const root = $('#timelineList');
  if (!root) return;

  root.innerHTML = memories.map((memory, index) => {
    const photo = getPhotoById(memory.photoId) || photoData[index % photoData.length];
    if (!photo) return '';
    return `
      <article class="timeline__item reveal">
        <div class="timeline__marker" aria-hidden="true">${pad2(index + 1)}</div>
        <div class="timeline__card">
          <button class="timeline__photo" type="button" data-open-photo-id="${escapeHTML(photo.id)}" aria-label="放大查看时间轴照片：${escapeHTML(photo.title)}">
            <img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt)}" loading="lazy" decoding="async" width="1516" height="1526">
            <span class="photo-fallback" aria-hidden="true"><span>照片还在路上</span><small>TIME ${pad2(index + 1)}</small></span>
          </button>
          <div class="timeline__content">
            <div class="timeline__date-row">
              <span class="timeline__date">${escapeHTML(memory.date)}</span>
              <span class="timeline__tag">${escapeHTML(memory.tag)}</span>
            </div>
            <h3 class="timeline__title">${escapeHTML(memory.title)}</h3>
            <p class="timeline__text">${escapeHTML(memory.text)}</p>
          </div>
        </div>
      </article>
    `;
  }).join('');

  bindImageFallbacks(root);

  $$('[data-open-photo-id]', root).forEach((button) => {
    button.addEventListener('click', () => openLightbox(button.dataset.openPhotoId));
  });
}

function renderPromises() {
  const root = $('#promiseGrid');
  if (!root) return;

  root.innerHTML = futurePromises.map((promise, index) => {
    const done = state.promises.has(promise.id);
    return `
      <article class="promise-card ${done ? 'is-done' : ''}" data-promise-card="${escapeHTML(promise.id)}">
        <button class="promise-toggle" type="button" data-promise="${escapeHTML(promise.id)}" aria-pressed="${done ? 'true' : 'false'}">
          <span class="promise-check" aria-hidden="true"></span>
          <span class="promise-body">
            <span class="promise-index">PROMISE ${pad2(index + 1)}</span>
            <strong>${escapeHTML(promise.title)}</strong>
            <span>${escapeHTML(promise.note)}</span>
          </span>
        </button>
        <span class="promise-stamp" aria-hidden="true">已<br>盖章</span>
      </article>
    `;
  }).join('');

  updatePromiseProgress();

  $$('[data-promise]', root).forEach((button) => {
    button.addEventListener('click', () => togglePromise(button.dataset.promise));
  });
}

function togglePromise(id) {
  const promise = futurePromises.find((item) => item.id === id);
  const card = $(`[data-promise-card="${CSS.escape(id)}"]`);
  const button = card ? $('[data-promise]', card) : null;
  if (!promise || !card || !button) return;

  const isDone = state.promises.has(id);
  if (isDone) {
    state.promises.delete(id);
    card.classList.remove('is-done', 'is-just-done');
    button.setAttribute('aria-pressed', 'false');
    showToast('约定已暂时取消盖章，随时可以再盖上。', 'hint');
  } else {
    state.promises.add(id);
    card.classList.add('is-done', 'is-just-done');
    button.setAttribute('aria-pressed', 'true');
    window.setTimeout(() => card.classList.remove('is-just-done'), 700);
    showToast('已盖章。这个约定，未来记得来兑现。', 'success');
  }

  safeStorageSet(STORAGE_KEYS.promises, Array.from(state.promises));
  updatePromiseProgress();
}

function updatePromiseProgress() {
  const count = state.promises.size;
  const countLabel = $('#promiseCount');
  const progressBar = $('#promiseProgress');
  const note = $('#promiseCompleteNote');

  if (countLabel) countLabel.textContent = `${count} / ${futurePromises.length} 已盖章`;
  if (progressBar) progressBar.style.width = `${(count / futurePromises.length) * 100}%`;
  if (note) note.hidden = count !== futurePromises.length;
}

function renderStarBook() {
  registerStarButtonLabels();

  const hintsList = $('#starHintsList');
  if (hintsList) {
    hintsList.innerHTML = starHints.map((star) => `
      <li data-hint-id="${escapeHTML(star.id)}">${escapeHTML(star.hint)}</li>
    `).join('');
  }
}

function updateStarsUI(justAdded = null) {
  registerStarButtonLabels();
  const count = state.stars.size;

  const countEl = $('#starCount');
  const bar = $('#starProgressBar');
  const hintEl = $('#starHint');
  const unlockLink = $('#starUnlockLink');
  const endingProgress = $('#endingProgress');

  if (countEl) countEl.textContent = String(count);
  if (bar) bar.style.width = `${(count / VALID_STAR_IDS.length) * 100}%`;
  if (endingProgress) endingProgress.textContent = String(count);

  getAllStarButtons().forEach((button) => {
    const id = button.dataset.star;
    const collected = state.stars.has(id);
    button.classList.toggle('is-collected', collected);
    button.setAttribute('aria-pressed', collected ? 'true' : 'false');
    const baseLabel = button.dataset.baseLabel || '收集一颗星星';
    button.setAttribute('aria-label', collected ? `${baseLabel}（已收集）` : baseLabel);
    button.title = collected ? '这颗星星已经收好啦' : '点击收集这颗星星';
  });

  $$('.star-slot').forEach((slot) => {
    const filled = state.stars.has(slot.dataset.slot);
    slot.classList.toggle('is-filled', filled);
    if (justAdded && slot.dataset.slot === justAdded) {
      slot.classList.add('is-just-filled');
      window.setTimeout(() => slot.classList.remove('is-just-filled'), 750);
    }
  });

  $$('#starHintsList li').forEach((item) => {
    item.classList.toggle('is-found', state.stars.has(item.dataset.hintId));
  });

  if (hintEl) {
    const next = starHints.find((star) => !state.stars.has(star.id));
    hintEl.textContent = next
      ? next.hint
      : '五颗星星都到齐了。最后一页正在发光，去看看吧。';
  }

  if (unlockLink) unlockLink.hidden = count !== VALID_STAR_IDS.length;
  updateHiddenEnding();
}

function collectStar(id, button) {
  if (!VALID_STAR_IDS.includes(id)) return;

  if (state.stars.has(id)) {
    showToast('这颗星星已经在你的收集册里啦。');
    return;
  }

  state.stars.add(id);
  safeStorageSet(STORAGE_KEYS.stars, Array.from(state.stars));
  updateStarsUI(id);
  burstStarsFrom(button);

  const messages = {
    hero: '第一颗星星收好了。还有四颗，藏在页面的不同角落。',
    photos: '第二颗星星收好了。照片墙会记得你来看过。',
    draw: '第三颗星星收好了。手气不错。',
    quiz: '第四颗星星收好了。默契值也跟着亮了一点。',
    promises: '第五颗星星收好了。最后一页已经打开。'
  };

  const count = state.stars.size;
  if (count === VALID_STAR_IDS.length) {
    showToast('五颗星星全部集齐，隐藏结局已解锁。去最后一章看看。', 'success', 4600);
    announce('五颗星星全部集齐，隐藏结局已解锁。');
    window.setTimeout(() => {
      const ending = $('#hiddenEnding');
      if (ending) burstConfetti(ending, { count: 80, spread: 0.8, gravity: 0.05 });
    }, 320);
  } else {
    showToast(`${messages[id]} 当前进度 ${count} / 5。`, 'success', 3800);
    announce(`已收集${count}颗星星，共5颗。`);
  }
}

/* ==========================================================================
   04. 渲染：随机抽签 / 默契测试 / 隐藏结局
   ========================================================================== */

function renderRandomResult(memory) {
  const tag = $('#drawTag');
  const text = $('#drawText');
  const date = $('#drawDate');
  if (tag) tag.textContent = memory.tag;
  if (text) text.textContent = memory.text;
  if (date) date.textContent = memory.date;
}

function pickRandomMemory() {
  if (!randomMemories.length) return null;
  if (!state.randomBag.length) {
    state.randomBag = randomMemories.map((_, index) => index);
    for (let i = state.randomBag.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.randomBag[i], state.randomBag[j]] = [state.randomBag[j], state.randomBag[i]];
    }
  }
  const index = state.randomBag.pop();
  return randomMemories[index] || randomMemories[0];
}

function drawMemory() {
  const button = $('#drawButton');
  const card = $('#drawCard');
  const result = $('#drawResult');
  const countEl = $('#drawCount');
  if (!button || !card || !result || button.disabled) return;

  button.disabled = true;
  card.classList.add('is-drawing');
  result.classList.add('is-switching');

  window.setTimeout(() => {
    const memory = pickRandomMemory();
    if (memory) renderRandomResult(memory);
    state.drawCount += 1;
    if (countEl) countEl.textContent = `今天已经抽了 ${state.drawCount} 次，每次都不一样。`;
    result.classList.remove('is-switching');
    card.classList.remove('is-drawing');
    button.disabled = false;
    announce(`抽到一条回忆：${memory ? memory.tag : ''}`);
  }, 420);
}

function quizDotsHTML() {
  return quizQuestions.map((_, index) => {
    const done = index < quizIndex;
    const current = index === quizIndex;
    return `<span class="quiz-progress__dot ${done ? 'is-done' : ''} ${current ? 'is-current' : ''}"></span>`;
  }).join('');
}

function renderQuizQuestion() {
  const stage = $('#quizStage');
  if (!stage) return;
  const question = quizQuestions[quizIndex];
  if (!question) return;

  stage.innerHTML = `
    <div class="quiz-question">
      <span>QUESTION ${pad2(quizIndex + 1)} / ${pad2(quizQuestions.length)}</span>
      ${escapeHTML(question.question)}
    </div>
    <div class="quiz-progress">
      <span>第 ${quizIndex + 1} 题，共 ${quizQuestions.length} 题</span>
      <span class="quiz-progress__dots" aria-hidden="true">${quizDotsHTML()}</span>
    </div>
    <div class="quiz-options" role="group" aria-label="选择答案">
      ${question.options.map((option, index) => `
        <button class="quiz-option" type="button" data-option="${index}">
          <span class="quiz-option__letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span>
          <span class="quiz-option__text">${escapeHTML(option)}</span>
          <span class="quiz-option__mark" aria-hidden="true"></span>
        </button>
      `).join('')}
    </div>
    <div class="quiz-feedback" id="quizFeedback" hidden></div>
    <div class="quiz-actions">
      <button class="btn btn--secondary" id="quizNext" type="button" hidden>
        <span>${quizIndex === quizQuestions.length - 1 ? '看看结果' : '下一题'}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
      </button>
    </div>
  `;

  quizLocked = false;

  $$('[data-option]', stage).forEach((button) => {
    button.addEventListener('click', () => selectQuizOption(Number(button.dataset.option)));
  });

  const nextButton = $('#quizNext', stage);
  if (nextButton) nextButton.addEventListener('click', goToNextQuizQuestion);
}

function selectQuizOption(selectedIndex) {
  if (quizLocked) return;
  const question = quizQuestions[quizIndex];
  const stage = $('#quizStage');
  if (!question || !stage) return;

  quizLocked = true;
  quizAnswers[quizIndex] = selectedIndex;
  const isCorrect = selectedIndex === question.correct;

  $$('[data-option]', stage).forEach((button) => {
    const index = Number(button.dataset.option);
    button.disabled = true;
    if (index === question.correct) {
      button.classList.add('is-correct');
      const mark = $('.quiz-option__mark', button);
      if (mark) mark.textContent = '✓';
    }
    if (!isCorrect && index === selectedIndex) {
      button.classList.add('is-wrong');
      const mark = $('.quiz-option__mark', button);
      if (mark) mark.textContent = '×';
    }
  });

  const feedback = $('#quizFeedback', stage);
  if (feedback) {
    feedback.hidden = false;
    feedback.classList.toggle('is-wrong', !isCorrect);
    feedback.innerHTML = isCorrect
      ? `<strong>${escapeHTML(question.feedbackCorrect)}</strong>`
      : `<strong>${escapeHTML(question.feedbackWrong)}</strong><br>正确答案是「${String.fromCharCode(65 + question.correct)}. ${escapeHTML(question.options[question.correct])}」。<br>${escapeHTML(question.explanation)}`;
  }

  const nextButton = $('#quizNext', stage);
  if (nextButton) nextButton.hidden = false;
}

function goToNextQuizQuestion() {
  if (!quizLocked) return;
  if (quizIndex >= quizQuestions.length - 1) {
    finishQuiz();
    return;
  }
  quizIndex += 1;
  renderQuizQuestion();
}

function finishQuiz() {
  const score = quizAnswers.reduce((total, selected, index) => {
    return total + (selected === quizQuestions[index].correct ? 1 : 0);
  }, 0);

  state.quizCompleted = true;
  state.quizAnswers = quizAnswers.slice();
  safeStorageSet(STORAGE_KEYS.quiz, {
    completed: true,
    answers: state.quizAnswers,
    score,
    updatedAt: new Date().toISOString()
  });

  renderQuizResult(score);
}

function quizResultCopy(score) {
  if (score === quizQuestions.length) {
    return {
      title: '默契满格，建议原地击掌。',
      text: '你们对共同经历的记忆版本几乎一致。可以骄傲三秒，然后继续制造新的回忆。'
    };
  }
  if (score >= Math.ceil(quizQuestions.length * 0.6)) {
    return {
      title: '默契在线，只是偶尔掉线。',
      text: '大部分记忆对上了，剩下的小偏差刚好可以拿来互相吐槽。'
    };
  }
  return {
    title: '没关系，回忆可以慢慢补。',
    text: '答错不代表不熟，只说明你们的故事还有重新讲一遍的空间。'
  };
}

function renderQuizResult(score) {
  const stage = $('#quizStage');
  if (!stage) return;
  const copy = quizResultCopy(score);
  const starCollected = state.stars.has('quiz');

  stage.innerHTML = `
    <div class="quiz-result">
      <p class="kicker" style="justify-content:center;">RESULT</p>
      <div class="quiz-result__score"><strong>${score}</strong><span>/ ${quizQuestions.length}</span></div>
      <h3 class="quiz-result__title">${escapeHTML(copy.title)}</h3>
      <p class="quiz-result__text">${escapeHTML(copy.text)} 第四颗星星已经在结果里出现了。</p>
      <div class="quiz-result__star">
        ${starButtonHTML('quiz', '收集第四颗星星（默契测试后出现）', 'star-spot--quiz')}
      </div>
      <span class="quiz-result__star-label">${starCollected ? '这颗星已经在收集册里了' : '点击上面的星星，把它收进收集册'}</span>
      <div class="quiz-result__actions">
        <button class="text-btn" id="quizRetry" type="button">再测一次</button>
        <a class="text-btn" href="#starBook">查看星星收集册 →</a>
      </div>
    </div>
  `;

  registerStarButtonLabels();
  updateStarsUI();

  const retry = $('#quizRetry', stage);
  if (retry) {
    retry.addEventListener('click', () => {
      quizIndex = 0;
      quizAnswers = [];
      quizLocked = false;
      renderQuizQuestion();
      showToast('重新开始。这次可以慢慢想。', 'hint');
    });
  }
}

function renderHiddenEndingContent() {
  const content = $('#hiddenEndingContent');
  if (!content) return;
  if (content.dataset.rendered === 'true') return;

  const photo = getPhotoById(hiddenEnding.photoId) || photoData[photoData.length - 1];

  content.innerHTML = `
    <div class="ending-hero">
      <p class="kicker">YOU FOUND ALL THE STARS</p>
      <h3>星星到齐以后，还有一封信。</h3>
      <p>谢谢你认真翻到这里。这一页不占五颗星星的名额，只占一个被记住的位置。</p>
      <div class="ending-spark-row" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span></div>
    </div>

    <article class="ending-letter">
      <span class="ending-letter__label">隐藏生日信 · 只给集齐星星的人</span>
      ${hiddenEnding.letter.map((paragraph, index) => `
        <p class="${index === 0 ? 'ending-letter__greeting' : ''}">${escapeHTML(paragraph)}</p>
      `).join('')}
      <p class="ending-letter__sign">—— 那个想陪你很久的人</p>
    </article>

    <div class="ending-grid">
      <figure class="ending-photo">
        <span class="ending-photo__media">
          <img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt)}" loading="lazy" decoding="async" width="900" height="1200">
          <span class="photo-fallback" aria-hidden="true"><span>照片还在路上</span><small>FOR YOU</small></span>
        </span>
        <figcaption>${escapeHTML(hiddenEnding.photoNote)}</figcaption>
      </figure>
      <div class="ending-promise">
        <p class="kicker">A PROMISE FOR LATER</p>
        <h4>${escapeHTML(hiddenEnding.promiseTitle)}</h4>
        <p>${escapeHTML(hiddenEnding.promiseText)}</p>
        <span class="ending-promise__stamp" aria-hidden="true">永久<br>有效</span>
      </div>
    </div>

    <p class="ending-note">这一页不会消失。下次来，星星还在。</p>
  `;

  content.dataset.rendered = 'true';
  bindImageFallbacks(content);
}

function updateHiddenEnding(options = {}) {
  const wrap = $('#hiddenEnding');
  const locked = $('#hiddenEndingLocked');
  const content = $('#hiddenEndingContent');
  if (!wrap || !locked || !content) return;

  const unlocked = state.stars.size === VALID_STAR_IDS.length;
  wrap.classList.toggle('is-unlocked', unlocked);

  if (!unlocked) {
    locked.hidden = false;
    content.hidden = true;
    return;
  }

  renderHiddenEndingContent();
  locked.hidden = true;
  content.hidden = false;

  if (options.celebrate) {
    window.setTimeout(() => burstConfetti(content, { count: 70, spread: 0.7, gravity: 0.045 }), 220);
  }
}

/* ==========================================================================
   05. 生日信：展开、打字机、重播
   ========================================================================== */

let letterParagraphNodes = [];
let letterOpenTimer = null;

function prepareLetterNodes() {
  const body = $('#letterBody');
  if (!body) return [];
  body.innerHTML = '';
  return birthdayLetter.map((paragraph) => {
    const p = document.createElement('p');
    if (String(paragraph).includes('【')) p.classList.add('is-placeholder');
    p.dataset.fullText = paragraph;
    body.appendChild(p);
    return p;
  });
}

function setLetterStatus(text) {
  const status = $('#letterStatus');
  if (status) status.textContent = text;
}

function cancelLetterTyping() {
  if (state.letterTimer) {
    window.clearTimeout(state.letterTimer);
    state.letterTimer = null;
  }
  state.letterTyping = false;
}

function finishLetterTyping(options = {}) {
  if (!state.letterTyping && state.letterFullTextShown) return;
  cancelLetterTyping();

  letterParagraphNodes.forEach((node) => {
    node.classList.remove('is-typing');
    node.textContent = node.dataset.fullText || '';
  });

  const signature = $('#letterSignature');
  if (signature) signature.textContent = birthdaySignature;

  const skip = $('#letterSkip');
  const replay = $('#letterReplay');
  if (skip) skip.hidden = true;
  if (replay) replay.hidden = false;

  state.letterFullTextShown = true;
  setLetterStatus(options.skipped ? '已展开全文 · 慢慢读' : '写完了 · 可以慢慢读');
  announce('生日信已经完整展开。');
}

function startLetterTypewriter() {
  const body = $('#letterBody');
  const signature = $('#letterSignature');
  const skip = $('#letterSkip');
  const replay = $('#letterReplay');
  if (!body) return;

  cancelLetterTyping();
  state.letterFullTextShown = false;
  state.letterTyping = true;
  if (signature) signature.textContent = '';
  if (skip) skip.hidden = false;
  if (replay) replay.hidden = true;
  setLetterStatus('正在写信…');

  letterParagraphNodes = prepareLetterNodes();
  if (!letterParagraphNodes.length) {
    finishLetterTyping();
    return;
  }

  let paragraphIndex = 0;
  let charIndex = 0;

  const step = () => {
    if (!state.letterTyping) return;

    if (paragraphIndex >= letterParagraphNodes.length) {
      finishLetterTyping();
      return;
    }

    const node = letterParagraphNodes[paragraphIndex];
    const text = node.dataset.fullText || '';

    if (charIndex === 0) node.classList.add('is-typing');
    node.textContent += text.charAt(charIndex);
    charIndex += 1;

    if (charIndex >= text.length) {
      node.classList.remove('is-typing');
      paragraphIndex += 1;
      charIndex = 0;
      state.letterTimer = window.setTimeout(step, 210);
      return;
    }

    const lastChar = text.charAt(charIndex - 1);
    let delay = 17;
    if ('。！？'.includes(lastChar)) delay = 165;
    else if ('，、；：'.includes(lastChar)) delay = 78;
    else if (lastChar === ' ') delay = 34;

    state.letterTimer = window.setTimeout(step, delay);
  };

  step();
}

function renderLetterFull(status = '已读 · 可以慢慢读') {
  cancelLetterTyping();
  letterParagraphNodes = prepareLetterNodes();
  letterParagraphNodes.forEach((node) => {
    node.textContent = node.dataset.fullText || '';
  });
  const signature = $('#letterSignature');
  if (signature) signature.textContent = birthdaySignature;
  const skip = $('#letterSkip');
  const replay = $('#letterReplay');
  if (skip) skip.hidden = true;
  if (replay) replay.hidden = false;
  state.letterFullTextShown = true;
  setLetterStatus(status);
}

function openLetter() {
  const stage = $('#letterStage');
  const envelope = $('#letterEnvelopeBtn');
  const paper = $('#letterPaper');
  if (!stage || !envelope || !paper) return;
  if (stage.classList.contains('is-open') || stage.classList.contains('is-opening')) return;

  window.clearTimeout(letterOpenTimer);
  stage.classList.add('is-opening');
  envelope.setAttribute('aria-expanded', 'true');

  letterOpenTimer = window.setTimeout(() => {
    stage.classList.remove('is-opening');
    stage.classList.add('is-open');
    paper.setAttribute('aria-hidden', 'false');
    paper.setAttribute('tabindex', '-1');
    setLetterStatus('正在拆信…');

    if (state.letterOpened) {
      renderLetterFull();
    } else {
      state.letterOpened = true;
      safeStorageSet(STORAGE_KEYS.letter, true);
      startLetterTypewriter();
    }

    window.setTimeout(() => {
      try {
        paper.focus({ preventScroll: true });
      } catch (error) {
        paper.focus();
      }
    }, 80);
  }, 520);
}

function closeLetter() {
  const stage = $('#letterStage');
  const envelope = $('#letterEnvelopeBtn');
  const paper = $('#letterPaper');
  if (!stage || !envelope || !paper) return;

  window.clearTimeout(letterOpenTimer);
  cancelLetterTyping();
  stage.classList.remove('is-open', 'is-opening');
  paper.setAttribute('aria-hidden', 'true');
  paper.removeAttribute('tabindex');
  envelope.setAttribute('aria-expanded', 'false');
  setLetterStatus('正在拆信…');

  window.setTimeout(() => {
    try {
      envelope.focus({ preventScroll: true });
    } catch (error) {
      envelope.focus();
    }
    scrollToSelector('#chapter-5', 'center');
  }, 40);
}

/* ==========================================================================
   06. 照片灯箱、隐藏留言
   ========================================================================== */

function setLightboxImage(photo) {
  const image = $('#lightboxImage');
  const fallback = $('#lightboxFallback');
  const media = $('#lightboxMedia');
  if (!image || !fallback || !media) return;

  media.classList.remove('is-missing');
  fallback.hidden = true;
  image.hidden = false;
  image.alt = photo.alt;

  image.onload = () => {
    media.classList.remove('is-missing');
    fallback.hidden = true;
  };

  image.onerror = () => {
    media.classList.add('is-missing');
    fallback.hidden = false;
  };

  image.src = photo.src;

  if (image.complete) {
    if (image.naturalWidth === 0) {
      media.classList.add('is-missing');
      fallback.hidden = false;
    } else {
      media.classList.remove('is-missing');
      fallback.hidden = true;
    }
  }
}

function renderLightboxPhoto(index, options = {}) {
  const photo = photoData[index];
  if (!photo) return;

  lightboxSecretTaps = [];
  const date = $('#lightboxDate');
  const count = $('#lightboxCount');
  const title = $('#lightboxTitle');
  const note = $('#lightboxNote');
  const hint = $('#lightboxHint');
  const secret = $('#lightboxSecret');
  const secretText = $('#lightboxSecretText');

  setLightboxImage(photo);
  if (date) date.textContent = photo.date;
  if (count) count.textContent = `${pad2(index + 1)} / ${pad2(photoData.length)}`;
  if (title) title.textContent = photo.title;
  if (note) note.textContent = photo.note;
  if (hint) {
    hint.textContent = photo.secret
      ? '小提示：连续点照片三次，会有一条只给你看的留言。'
      : '左右翻阅，看看照片墙里的其他瞬间。';
  }
  if (secret) secret.hidden = true;
  if (secretText) secretText.textContent = '';

  if (options.revealSecret && photo.secret) {
    showLightboxSecret(photo);
  }
}

function showLightboxSecret(photo) {
  if (!photo || !photo.secret) return;
  const secret = $('#lightboxSecret');
  const secretText = $('#lightboxSecretText');
  if (!secret || !secretText) return;
  if (!secret.hidden) return;

  secretText.textContent = photo.secretMessage || '隐藏留言示例：把只给这张照片看的秘密写在这里。';
  secret.hidden = false;
  burstStarsFrom(secret);
  showToast('发现一条隐藏留言。', 'hint', 3000);
  announce('发现一条照片隐藏留言。');
}

function openLightbox(photoOrId, options = {}) {
  const photo = typeof photoOrId === 'string' ? getPhotoById(photoOrId) : photoOrId;
  if (!photo) return;
  const index = photoData.findIndex((item) => item.id === photo.id);
  if (index < 0) return;

  state.currentPhotoIndex = index;
  state.lastFocus = document.activeElement;
  renderLightboxPhoto(index, options);

  const lightbox = $('#lightbox');
  if (!lightbox) return;
  lightbox.hidden = false;
  document.body.classList.add('modal-open');

  window.requestAnimationFrame(() => {
    lightbox.classList.add('is-open');
  });

  window.setTimeout(() => {
    const closeButton = $('.lightbox__close', lightbox);
    if (closeButton) closeButton.focus({ preventScroll: true });
  }, 60);
}

function closeLightbox() {
  const lightbox = $('#lightbox');
  if (!lightbox || lightbox.hidden) return;

  lightbox.classList.remove('is-open');
  document.body.classList.remove('modal-open');

  window.setTimeout(() => {
    lightbox.hidden = true;
    const previous = state.lastFocus;
    state.lastFocus = null;
    if (previous && typeof previous.focus === 'function' && document.contains(previous)) {
      try {
        previous.focus({ preventScroll: true });
      } catch (error) {
        previous.focus();
      }
    }
  }, 280);
}

function moveLightbox(direction) {
  if (!photoData.length) return;
  const nextIndex = (state.currentPhotoIndex + direction + photoData.length) % photoData.length;
  state.currentPhotoIndex = nextIndex;
  renderLightboxPhoto(nextIndex);
}

function trapLightboxFocus(event) {
  const lightbox = $('#lightbox');
  if (!lightbox || lightbox.hidden || event.key !== 'Tab') return;

  const panel = $('.lightbox__panel', lightbox);
  if (!panel) return;
  const focusable = $$('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', panel)
    .filter((element) => element.offsetParent !== null);
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function handleLightboxImageClick() {
  const photo = photoData[state.currentPhotoIndex];
  if (!photo || !photo.secret) return;

  const now = Date.now();
  lightboxSecretTaps = lightboxSecretTaps.filter((time) => now - time < 1900);
  lightboxSecretTaps.push(now);

  if (lightboxSecretTaps.length >= 3) {
    lightboxSecretTaps = [];
    showLightboxSecret(photo);
  }
}

/* ==========================================================================
   07. 背景音乐
   ========================================================================== */

function setMusicUI(playing, unavailable = false) {
  const button = $('#musicToggle');
  if (!button) return;
  button.classList.toggle('is-playing', playing);
  button.classList.toggle('is-unavailable', unavailable);
  button.setAttribute('aria-pressed', playing ? 'true' : 'false');
  button.setAttribute('aria-label', playing ? '暂停背景音乐' : '播放背景音乐');
  button.title = playing ? '暂停背景音乐' : '播放背景音乐';
}

function fadeAudioTo(target, duration = 900) {
  const audio = $('#bgMusic');
  if (!audio) return Promise.resolve();
  window.clearInterval(state.audioFadeTimer);

  return new Promise((resolve) => {
    const from = audio.volume;
    const started = performance.now();
    const distance = target - from;

    state.audioFadeTimer = window.setInterval(() => {
      const progress = Math.min((performance.now() - started) / duration, 1);
      audio.volume = Math.max(0, Math.min(1, from + distance * progress));
      if (progress >= 1) {
        window.clearInterval(state.audioFadeTimer);
        state.audioFadeTimer = null;
        resolve();
      }
    }, 40);
  });
}

function showMusicUnavailable(message) {
  const button = $('#musicToggle');
  if (button) button.classList.add('is-unavailable');
  if (!state.musicErrorShown) {
    state.musicErrorShown = true;
    showToast(message || '音乐文件还没就位。其他内容都可以正常使用，之后把 MP3 放进 assets/music/ 即可。', 'hint', 5200);
  }
}

async function toggleMusic() {
  const audio = $('#bgMusic');
  const button = $('#musicToggle');
  if (!audio || !button || state.musicLoading) return;

  if (state.musicPlaying) {
    state.musicPlaying = false;
    setMusicUI(false);
    await fadeAudioTo(0, 500);
    audio.pause();
    showToast('背景音乐已暂停。', 'hint', 2200);
    return;
  }

  state.musicLoading = true;
  button.classList.add('is-loading');

  try {
    if (!audio.getAttribute('src')) {
      audio.src = SITE.musicSrc;
      audio.load();
    }
    audio.volume = 0;
    await audio.play();
    state.musicPlaying = true;
    state.musicErrorShown = false;
    setMusicUI(true);
    showToast('背景音乐已开启，可以慢慢往下看。', 'success', 2600);
    await fadeAudioTo(0.55, 1200);
  } catch (error) {
    state.musicPlaying = false;
    setMusicUI(false, true);
    showMusicUnavailable('背景音乐还没有放进来。先把其他礼物拆开吧，之后把 MP3 放进 assets/music/ 就能播放。');
  } finally {
    state.musicLoading = false;
    button.classList.remove('is-loading');
  }
}

/* ==========================================================================
   08. 彩带、星星爆裂与提示
   ========================================================================== */

function resizeConfettiCanvas() {
  const canvas = $('#confettiCanvas');
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  confettiContext = canvas.getContext('2d');
  if (confettiContext) confettiContext.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function burstConfetti(origin, options = {}) {
  if (reducedMotionQuery.matches) return;
  const canvas = $('#confettiCanvas');
  if (!canvas) return;

  if (!confettiContext || canvas.width !== Math.floor(window.innerWidth * Math.min(window.devicePixelRatio || 1, 2))) {
    resizeConfettiCanvas();
  }
  if (!confettiContext) return;

  let originX = window.innerWidth / 2;
  let originY = window.innerHeight * 0.38;
  if (origin && typeof origin.getBoundingClientRect === 'function') {
    const rect = origin.getBoundingClientRect();
    originX = rect.left + rect.width / 2;
    originY = rect.top + rect.height * 0.34;
  } else if (origin && Number.isFinite(origin.x) && Number.isFinite(origin.y)) {
    originX = origin.x;
    originY = origin.y;
  }

  const colors = options.colors || ['#c8a260', '#e7c6bf', '#f6efe3', '#8e9e86', '#b97871', '#fff3d3'];
  const count = options.count || 130;
  const spread = options.spread || 1;

  for (let i = 0; i < count; i += 1) {
    const angle = (-Math.PI / 2) + (Math.random() - 0.5) * Math.PI * 0.95 * spread;
    const speed = 5 + Math.random() * 10;
    confettiParticles.push({
      x: originX + (Math.random() - 0.5) * 50,
      y: originY + (Math.random() - 0.5) * 22,
      vx: Math.cos(angle) * speed * (0.6 + Math.random() * 0.7),
      vy: Math.sin(angle) * speed - Math.random() * 2,
      gravity: options.gravity || 0.16,
      drag: 0.991,
      width: 4 + Math.random() * 7,
      height: 3 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.2,
      life: 100 + Math.random() * 80,
      maxLife: 180,
      shape: Math.random() > 0.7 ? 'circle' : 'rect'
    });
  }

  if (!confettiFrame) {
    confettiFrame = window.requestAnimationFrame(animateConfetti);
  }
}

function animateConfetti() {
  if (!confettiContext) {
    confettiFrame = null;
    return;
  }

  confettiContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confettiParticles = confettiParticles.filter((particle) => {
    particle.vx *= particle.drag;
    particle.vy = particle.vy * particle.drag + particle.gravity;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.rotation += particle.spin;
    particle.life -= 1;

    if (particle.life <= 0 || particle.y > window.innerHeight + 40) return false;

    const alpha = Math.min(1, particle.life / 28);
    confettiContext.save();
    confettiContext.globalAlpha = alpha;
    confettiContext.translate(particle.x, particle.y);
    confettiContext.rotate(particle.rotation);
    confettiContext.fillStyle = particle.color;
    if (particle.shape === 'circle') {
      confettiContext.beginPath();
      confettiContext.arc(0, 0, particle.width / 2, 0, Math.PI * 2);
      confettiContext.fill();
    } else {
      confettiContext.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
    }
    confettiContext.restore();
    return true;
  });

  if (confettiParticles.length) {
    confettiFrame = window.requestAnimationFrame(animateConfetti);
  } else {
    confettiContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confettiFrame = null;
  }
}

function burstStarsFrom(element) {
  if (!element || reducedMotionQuery.matches || typeof element.animate !== 'function') return;
  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const colors = ['#c8a260', '#ead3a1', '#c98f88', '#f6efe3'];

  for (let i = 0; i < 9; i += 1) {
    const spark = document.createElement('span');
    spark.textContent = i % 2 === 0 ? '✦' : '✧';
    spark.setAttribute('aria-hidden', 'true');
    spark.style.cssText = [
      'position:fixed',
      `left:${centerX}px`,
      `top:${centerY}px`,
      'z-index:320',
      'pointer-events:none',
      `color:${colors[i % colors.length]}`,
      `font-size:${8 + Math.random() * 10}px`,
      'font-family:Georgia,serif',
      'will-change:transform,opacity'
    ].join(';');
    document.body.appendChild(spark);

    const angle = (Math.PI * 2 * i) / 9 + Math.random() * 0.4;
    const distance = 34 + Math.random() * 46;
    const animation = spark.animate(
      [
        { transform: 'translate(-50%,-50%) scale(.5) rotate(0deg)', opacity: 0 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * distance * 0.65}px), calc(-50% + ${Math.sin(angle) * distance * 0.65}px)) scale(1.2) rotate(60deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance + 18}px)) scale(.4) rotate(130deg)`, opacity: 0 }
      ],
      { duration: 720 + Math.random() * 260, easing: 'cubic-bezier(.2,.8,.3,1)' }
    );
    animation.onfinish = () => spark.remove();
    animation.oncancel = () => spark.remove();
  }
}

function showToast(message, type = '', duration = 3400) {
  const toast = $('#toast');
  if (!toast) return;
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.remove('is-success', 'is-hint');
  if (type) toast.classList.add(`is-${type}`);
  toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, duration);
}

function announce(message) {
  const live = $('#srAnnouncements');
  if (live) live.textContent = message;
}

/* ==========================================================================
   09. 图片兜底、滚动与开场
   ========================================================================== */

function bindImageFallbacks(root = document) {
  $$('img', root).forEach((image) => {
    if (image.closest('.lightbox__media')) return;
    if (image.dataset.fallbackBound === 'true') return;
    image.dataset.fallbackBound = 'true';

    const frame = image.closest('.photo-card__media, .timeline__photo, .final-photo__media, .ending-photo__media');
    if (!frame) return;

    const markMissing = () => frame.classList.add('is-missing');
    const markLoaded = () => frame.classList.remove('is-missing');

    image.addEventListener('error', markMissing);
    image.addEventListener('load', markLoaded);

    if (image.complete) {
      if (image.naturalWidth === 0) markMissing();
      else markLoaded();
    }
  });
}

function scrollToSelector(selector, block = 'start') {
  const target = $(selector);
  if (!target) return;
  target.scrollIntoView({
    behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
    block
  });
}

let heroOpened = false;
let heroScrollTimer = null;

function openHeroGift() {
  const envelope = $('#giftEnvelope');
  const button = $('#heroRevealBtn');
  if (!envelope || !button) return;

  if (heroOpened) {
    scrollToSelector('#chapter-2');
    return;
  }

  heroOpened = true;
  envelope.classList.add('is-open');
  envelope.setAttribute('aria-expanded', 'true');
  button.querySelector('span').textContent = '沿着回忆往下走';
  const note = $('.hero__action-note');
  const caption = $('.envelope-caption');
  const tiny = $('.hero__tiny');
  if (note) note.textContent = '拆开了，往下就是我们的照片墙。';
  if (caption) caption.textContent = '礼物拆开了。接下来，是一整墙的回忆。';
  if (tiny) tiny.textContent = '信封里没有很厉害的东西，只有一些被认真记住的普通日子。';

  window.clearTimeout(heroScrollTimer);
  heroScrollTimer = window.setTimeout(() => {
    scrollToSelector('#chapter-2');
  }, 1350);
}

function toggleTicket() {
  const ticket = $('#memoryTicket');
  const reveal = $('#ticketReveal');
  if (!ticket || !reveal) return;

  const isOpen = ticket.getAttribute('aria-expanded') === 'true';
  ticket.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
  reveal.hidden = isOpen;

  if (!isOpen) {
    showToast('检票成功。友情永久有效，不占星星名额。', 'hint', 3000);
  }
}

function toggleGift() {
  const gift = $('#giftBox');
  const blessing = $('#finalBlessing');
  if (!gift || !blessing) return;

  gift.classList.remove('is-open');
  // 强制重排，让每次点击都能重新播放开盖动作。
  void gift.offsetWidth;
  gift.classList.add('is-open');
  gift.setAttribute('aria-expanded', 'true');

  if (blessing.hidden) blessing.hidden = false;
  blessing.style.animation = 'none';
  void blessing.offsetWidth;
  blessing.style.animation = '';

  burstConfetti(gift, { count: 150, spread: 1.05, gravity: 0.17 });
  announce('最后的生日礼物打开了。生日快乐。');
}

async function sharePage() {
  const shareData = {
    title: SITE.shareTitle,
    text: SITE.shareText,
    url: window.location.href
  };

  if (navigator.share && /^https?:/i.test(window.location.protocol)) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
  }

  const text = `${SITE.shareTitle}\n${SITE.shareText}\n${window.location.href}`;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    showToast('链接已复制，可以分享给朋友了。', 'success');
  } catch (error) {
    showToast('复制失败，可以手动复制浏览器地址栏里的链接。', 'hint');
  }
}

function updatePageProgress() {
  const bar = $('#pageProgressBar');
  if (!bar) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  bar.style.transform = `scaleX(${progress})`;
}

function setupRevealObserver() {
  document.body.classList.add('reveal-ready');
  const items = $$('.reveal');

  if (!('IntersectionObserver' in window) || reducedMotionQuery.matches) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -6% 0px'
  });

  items.forEach((item) => revealObserver.observe(item));
}

/* ==========================================================================
   10. 初始化与事件绑定
   ========================================================================== */

function loadStoredState() {
  state.stars = new Set(readStars());
  state.promises = new Set(readPromises());
  state.letterOpened = safeStorageGet(STORAGE_KEYS.letter, false) === true;

  const quizState = readQuiz();
  if (quizState) {
    state.quizCompleted = true;
    state.quizAnswers = quizState.answers;
  }
}

function bindStaticEvents() {
  const envelope = $('#giftEnvelope');
  const heroReveal = $('#heroRevealBtn');
  if (envelope) envelope.addEventListener('click', openHeroGift);
  if (heroReveal) heroReveal.addEventListener('click', openHeroGift);

  const drawButton = $('#drawButton');
  if (drawButton) drawButton.addEventListener('click', drawMemory);

  const ticket = $('#memoryTicket');
  if (ticket) ticket.addEventListener('click', toggleTicket);

  const letterEnvelope = $('#letterEnvelopeBtn');
  const letterSkip = $('#letterSkip');
  const letterReplay = $('#letterReplay');
  const letterClose = $('#letterClose');
  if (letterEnvelope) letterEnvelope.addEventListener('click', openLetter);
  if (letterSkip) {
    letterSkip.addEventListener('click', () => {
      if (state.letterTyping) finishLetterTyping({ skipped: true });
    });
  }
  if (letterReplay) {
    letterReplay.addEventListener('click', () => {
      if (!state.letterTyping) startLetterTypewriter();
    });
  }
  if (letterClose) letterClose.addEventListener('click', closeLetter);

  const gift = $('#giftBox');
  if (gift) gift.addEventListener('click', toggleGift);

  const share = $('#shareButton');
  if (share) share.addEventListener('click', sharePage);

  const music = $('#musicToggle');
  if (music) music.addEventListener('click', toggleMusic);

  document.addEventListener('click', (event) => {
    const star = event.target.closest('[data-star]');
    if (!star) return;
    event.preventDefault();
    collectStar(star.dataset.star, star);
  });

  const lightbox = $('#lightbox');
  const closeButton = $('.lightbox__close', lightbox || document);
  const backdrop = $('.lightbox__backdrop', lightbox || document);
  const prev = $('#lightboxPrev');
  const next = $('#lightboxNext');
  const image = $('#lightboxImage');

  if (closeButton) closeButton.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);
  if (prev) prev.addEventListener('click', () => moveLightbox(-1));
  if (next) next.addEventListener('click', () => moveLightbox(1));
  if (image) image.addEventListener('click', handleLightboxImageClick);

  document.addEventListener('keydown', (event) => {
    const box = $('#lightbox');
    if (!box || box.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveLightbox(1);
    } else if (event.key === 'Tab') {
      trapLightboxFocus(event);
    }
  });

  window.addEventListener('scroll', () => {
    if (progressTicking) return;
    progressTicking = true;
    window.requestAnimationFrame(() => {
      updatePageProgress();
      progressTicking = false;
    });
  }, { passive: true });

  window.addEventListener('resize', () => {
    updatePageProgress();
    if (confettiParticles.length) resizeConfettiCanvas();
  }, { passive: true });

  const audio = $('#bgMusic');
  if (audio) {
    audio.addEventListener('error', () => {
      if (state.musicPlaying) {
        state.musicPlaying = false;
        setMusicUI(false, true);
      }
      showMusicUnavailable();
    });
    audio.addEventListener('pause', () => {
      if (state.musicPlaying && audio.ended === false) {
        state.musicPlaying = false;
        setMusicUI(false);
      }
    });
  }
}

function init() {
  loadStoredState();
  renderPhotos();
  renderTimeline();
  renderPromises();
  renderStarBook();

  const quizState = readQuiz();
  if (quizState) {
    quizAnswers = quizState.answers.slice(0, quizQuestions.length);
    const score = quizQuestions.reduce((total, question, index) => {
      return total + (quizAnswers[index] === question.correct ? 1 : 0);
    }, 0);
    renderQuizResult(score);
  } else {
    quizIndex = 0;
    quizAnswers = [];
    renderQuizQuestion();
  }

  bindStaticEvents();
  bindImageFallbacks(document);
  updateStarsUI();
  setupRevealObserver();

  const year = $('#footerYear');
  if (year) year.textContent = String(new Date().getFullYear());

  updatePageProgress();

  // 首屏图片若在缓存中已经加载完成，主动检查一次。
  window.setTimeout(() => bindImageFallbacks(document), 600);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
