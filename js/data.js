// 语林守护者 - 数据文件

// 剧集数据
const episodesData = [
  {
    id: 's01e01',
    season: 'S01',
    episode: 'E01',
    title: '遇见红色',
    coreWord: { chinese: '红色', english: 'Red' },
    difficulty: 1,
    watched: true,
    emoji: '🔴',
    gradient: 'linear-gradient(135deg, #E91E63 0%, #F48FB1 100%)'
  },
  {
    id: 's01e02',
    season: 'S01',
    episode: 'E02',
    title: '蓝色的秘密',
    coreWord: { chinese: '蓝色', english: 'Blue' },
    difficulty: 1,
    watched: true,
    emoji: '🔵',
    gradient: 'linear-gradient(135deg, #2196F3 0%, #64B5F6 100%)'
  },
  {
    id: 's01e03',
    season: 'S01',
    episode: 'E03',
    title: '等待绿色',
    coreWord: { chinese: '绿色', english: 'Green' },
    difficulty: 2,
    watched: false,
    emoji: '🟢',
    gradient: 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)'
  }
];

// 世界观地点数据
const locationsData = [
  {
    id: 'library',
    name: '书库大厅',
    emoji: '📚',
    summary: '词语的守护之地，冒险者的起点',
    gradient: 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)',
    description: '语林世界的中心枢纽，词语的守护之地，冒险者的起点。所有词语的力量在这里汇聚，守护者学徒们在此学习。',
    tags: ['词语存放', '休息恢复', '任务接取', '传送门'],
    relatedEpisodes: []
  },
  {
    id: 'color-island',
    name: '颜色数字岛',
    emoji: '🏝️',
    summary: '认识色彩和形状的魔法岛',
    gradient: 'linear-gradient(135deg, #E91E63 0%, #F48FB1 100%)',
    description: '认识色彩和形状的魔法岛，词语魔法从这里开始。岛上万物皆有颜色，但失语荒野正在让颜色消失...',
    tags: ['颜色词汇', '数字词汇', '基础魔法', '彩虹桥'],
    relatedEpisodes: ['s01e01', 's01e02', 's01e03']
  },
  {
    id: 'wilderness',
    name: '失语荒野',
    emoji: '🌫️',
    summary: '遗忘蔓延之地，词语被遗忘后的荒芜世界',
    gradient: 'linear-gradient(135deg, #9E9E9E 0%, #BDBDBD 100%)',
    description: '遗忘蔓延之地，词语被遗忘后的荒芜世界。曾经五彩斑斓的区域变成了灰色的荒野，只有重新理解词语才能让它恢复色彩。',
    tags: ['词汇枯萎', '灰色荒原', '遗忘之雾', '沉默边境'],
    relatedEpisodes: []
  },
  {
    id: 'silence-tower',
    name: '沉默塔',
    emoji: '🗼',
    summary: '被遗忘的词汇会关在这里',
    gradient: 'linear-gradient(135deg, #616161 0%, #9E9E9E 100%)',
    description: '被遗忘的词汇会关在这里，词语被囚禁的高塔。塔中每一个牢笼里都关着一个不再被人使用的词，只有真正理解它的人才能打开牢门。',
    tags: ['词语囚笼', '沉默回廊', '被遗忘的声音', '解封之钥'],
    relatedEpisodes: []
  }
];

// 角色数据
const charactersData = [
  {
    id: 'kiki',
    name: 'Kiki',
    chineseName: '琪琪',
    emoji: '🦊',
    summary: '语林书库守护者学徒',
    traits: ['善良', '冲动', '嘴硬心软'],
    ability: {
      name: '词语感知',
      description: '能感受到词语的力量'
    },
    background: '语林书库守护者学徒，跟着爷爷学习守护词语的魔法。爷爷失踪后，她独自踏上寻找爷爷、拯救语林的冒险之旅。善良但有点冲动，嘴硬心软。',
    quote: '"理解词语的人，才能真正使用魔法。"',
    transformations: null
  },
  {
    id: 'poppy',
    name: 'Poppy',
    chineseName: '泡泡',
    emoji: '🔮',
    summary: '会变形的拟态生物',
    traits: ['可爱', '好奇', '调皮'],
    ability: {
      name: '变形',
      description: '每经历一集就变成一个新的形态'
    },
    background: '一只会变形的拟态生物，是琪琪最忠实的伙伴。没人知道它原本的样子，但它总能在关键时刻变成最有用的形态。',
    quote: '"今天会变成什么呢？"',
    transformations: [
      { emoji: '📖', name: '一本书', episode: 'S01E01' },
      { emoji: '☁️', name: '一片云朵', episode: 'S01E02' },
      { emoji: '🍃', name: '一片叶子', episode: 'S01E03' }
    ]
  },
  {
    id: 'tuck',
    name: 'Tuck',
    chineseName: '塔克',
    emoji: '🦔',
    summary: '穿山甲男孩，信奉死记硬背',
    traits: ['认真', '固执', '可靠'],
    ability: {
      name: '记忆宫殿',
      description: '把所有词语都背得滚瓜烂熟'
    },
    background: '穿山甲男孩，信奉死记硬背才是正道，和琪琪是竞争关系。但关键时刻总能放下偏见，和琪琪一起合作。他的问题在于：背得出词义，却不会真正使用。',
    quote: '"背下来才是最重要的！"',
    transformations: null
  },
  {
    id: 'old-goat',
    name: '记词人老山羊',
    emoji: '🐐',
    summary: '住在颜色数字岛的记词人',
    traits: ['温和', '睿智', '耐心'],
    ability: {
      name: '词语唤醒',
      description: '帮助别人真正理解一个词的含义'
    },
    background: '第一季出现的记词人，住在颜色数字岛。手中握着一片枯叶，等待它重新变绿。他告诉琪琪，绿色是需要等待的，而不仅仅是看见的。引导琪琪理解Green的含义。',
    quote: '"绿色是需要等待的，而不仅仅是看见的。"',
    transformations: null
  },
  {
    id: 'compass-grandma',
    name: '罗盘奶奶',
    emoji: '🧭',
    summary: '语林世界中的导师角色',
    traits: ['神秘', '慈爱', '深不可测'],
    ability: {
      name: '谜语指引',
      description: '用谜语为琪琪指明方向'
    },
    background: '语林世界中的导师角色，时不时会跳出来，用谜语的方式为琪琪指引方向。她从不说破答案，但她的每一句话都暗藏玄机。',
    quote: '"答案不在终点，而在你走过的路上。"',
    transformations: null
  },
  {
    id: 'grandpa-fox',
    name: '狐狸爷爷',
    emoji: '👴',
    summary: '记词人首领，琪琪的爷爷',
    traits: ['睿智', '温柔', '相信理解的力量'],
    ability: {
      name: '记忆守护',
      description: '他记住的词永远不会被遗忘'
    },
    background: '语林最年长的记词人，所有记词人的首领。他守护着语林最核心的词"Remember"。失踪前留给Kiki一本词典，是指引琪琪的重要道具。',
    quote: '"真正的魔法就在你的脑海中。"',
    transformations: null
  }
];

// 成就数据
const achievementsData = {
  badges: [
    { id: 'first-visit', emoji: '🌱', name: '初入语林', description: '完成第1集' },
    { id: 'first-correct', emoji: '🔍', name: '理解探索者', description: '首次答对题目' },
    { id: 'persistence', emoji: '💪', name: '坚持不懈', description: '答错后继续答题' }
  ],
  words: [
    { emoji: '🔴', chinese: '红', english: 'Red', example: 'The apple is Red. 苹果是红色的。' },
    { emoji: '🔵', chinese: '蓝', english: 'Blue', example: 'The sky is Blue. 天空是蓝色的。' },
    { emoji: '🟢', chinese: '绿', english: 'Green', example: 'The grass is Green. 小草是绿色的。' }
  ],
  transformations: [
    { emoji: '📖', name: '一本书', episode: 'S01E01获得' },
    { emoji: '☁️', name: '一片云朵', episode: 'S01E02获得' },
    { emoji: '🍃', name: '一片叶子', episode: 'S01E03获得' }
  ]
};

// 词语激活任务数据（针对S01E03）
const quizData = {
  's01e03': [
    {
      question: 'Green是什么意思？',
      options: [
        { text: '红色的 🔴', correct: false },
        { text: '绿色的 🟢', correct: true },
        { text: '蓝色的 🔵', correct: false }
      ],
      wrongExplanation: 'Green是"绿色的"，像小草和大树的颜色就是Green哦~'
    },
    {
      question: '下面哪个东西是Green的？',
      options: [
        { text: '太阳 🌞', correct: false },
        { text: '雪人 ⛄', correct: false },
        { text: '树叶 🍃', correct: true }
      ],
      wrongExplanation: '树叶是绿色的，所以树叶是Green的！太阳是黄色的，雪人是白色的~'
    },
    {
      question: '琪琪在故事里等待的是什么颜色的出现？',
      options: [
        { text: '红色 🔴', correct: false },
        { text: '蓝色 🔵', correct: false },
        { text: '绿色 🟢', correct: true }
      ],
      wrongExplanation: '琪琪等的是绿色Green，因为绿色代表生命的回归，老山羊的枯叶终于变绿了！'
    }
  ]
};

// Kiki预设问答
const kikiResponses = {
  'Green是什么意思？': 'Green就是绿色呀！像小草、大树、树叶的颜色都是Green~',
  '琪琪为什么要等绿色？': '因为绿色代表生命的回归，等待是很重要的魔法！',
  '这个词好难': '没关系~词语魔法需要慢慢理解，我们再一起想想？',
  '帮我再想想': '嗯...你想想看，你身边有什么东西是Green的呢？'
};

// 默认回复
const defaultResponse = '这个问题好有趣！让我想想...（更多功能即将解锁~）';

// 导出数据（全局变量）
window.YULIN_DATA = {
  episodes: episodesData,
  locations: locationsData,
  characters: charactersData,
  achievements: achievementsData,
  quiz: quizData,
  kikiResponses: kikiResponses,
  defaultResponse: defaultResponse
};
