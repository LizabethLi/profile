// Shared presentation strings and canonical locale routes.
import { sitePath, stripBasePath } from './paths.js';
export const locales = ['en', 'zh'];
export const htmlLang = locale => locale === 'zh' ? 'zh-CN' : 'en';
export function localePath(path = '/', locale = 'en') {
  if (!locales.includes(locale) || !path.startsWith('/')) throw new Error('Invalid locale path');
  const base = stripBasePath(path).replace(/^\/(?:en|zh)(?=\/|$)/, '') || '/';
  return sitePath(`/${locale}${base}`);
}
const labels = {
  en: {
    publication: 'Liz’s AI Iced Americano', writing: 'Writing & ideas',
    archiveIntro: 'Notes on AI research, engineering practice and products.',
    archiveDescription: 'Original writing by Liz on AI research, Agent engineering, technology and products.',
    articles: 'articles', newest: 'Newest first', undated: 'Publication date pending',
    undatedNote: 'Articles without a confirmed publication date appear last.',
    searchLabel: 'Search article titles, summaries or topics', searchPlaceholder: 'Search articles…',
    searchEmpty: 'No matching articles. Try another keyword.', searchResults: '{count} articles found',
    backHome: 'Back to home', allArticles: 'All articles', viewAll: 'View all articles',
    backArchive: 'Back to writing', featured: 'Featured', readArticle: 'Read article',
    minutes: '{count} min read', contents: 'On this page',
    originalPublication: '// ORIGINAL PUBLICATION', readOriginal: 'Read original article',
    weChatPublication: 'WeChat · Liz’s AI Iced Americano',
    download: 'Download Markdown', englishTranslation: 'English translation', chineseOriginal: 'Chinese original',
    translationNote: 'Translated from the Chinese original.', otherLanguage: 'Read the Chinese original',
    skip: 'Skip to content', navigation: 'Main navigation', home: 'home',
    openMenu: 'Open menu', closeMenu: 'Close menu', language: 'Language',
    copy: 'Copy', copyStatus: '{email} copied to clipboard', backTop: 'Back to top',
    experience: 'Experience', education: 'Education', beyondWork: 'Community & speaking',
    terminal: 'Terminal', careerNumbers: 'Career in numbers', openImage: 'Open full-size image in a new tab',
    missingImage: 'Image pending', missingImageDetail: 'The original image has not been supplied.',
    table: 'Article table', notFound: 'Page not found.',
  },
  zh: {
    publication: 'Liz的 AI 冰美式', writing: '写作与思考',
    archiveIntro: '关于 AI 研究、工程实践与产品的观察。',
    archiveDescription: 'Liz的 AI 冰美式：AI 研究、Agent 工程、技术与产品的原创文章。',
    articles: '篇文章', newest: '最新发表在前', undated: '发表日期待补',
    undatedNote: '未注明发表日期的文章暂列末尾。',
    searchLabel: '搜索文章标题、摘要或标签', searchPlaceholder: '搜索文章…',
    searchEmpty: '没有找到匹配的文章。换个关键词试试。', searchResults: '找到 {count} 篇文章',
    backHome: '返回主页', allArticles: '全部文章', viewAll: '查看全部文章',
    backArchive: '返回博客列表', featured: '精选文章', readArticle: '阅读全文',
    minutes: '约 {count} 分钟', contents: '文章目录',
    originalPublication: '// 原始发布', readOriginal: '阅读原文',
    weChatPublication: '微信公众号 · Liz的 AI 冰美式',
    download: '下载 Markdown', englishTranslation: '英文译文', chineseOriginal: '中文原文',
    translationNote: '当前为中文原文。', otherLanguage: '阅读英文译文',
    skip: '跳转到正文', navigation: '主导航', home: '主页',
    openMenu: '打开菜单', closeMenu: '关闭菜单', language: '语言',
    copy: '复制', copyStatus: '已复制 {email}', backTop: '返回顶部',
    experience: '工作经历', education: '教育经历', beyondWork: '社区与分享',
    terminal: '终端', careerNumbers: '经历与成果', openImage: '在新窗口查看原图',
    missingImage: '配图待补', missingImageDetail: '原文配图尚未提供',
    table: '文章表格', notFound: '页面未找到。',
  },
};
export const messages = (locale = 'en') => labels[locale === 'zh' ? 'zh' : 'en'];
export const format = (text, values) => text.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
const chineseTags = {
  'Agent Engineering': 'Agent 工程', 'Harness': 'Harness', 'Multi-Agent': '多智能体',
  'Agentic Web': 'Agentic Web', 'LLM': '大语言模型', 'Post-training': '后训练',
  'Agentic Search': 'Agent 搜索', 'Product': '产品', 'OpenClaw': 'OpenClaw',
  'Engineering': '工程实践', 'RTE': 'RTE', 'Agent Infrastructure': 'Agent 基础设施',
  'AI Systems': 'AI 系统', 'Reinforcement Learning': '强化学习', 'Cursor': 'Cursor',
  'AI for AI': 'AI for AI', 'Research Scaling': '研究扩展', 'AI': 'AI',
  'Personalization': '个性化', 'Agent Payments': 'Agent 支付', 'Architecture': '系统架构',
  'Side Projects': '个人项目', 'Obsidian': 'Obsidian', 'Google': 'Google',
  'Infrastructure': '基础设施',
};
export const localizeTags = (tags, locale) => tags.map(tag => locale === 'zh' ? chineseTags[tag] || tag : tag);
