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
  friendName: '我最重要的朋友',
  birthdayDate: '20XX.XX.XX',
  musicSrc: 'assets/music/gentle-music.mp3',
  storagePrefix: 'birthdayMemoryV2',
  shareTitle: 'Birthday Memory · 把今天写成我们的一页',
  shareText: '一份藏在纸张、照片和五颗星星里的生日回忆手账，慢慢看。',
  finalBlessing: {
    title: '生日快乐，我最重要的朋友。',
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
    date: '20XX.XX.XX',
    title: '光落在你肩上的那天',
    note: '示例留言：把这张照片拍摄的那一天，写成一小段只属于你们的记忆。',
    alt: '示例照片 01：光落在你肩上的那天',
    layout: 'feature',
    tilt: -0.6
  },
  {
    id: 'photo-02',
    src: 'assets/photos/photo-02.jpg',
    date: '20XX.XX.XX',
    title: '镜头外的后半句话',
    note: '示例留言：照片只拍到了一半，剩下的一半写在这里。',
    alt: '示例照片 02：镜头外的后半句话',
    layout: 'feature',
    tilt: 0.7
  },
  {
    id: 'photo-03',
    src: 'assets/photos/photo-03.jpg',
    date: '20XX.XX.XX',
    title: '一张舍不得删的随手拍',
    note: '示例留言：不一定拍得最好，但一直没舍得删。',
    alt: '示例照片 03：一张舍不得删的随手拍',
    layout: 'feature',
    tilt: -0.3
  },
  {
    id: 'photo-04',
    src: 'assets/photos/photo-04.jpg',
    date: '20XX.XX.XX',
    title: '风把头发吹乱了',
    note: '示例留言：那天风很大，笑声也很大。',
    alt: '示例照片 04：风把头发吹乱了',
    layout: 'square',
    tilt: 1.1
  },
  {
    id: 'photo-05',
    src: 'assets/photos/photo-05.jpg',
    date: '20XX.XX.XX',
    title: '我们走过的普通街角',
    note: '示例留言：后来才发现，普通的地方也能存住很多画面。',
    alt: '示例照片 05：我们走过的普通街角',
    layout: 'tall',
    tilt: -0.9
  },
  {
    id: 'photo-06',
    src: 'assets/photos/photo-06.jpg',
    date: '20XX.XX.XX',
    title: '坐下来，聊了很久',
    note: '示例留言：聊了什么已经不重要，记得那天的椅子很硬。',
    alt: '示例照片 06：坐下来，聊了很久',
    layout: 'landscape',
    tilt: 0.5
  },
  {
    id: 'photo-07',
    src: 'assets/photos/photo-07.jpg',
    date: '20XX.XX.XX',
    title: '那张看了很多遍的照片',
    note: '示例留言：这张照片连续点三次，会有一条只给你看的留言。',
    alt: '示例照片 07：那张看了很多遍的照片',
    layout: 'portrait',
    tilt: -1.4,
    secret: true,
    secretMessage: '隐藏留言示例：其实这张照片我看了很多遍。不是因为拍得多好，是因为照片里有你。以后也要继续拍下去。'
  },
  {
    id: 'photo-08',
    src: 'assets/photos/photo-08.jpg',
    date: '20XX.XX.XX',
    title: '恰好一起笑出声',
    note: '示例留言：笑点很低，但刚好是同一个。',
    alt: '示例照片 08：恰好一起笑出声',
    layout: 'square',
    tilt: 0.8
  },
  {
    id: 'photo-09',
    src: 'assets/photos/photo-09.jpg',
    date: '20XX.XX.XX',
    title: '天色暗下来之前',
    note: '示例留言：在光线刚刚好的时候，留下了一张。',
    alt: '示例照片 09：天色暗下来之前',
    layout: 'landscape',
    tilt: -0.4
  },
  {
    id: 'photo-10',
    src: 'assets/photos/photo-10.jpg',
    date: '20XX.XX.XX',
    title: '路边买到的小东西',
    note: '示例留言：便宜、没用，但一直留着。',
    alt: '示例照片 10：路边买到的小东西',
    layout: 'portrait',
    tilt: 1.2
  },
  {
    id: 'photo-11',
    src: 'assets/photos/photo-11.jpg',
    date: '20XX.XX.XX',
    title: '你认真做事的侧脸',
    note: '示例留言：偷拍之前有经过同意，但表情没经过排练。',
    alt: '示例照片 11：你认真做事的侧脸',
    layout: 'square',
    tilt: -0.7
  },
  {
    id: 'photo-12',
    src: 'assets/photos/photo-12.jpg',
    date: '20XX.XX.XX',
    title: '一场没有目的的散步',
    note: '示例留言：没有目的地，反而走了很远。',
    alt: '示例照片 12：一场没有目的的散步',
    layout: 'landscape',
    tilt: 0.3
  },
  {
    id: 'photo-13',
    src: 'assets/photos/photo-13.jpg',
    date: '20XX.XX.XX',
    title: '被光照亮的半张桌子',
    note: '示例留言：照片墙的胶带下面，好像藏着一点微光。',
    alt: '示例照片 13：被光照亮的半张桌子',
    layout: 'portrait',
    tilt: -1.1,
    star: true
  },
  {
    id: 'photo-14',
    src: 'assets/photos/photo-14.jpg',
    date: '20XX.XX.XX',
    title: '一起等过的那班车',
    note: '示例留言：车来得很慢，但那天不着急。',
    alt: '示例照片 14：一起等过的那班车',
    layout: 'square',
    tilt: 0.9
  },
  {
    id: 'photo-15',
    src: 'assets/photos/photo-15.jpg',
    date: '20XX.XX.XX',
    title: '记不清聊了什么的一天',
    note: '示例留言：内容忘了，开心的感觉还在。',
    alt: '示例照片 15：记不清聊了什么的一天',
    layout: 'landscape',
    tilt: -0.6
  },
  {
    id: 'photo-16',
    src: 'assets/photos/photo-16.jpg',
    date: '20XX.XX.XX',
    title: '镜头里的小小恶作剧',
    note: '示例留言：这张是趁你不注意的时候拍的。',
    alt: '示例照片 16：镜头里的小小恶作剧',
    layout: 'portrait',
    tilt: 1.3
  },
  {
    id: 'photo-17',
    src: 'assets/photos/photo-17.jpg',
    date: '20XX.XX.XX',
    title: '下雨天也不算什么',
    note: '示例留言：鞋子湿了，但那天还是很好笑。',
    alt: '示例照片 17：下雨天也不算什么',
    layout: 'square',
    tilt: -1.0
  },
  {
    id: 'photo-18',
    src: 'assets/photos/photo-18.jpg',
    date: '20XX.XX.XX',
    title: '背影也要并排走',
    note: '示例留言：没有正脸，但一看就知道是谁。',
    alt: '示例照片 18：背影也要并排走',
    layout: 'landscape',
    tilt: 0.4
  },
  {
    id: 'photo-19',
    src: 'assets/photos/photo-19.jpg',
    date: '20XX.XX.XX',
    title: '想留到很久以后',
    note: '示例留言：这张要放进隐藏结局，给集齐星星的人看。',
    alt: '示例照片 19：想留到很久以后',
    layout: 'portrait',
    tilt: -0.8
  },
  {
    id: 'photo-20',
    src: 'assets/photos/photo-20.jpg',
    date: '20XX.XX.XX',
    title: '今天，和以后的每一天',
    note: '示例留言：终章特别照片，换成你最喜欢的一张合照。',
    alt: '示例照片 20：今天，和以后的每一天',
    layout: 'square',
    tilt: 0.6
  }
];

/** 时间轴：至少 6 个节点，photoId 对应上面的照片。 */
const memories = [
  {
    date: '20XX.XX.XX',
    tag: '第一次见面',
    title: '故事从这一天开始',
    text: '【占位回忆 01】把你们认识的那一天写在这里：天气、地点、第一句话，或者当时完全没想到后来会这么熟。',
    photoId: 'photo-04'
  },
  {
    date: '20XX.XX.XX',
    tag: '一起出门',
    title: '计划之外的那一站',
    text: '【占位回忆 02】写一次临时改变计划的出门。也许走错了路，却意外遇到了好看的风景。',
    photoId: 'photo-06'
  },
  {
    date: '20XX.XX.XX',
    tag: '难忘瞬间',
    title: '笑到停不下来的那一刻',
    text: '【占位回忆 03】写下那个只有你们懂的笑点，以及当时为什么笑得那么大声。',
    photoId: 'photo-08'
  },
  {
    date: '20XX.XX.XX',
    tag: '普通日常',
    title: '没什么特别，但很好',
    text: '【占位回忆 04】记录一个最普通的日常：一起吃饭、散步、等车，或者各做各的事情。',
    photoId: 'photo-11'
  },
  {
    date: '20XX.XX.XX',
    tag: '又一张照片',
    title: '原来已经一起走了这么久',
    text: '【占位回忆 05】写下一张合照背后的故事。那天穿什么、在哪里、是谁先举起手机。',
    photoId: 'photo-14'
  },
  {
    date: '今天',
    tag: '现在',
    title: '时间走到这里',
    text: '【占位回忆 06】把想对现在的她说的话放在这里。故事没有结束，这一页只是暂时写到今天。',
    photoId: 'photo-19'
  }
];

/** 随机回忆抽签：可以自由增删，每次会尽量抽到不同的一条。 */
const randomMemories = [
  {
    tag: '回忆便签 · 初见',
    date: '20XX.XX.XX · 第一次见面',
    text: '【占位回忆】把你们第一次见面时的一个小细节写在这里。比如当时坐的位置，或者第一句有点笨拙的开场白。'
  },
  {
    tag: '回忆便签 · 出门',
    date: '20XX.XX.XX · 一次出门',
    text: '【占位回忆】写一次一起出门的小插曲。走错的路、错过的那班车，后来都变成了好笑的部分。'
  },
  {
    tag: '回忆便签 · 笑点',
    date: '20XX.XX.XX · 只有我们懂',
    text: '【占位回忆】记下一个只有你们才懂的笑点。别人听了会问“所以呢”，你们会同时笑出声。'
  },
  {
    tag: '回忆便签 · 日常',
    date: '20XX.XX.XX · 普通的一天',
    text: '【占位回忆】写一件普通到差点忘记的小事，比如一起吃的那顿饭，或者谁先说了“走吧”。'
  },
  {
    tag: '回忆便签 · 照片',
    date: '20XX.XX.XX · 一张照片',
    text: '【占位回忆】挑一张照片，写下它没有被记录在画面里的后半段故事。'
  },
  {
    tag: '回忆便签 · 小事',
    date: '20XX.XX.XX · 被记住的小事',
    text: '【占位回忆】写一件对方可能已经忘记、但你还记得的小事。'
  },
  {
    tag: '回忆便签 · 分别之前',
    date: '20XX.XX.XX · 那天傍晚',
    text: '【占位回忆】写一次分别之前多聊的那几分钟。明明该走了，却谁都没先动。'
  },
  {
    tag: '回忆便签 · 未来',
    date: '20XX.XX.XX · 留一张空白',
    text: '【占位回忆】这张留给还没发生的事：下一次见面、下一张合照，或者下一个值得被记住的普通日子。'
  }
];

/** 默契测试：3 道选择题，correct 是正确选项的索引（从 0 开始）。 */
const quizQuestions = [
  {
    question: '【示例题 1】关于“第一次一起出门”，下面哪种描述最接近你们的版本？',
    options: [
      '计划写得满满当当，最后几乎全没按计划来',
      '没有计划，走到哪儿算哪儿',
      '迟到了，但还是在门口笑成一团'
    ],
    correct: 0,
    feedbackCorrect: '答对啦。计划只是装饰，真正好玩的部分都在计划外。',
    feedbackWrong: '差一点点。也许你们的版本更随缘。',
    explanation: '这道题和下面的答案都可以在 quizQuestions 里改成你们真正的故事。'
  },
  {
    question: '【示例题 2】如果现在翻到一张旧合照，你们最可能先说的话是？',
    options: [
      '“这张拍得也太随便了吧。”',
      '“当时怎么没发现这里这么好笑。”',
      '“快删掉，换一张。”'
    ],
    correct: 1,
    feedbackCorrect: '对。旧照片的用途之一，就是重新发现当时的笑点。',
    feedbackWrong: '不太对。不过不管先说什么，最后应该都会笑。',
    explanation: '把这道题换成你们翻旧照片时的真实反应。'
  },
  {
    question: '【示例题 3】给“我们的日常”起个名字，更像下面哪一个？',
    options: [
      '《一场需要提前两周预约的盛大活动》',
      '《安静且从不迟到的高效会面》',
      '《没什么正事但可以聊很久的普通一天》'
    ],
    correct: 2,
    feedbackCorrect: '满分。最珍贵的通常就是这种“没什么正事”的普通一天。',
    feedbackWrong: '嗯，可能你们的日常更正式一点。',
    explanation: '这题没有标准人生答案，只有你们自己的版本。'
  }
];

/** 生日信：每个数组元素是一段，可以增删；【】里的内容请替换。 */
const birthdayLetter = [
  '亲爱的朋友：',
  '今天是一个值得好好庆祝的日子。先把烦恼放在门口，鞋也不用摆得太整齐。',
  '【在这里填写真正想对朋友说的话】可以写你们最近的一次见面、一个只有你们懂的梗，或者一句一直没来得及说的谢谢。',
  '我很喜欢我们之间那种不用太用力的相处：可以很久不见，见面还是能接上话；可以各忙各的，回头又分享一堆废话。',
  '新的一岁，愿你睡得好、吃得好、笑点依然很低；想做的事有回音，想见的人能见到，偶尔偷懒也不会心虚。',
  '如果哪天觉得世界有点吵，就来找我坐一会儿。不用带礼物，也不用想好开场白。',
  '生日快乐。愿这一年，继续有很多值得被拍下来、也值得被记住的普通日子。'
];
const birthdaySignature = '—— [你的名字]\n20XX.XX.XX';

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
    '亲爱的朋友：',
    '如果你读到这里，说明五颗星星已经到齐了。恭喜你，也谢谢你愿意把这一页慢慢翻完。',
    '【隐藏信占位】在这里写一段只给集齐星星的人看的额外留言。可以是一个秘密、一句迟到的感谢，或者一个只有你们知道的小约定。',
    '有些话不一定非要当面说。但被你认真读完这件事，本身就已经很好了。',
    '所以，最后一页也请收下：愿你一直被温柔对待，也一直有可以随时打扰的人。'
  ],
  photoId: 'photo-19',
  photoNote: '示例留言：这张照片留给集齐五颗星星的你。把最喜欢的一张合照放在这里。',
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
            <img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt)}" loading="lazy" decoding="async" width="900" height="1200">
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
