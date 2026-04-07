import type {
  AriaItem,
  BadgeItem,
  ChatMessage,
  ContentItem,
  KnowledgeItem,
  NavItem,
  PracticeEntry,
  ProfileSnapshot,
  SearchSuggestion,
  TaskItem,
  WeeklyMark
} from "../types/domain";

export const primaryNav: NavItem[] = [
  { label: "开台", shortLabel: "开台", to: "/" },
  { label: "搜戏", shortLabel: "搜戏", to: "/search" },
  { label: "问戏", shortLabel: "问戏", to: "/assistant" },
  { label: "练功", shortLabel: "练功", to: "/learning" },
  { label: "我的", shortLabel: "我的", to: "/me" }
];

export const contentItems: ContentItem[] = [
  {
    id: "guifei-zui-jiu",
    title: "《贵妃醉酒》",
    subtitle: "梨花颤处，宫灯微醺",
    opera: "京剧",
    category: "名段视频",
    duration: "08:24",
    summary:
      "用灯影、身段和尾腔层层铺开杨贵妃的醉意，是适合新用户入门的高辨识度经典片段。",
    note: "适合新手先看扮相、再听尾腔。",
    tags: ["青衣", "梅派", "新手友好"],
    tone: "crimson",
    knowledgeIds: ["qing-yi", "water-sleeve"],
    ariaId: "hai-dao-bing-lun"
  },
  {
    id: "wu-jia-po",
    title: "《武家坡》",
    subtitle: "一折翻红，古戏新听",
    opera: "京剧",
    category: "跨界热点",
    duration: "06:40",
    summary:
      "从传统唱段到流行改编，这一折既能吸引泛用户，也适合做内容传播与二创观察样本。",
    note: "适合用于搜索、二创与版本比较。",
    tags: ["对唱", "热点", "二创灵感"],
    tone: "blue",
    knowledgeIds: ["lao-sheng", "jingju-banqiang"],
    ariaId: "wu-jia-po-duet"
  },
  {
    id: "you-yuan-jing-meng",
    title: "《牡丹亭·游园惊梦》",
    subtitle: "园林一步，身段百转",
    opera: "昆曲",
    category: "美学片段",
    duration: "09:10",
    summary:
      "更适合用来感受昆曲的呼吸、园林调度与水袖审美，强调慢节奏中的精细表达。",
    note: "适合做知识导览和审美启蒙。",
    tags: ["昆曲", "水袖", "园林美学"],
    tone: "jade",
    knowledgeIds: ["water-sleeve", "sheng-dan-jing-chou"],
    ariaId: "you-yuan-qi-se"
  },
  {
    id: "mu-gui-ying-gua-shuai",
    title: "《穆桂英挂帅》",
    subtitle: "披甲登台，气势开阔",
    opera: "京剧",
    category: "舞台摄影",
    duration: "图集 18 张",
    summary:
      "从靠旗、盔头到站姿和目光，这组图更适合用于视觉浏览和人物气场理解。",
    note: "适合做人物扮相和服饰观察。",
    tags: ["大靠", "英气", "剧照美图"],
    tone: "amber",
    knowledgeIds: ["qing-yi", "jingju-costume"]
  }
];

export const knowledgeItems: KnowledgeItem[] = [
  {
    id: "qing-yi",
    title: "青衣",
    category: "行当",
    summary:
      "青衣强调端庄、含蓄和唱工，是许多经典旦角形象的核心入口。",
    quote: "先看气度，再听尾腔，青衣的美常在收束里。",
    traits: ["唱腔稳", "仪态正", "情绪含而不露"],
    tone: "crimson",
    relatedContentIds: ["guifei-zui-jiu", "mu-gui-ying-gua-shuai"],
    relatedAriaIds: ["hai-dao-bing-lun"]
  },
  {
    id: "lao-sheng",
    title: "老生",
    category: "行当",
    summary:
      "老生重骨架和气口，声音与身段都讲究稳、沉、厚，是理解男性主角表演的重要入口。",
    quote: "老生的力量，不是喊出来，而是架出来。",
    traits: ["骨架稳", "气口长", "行止有分寸"],
    tone: "ink",
    relatedContentIds: ["wu-jia-po"],
    relatedAriaIds: ["wu-jia-po-duet"]
  },
  {
    id: "water-sleeve",
    title: "水袖",
    category: "表演程式",
    summary:
      "水袖不是简单甩动，而是角色气息、情绪与空间关系的延伸。",
    quote: "袖一转，气就出来了；袖一收，意也收住了。",
    traits: ["延长动作线", "强化情绪起伏", "让空间有流动感"],
    tone: "jade",
    relatedContentIds: ["guifei-zui-jiu", "you-yuan-jing-meng"],
    relatedAriaIds: ["you-yuan-qi-se"]
  },
  {
    id: "jingju-banqiang",
    title: "西皮与二黄",
    category: "唱腔知识",
    summary:
      "理解京剧板腔体，是从“听热闹”进到“听门道”的关键一层。",
    quote: "会分板式，才算真正走进唱腔。",
    traits: ["西皮更明快", "二黄更沉稳", "板式决定情绪节奏"],
    tone: "blue",
    relatedContentIds: ["wu-jia-po"],
    relatedAriaIds: ["wu-jia-po-duet"]
  },
  {
    id: "sheng-dan-jing-chou",
    title: "生旦净丑",
    category: "入门总览",
    summary:
      "四大行当是戏曲理解的基本骨架，帮助用户快速建立角色识别能力。",
    quote: "先把人分清楚，戏就看明白了一半。",
    traits: ["角色分工明确", "扮相差异鲜明", "适合做启蒙导览"],
    tone: "amber",
    relatedContentIds: ["you-yuan-jing-meng"],
    relatedAriaIds: ["you-yuan-qi-se"]
  }
];

export const ariaItems: AriaItem[] = [
  {
    id: "hai-dao-bing-lun",
    title: "海岛冰轮初转腾",
    opera: "《贵妃醉酒》",
    role: "青衣",
    school: "梅派",
    difficulty: "进阶",
    duration: "02:56",
    summary:
      "句头要稳、拖腔要圆，适合练音准、节奏和尾腔控制。",
    coachNote: "先把句头稳住，再把尾音的回环唱开，别急着追求外放。",
    lyricLines: [
      "海岛冰轮初转腾",
      "见玉兔，玉兔又早东升",
      "那冰轮离海岛",
      "乾坤分外明"
    ],
    focus: ["句头稳定", "拖腔回环", "字头清楚"],
    metrics: [
      { label: "音准", value: 88 },
      { label: "节奏", value: 82 },
      { label: "咬字", value: 91 }
    ],
    tone: "crimson"
  },
  {
    id: "wu-jia-po-duet",
    title: "苏龙魏虎为媒证",
    opera: "《武家坡》",
    role: "老生 / 青衣",
    school: "对唱",
    difficulty: "新手友好",
    duration: "02:18",
    summary:
      "适合做热点唱段入门，句式规整，便于先练节奏和吐字。",
    coachNote: "先把对答的节拍坐稳，再去追求角色情绪对比。",
    lyricLines: [
      "苏龙魏虎为媒证",
      "王丞相是我的主婚人",
      "提起前情令人恨",
      "咬定牙关不认亲"
    ],
    focus: ["句式对答", "板眼清晰", "情绪转换"],
    metrics: [
      { label: "音准", value: 84 },
      { label: "节奏", value: 89 },
      { label: "咬字", value: 86 }
    ],
    tone: "blue"
  },
  {
    id: "you-yuan-qi-se",
    title: "原来姹紫嫣红开遍",
    opera: "《牡丹亭》",
    role: "闺门旦",
    school: "昆曲",
    difficulty: "审美向",
    duration: "02:42",
    summary:
      "更重气口、身段和文气，适合做审美型学习样本。",
    coachNote: "不要急着唱满，先把气口和字间留白做出来。",
    lyricLines: [
      "原来姹紫嫣红开遍",
      "似这般都付与断井颓垣",
      "良辰美景奈何天",
      "赏心乐事谁家院"
    ],
    focus: ["气口留白", "文气连贯", "审美节奏"],
    metrics: [
      { label: "音准", value: 80 },
      { label: "节奏", value: 78 },
      { label: "咬字", value: 88 }
    ],
    tone: "jade"
  }
];

export const taskItems: TaskItem[] = [
  {
    id: "daily-watch",
    title: "今日一看",
    detail: "看完一段适合新手的名段，并收藏一条你想继续了解的内容。",
    reward: "梨园火种 +20",
    progress: 0.7,
    tone: "crimson"
  },
  {
    id: "daily-learn",
    title: "今日一学",
    detail: "读懂一个行当或一个表演程式，完成知识卡浏览。",
    reward: "知识星屑 +15",
    progress: 0.45,
    tone: "jade"
  },
  {
    id: "daily-sing",
    title: "今日一唱",
    detail: "完成一段跟唱练习，生成基础评分报告。",
    reward: "练功徽记 +30",
    progress: 0.82,
    tone: "blue"
  }
];

export const badgeItems: BadgeItem[] = [
  {
    id: "first-stage",
    title: "初登戏台",
    detail: "完成首次内容浏览与收藏",
    tone: "amber"
  },
  {
    id: "daily-voice",
    title: "连唱三日",
    detail: "连续三天完成跟唱练习",
    tone: "crimson"
  },
  {
    id: "knowledge-runner",
    title: "识谱入门",
    detail: "浏览 5 个知识点并完成一次问答",
    tone: "jade"
  }
];

export const assistantMessages: ChatMessage[] = [
  {
    id: "a1",
    role: "assistant",
    text:
      "今晚如果你第一次进戏台，我会先给你看《贵妃醉酒》的一段，再带你认识“青衣”和“水袖”。"
  },
  {
    id: "u1",
    role: "user",
    text: "我想找一段适合新手看的京剧。"
  },
  {
    id: "a2",
    role: "assistant",
    text:
      "可以先看《贵妃醉酒》，它的扮相、身段和尾腔辨识度很高，也容易从画面进入戏曲审美。",
    ctaLabel: "打开内容详情",
    ctaTo: "/content/guifei-zui-jiu"
  },
  {
    id: "a3",
    role: "assistant",
    text:
      "如果你想再进一步，我建议顺手看“青衣”和“水袖”的知识卡，这样会更容易看懂动作和气质。"
  }
];

export const assistantPrompts: SearchSuggestion[] = [
  { id: "p1", label: "推荐一段适合新手的京剧" },
  { id: "p2", label: "解释一下青衣和花旦的区别" },
  { id: "p3", label: "我想跟唱《武家坡》" },
  { id: "p4", label: "给孩子找一段有趣的戏曲故事" }
];

export const searchSuggestions: SearchSuggestion[] = [
  { id: "s1", label: "武家坡" },
  { id: "s2", label: "青衣" },
  { id: "s3", label: "海岛冰轮初转腾" },
  { id: "s4", label: "水袖" }
];

export const profileSnapshot: ProfileSnapshot = {
  name: "梨园见习生",
  title: "入门观戏者 / 连唱 7 天",
  intro:
    "偏爱京剧与昆曲，最近在练《贵妃醉酒》，也在用戏曲图库做二次创作灵感板。",
  streak: 7,
  favorites: 18,
  learningMinutes: 126,
  badges: 3
};

export const recentPractice: PracticeEntry[] = [
  {
    id: "r1",
    title: "海岛冰轮初转腾",
    time: "今天 20:15",
    score: 87,
    note: "句头稳定，尾腔还可以更松。"
  },
  {
    id: "r2",
    title: "苏龙魏虎为媒证",
    time: "昨天 21:02",
    score: 84,
    note: "节奏感更好了，但情绪起伏还不够。"
  },
  {
    id: "r3",
    title: "原来姹紫嫣红开遍",
    time: "三天前 19:36",
    score: 81,
    note: "气口不错，文字留白还能更细。"
  }
];

export const weeklyMarks: WeeklyMark[] = [
  { day: "一", done: true },
  { day: "二", done: true },
  { day: "三", done: true },
  { day: "四", done: true },
  { day: "五", done: false },
  { day: "六", done: true },
  { day: "日", done: true }
];

export function getContentById(id?: string): ContentItem {
  return contentItems.find((item) => item.id === id) ?? contentItems[0];
}

export function getKnowledgeById(id?: string): KnowledgeItem {
  return knowledgeItems.find((item) => item.id === id) ?? knowledgeItems[0];
}

export function getAriaById(id?: string): AriaItem {
  return ariaItems.find((item) => item.id === id) ?? ariaItems[0];
}

export function getKnowledgeByIds(ids: string[]): KnowledgeItem[] {
  return knowledgeItems.filter((item) => ids.includes(item.id));
}

export function getContentByIds(ids: string[]): ContentItem[] {
  return contentItems.filter((item) => ids.includes(item.id));
}

export function getAriaByIds(ids: string[]): AriaItem[] {
  return ariaItems.filter((item) => ids.includes(item.id));
}
