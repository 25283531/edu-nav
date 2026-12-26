export const SITE_CONFIG = {
  name: '童学导航',
  tagline: '面向中国家长的免费与开源儿童教育资源库',
  description: '严选国内可直连的免费儿童教育网站、GitHub 开源早教项目及免登录 A4 打印小工具，帮家长告别广告与焦虑，低成本做好居家启蒙与辅导。',
  githubRepo: 'https://github.com/your-username/kids-edu-nav',
  contactEmail: 'hello@example.com',
};

export interface TaxonomyItem {
  slug: string;
  label: string;
  shortLabel?: string;
  icon: string;
  description: string;
  colorClass: string;
}

export const SUBJECTS: TaxonomyItem[] = [
  {
    slug: 'english',
    label: '英语启蒙',
    icon: '🔤',
    description: '自然拼读、分级阅读绘本、词汇听写与磨耳朵免费网站',
    colorClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    slug: 'math',
    label: '数学口算',
    icon: '📐',
    description: '口算练习纸生成、数感思维游戏、动态几何与同步网课',
    colorClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    slug: 'chinese',
    label: '语文识字',
    icon: '✍️',
    description: '生字笔顺动画、田字格字帖打印、古诗文与同步语文资源',
    colorClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    slug: 'coding',
    label: '少儿编程',
    icon: '💻',
    description: '图形化积木编程、逻辑通关小游戏与开源离线编辑器',
    colorClass: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    slug: 'science',
    label: '科普百科',
    icon: '🔬',
    description: '虚拟物理化学实验、天文宇宙探索与互动自然科学知识',
    colorClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    slug: 'art',
    label: '艺术美育',
    icon: '🎨',
    description: '儿童创意绘画、音乐节拍启蒙与手工折纸开源软件',
    colorClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    slug: 'habits',
    label: '记忆与全科',
    icon: '🧠',
    description: '间隔重复记忆卡片、综合启蒙套装与官方全学科同步课堂',
    colorClass: 'bg-teal-50 text-teal-700 border-teal-200',
  },
];

export const AGES: TaxonomyItem[] = [
  {
    slug: '3-6',
    label: '学龄前 (3-6岁)',
    shortLabel: '3-6岁',
    icon: '🌱',
    description: '幼小衔接阶段，主打兴趣启蒙、字母自然拼读、数感认知与创意绘画',
    colorClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    slug: 'grade-1-3',
    label: '小学低段 (1-3年级)',
    shortLabel: '1-3年级',
    icon: '🌿',
    description: '打牢口算、识字写字、英语拼读与学习习惯的黄金期免费工具',
    colorClass: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  {
    slug: 'grade-4-6',
    label: '小学高段 (4-6年级)',
    shortLabel: '4-6年级',
    icon: '🌳',
    description: '高阶思维数学、分级阅读进阶、图形化编程与互动科学实验',
    colorClass: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  },
  {
    slug: 'middle-school',
    label: '初中阶段 (7-9年级)',
    shortLabel: '初中',
    icon: '🚀',
    description: '初高中同步名师课、动态几何可视化、数理化仿真实验与单词记忆工具',
    colorClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
];

export const ACCESS_MAP = {
  direct: { label: '国内直连', badgeClass: 'bg-emerald-100 text-emerald-800' },
  slow: { label: '直连偏慢', badgeClass: 'bg-amber-100 text-amber-800' },
  proxy: { label: '需网络加速', badgeClass: 'bg-slate-200 text-slate-700' },
} as const;

export const PRICING_MAP = {
  free: { label: '完全免费', badgeClass: 'bg-teal-100 text-teal-800' },
  freemium: { label: '核心免费', badgeClass: 'bg-sky-100 text-sky-800' },
  opensource: { label: '开源免费', badgeClass: 'bg-purple-100 text-purple-800' },
} as const;

export const DEVICE_MAP = {
  mobile: '手机友好',
  tablet: '平板推荐',
  desktop: '电脑/打印',
  offline: '支持离线',
} as const;

export interface CollectionItem {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export const CURATED_COLLECTIONS: CollectionItem[] = [
  {
    slug: 'printable-worksheets',
    title: '家长居家打印必备工具箱',
    subtitle: '免登录、无水印，打开网页直接出 A4 练习纸',
    description: '汇集口算练习题生成器、语文田字格生字字帖与汉字笔顺描红工具，家里有一台打印机就能省下几百元教辅钱。',
    badge: '高频刚需',
  },
  {
    slug: 'free-phonics',
    title: '零基础英语启蒙与自然拼读免费合集',
    subtitle: '从字母发音、牛津树电子书到单词听写一条龙',
    description: '精选欧美学校也在用的非营利英语启蒙平台与免费分级阅读库，配合本站单词听写助手，居家轻松磨耳朵。',
    badge: '英语启蒙',
  },
  {
    slug: 'opensource-selfhost',
    title: '零广告开源儿童教育软件精选',
    subtitle: '开源社区维护，可离线安装或私有化部署',
    description: '适合注重隐私与零弹窗环境的极客家长，涵盖早教套装、编程、绘画、数理游戏与间隔重复记忆卡片。',
    badge: '开源纯净',
  },
  {
    slug: 'stem-discovery',
    title: '科学实验与少儿编程免费启蒙路线',
    subtitle: '不用报天价编程班，在家玩转积木编程与物理实验',
    description: '整合 Scratch、Code.org、PhET 交互仿真实验室与 NASA 儿童科普站，用好奇心驱动孩子爱上理工科。',
    badge: 'STEM 探索',
  },
];

export const BUILTIN_TOOLS = [
  {
    slug: 'math-worksheet',
    title: '小学口算题 A4 生成器',
    desc: '支持 10/20/100 以内加减及乘除法，一键刷新题目、附带答案页，直接 A4 打印。',
    url: '/tools/math-worksheet/',
    icon: '🧮',
    tag: '最受欢迎',
  },
  {
    slug: 'hanzi-copybook',
    title: '同步生字田字格字帖',
    desc: '自由输入生字或古诗，支持田字格/米字格与描红数量自定义，纯净无水印打印。',
    url: '/tools/hanzi-copybook/',
    icon: '✍️',
    tag: '语文必备',
  },
  {
    slug: 'english-dictation',
    title: '英语单词听写 & 闪卡助手',
    desc: '内置语音朗读报听写，支持自定义词库、倍速调节与翻转闪卡自测。',
    url: '/tools/english-dictation/',
    icon: '🎧',
    tag: '居家听写',
  },
];

export function getSubjectBySlug(slug: string) {
  return SUBJECTS.find((s) => s.slug === slug);
}

export function getAgeBySlug(slug: string) {
  return AGES.find((a) => a.slug === slug);
}
